// Browser smoke + accessibility check of the portal's public (signed-out) screen.
//
// READ-ONLY against the portal: builds it with the portal's own Vite + config into a TEMP
// folder outside the repo (or serves an existing <repo>/dist with --use-dist), serves it
// on a free local port, opens it unauthenticated in headless Chromium, and checks the login
// screen. It NEVER types a password, never submits the form and never sends email; any
// Supabase sign-in request is aborted as a safety net.
//
//   node tests/e2e/smoke.mjs              # fresh build into the OS temp dir
//   node tests/e2e/smoke.mjs --use-dist   # serve <repo>/dist as-is
//
// Exit code: 1 when a smoke assertion fails or axe reports a CRITICAL violation.
// SERIOUS (and lesser) violations are printed as findings and saved to artifacts/axe-report.json.
import { createServer } from 'node:http'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync, mkdtempSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
import { chromium } from 'playwright-core'

const here = path.dirname(fileURLToPath(import.meta.url))
const harness = path.resolve(here, '../..')
const repo = path.resolve(harness, '../..')
const artifacts = path.join(here, 'artifacts')
const require = createRequire(import.meta.url)
const useDist = process.argv.includes('--use-dist')

const results = []
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`) }

// ── 1. Build (temp dir, portal config untouched) ──────────────────────────
let distDir = path.join(repo, 'dist')
let tempDir = null
if (!useDist) {
  tempDir = mkdtempSync(path.join(tmpdir(), 'levisa-qa-dist-'))
  distDir = path.join(tempDir, 'dist')
  const vite = path.join(repo, 'node_modules', 'vite', 'bin', 'vite.js')
  console.log(`Building portal → ${distDir}`)
  const b = spawnSync(process.execPath, [vite, 'build', '--outDir', distDir, '--emptyOutDir', '--logLevel', 'warn'], { cwd: repo, stdio: 'inherit' })
  if (b.status !== 0) { console.error('Portal build failed'); process.exit(1) }
} else if (!existsSync(path.join(distDir, 'index.html'))) {
  console.error(`--use-dist: ${distDir}/index.html not found (run the portal build first)`)
  process.exit(1)
}

// ── 2. Static server with SPA fallback on a free port ─────────────────────
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2' }
const server = createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  let file = path.normalize(path.join(distDir, urlPath))
  if (!file.startsWith(distDir) || !existsSync(file) || statSync(file).isDirectory()) file = path.join(distDir, 'index.html')
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream' })
  res.end(readFileSync(file))
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const base = `http://127.0.0.1:${server.address().port}/`
console.log(`Serving ${distDir} at ${base}`)

// ── 3. Browser ────────────────────────────────────────────────────────────
async function launch() {
  try {
    return await chromium.launch({ headless: true })
  } catch (e) {
    // Fallback: the installed revision-1234 headless shell / Chromium.
    const root = path.join(process.env.LOCALAPPDATA ?? '', 'ms-playwright')
    for (const p of [
      'chromium_headless_shell-1234/chrome-headless-shell-win64/chrome-headless-shell.exe',
      'chromium-1234/chrome-win64/chrome.exe',
      'chromium-1234/chrome-win/chrome.exe',
    ]) {
      const exe = path.join(root, p)
      if (existsSync(exe)) return chromium.launch({ headless: true, executablePath: exe })
    }
    throw e
  }
}

mkdirSync(artifacts, { recursive: true })
let browser
let exitCode = 0
try {
  browser = await launch()
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, serviceWorkers: 'block' })
  const page = await context.newPage()

  const consoleErrors = []
  const supabaseCalls = []
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()) })
  page.on('pageerror', (e) => consoleErrors.push(String(e)))
  // Safety net: never let a sign-in / sign-up / password / function / write request out.
  await page.route('**/*', (route) => {
    const r = route.request()
    const u = new URL(r.url())
    if (u.hostname.endsWith('.supabase.co')) {
      supabaseCalls.push(`${r.method()} ${u.pathname}`)
      if (/\/auth\/v1\/(token|signup|otp|recover|magiclink)|\/functions\/v1\//.test(u.pathname) || r.method() !== 'GET') return route.abort()
    }
    return route.continue()
  })

  await page.goto(base, { waitUntil: 'networkidle' })
  const email = page.locator('input[type="email"]')
  const password = page.locator('input[type="password"]')
  const signIn = page.getByRole('button', { name: /sign in/i })
  await email.waitFor({ state: 'visible', timeout: 15000 }).catch(() => {})

  check('Login: email field visible', await email.isVisible())
  check('Login: password field visible (masked)', await password.isVisible())
  check('Login: "Sign In" button visible', await signIn.isVisible())
  check('Login: Levisa Capital branding', await page.getByText('Levisa Capital', { exact: false }).first().isVisible())
  check('Login: page title mentions Levisa', /levisa/i.test(await page.title()), await page.title())
  check('Login: Sign In disabled while fields are empty', await signIn.isDisabled())
  await email.fill('smoke-test@example.invalid')   // email only — never a password, never submitted
  check('Login: Sign In stays disabled without a password', await signIn.isDisabled())
  await email.fill('')

  const body = await page.locator('body').innerText()
  const portalWords = ['Sign Out', 'Master', 'Upload Review', 'Audit Logs', 'Invoices to Advance', 'Advanced Invoices']
  const leaked = portalWords.filter((w) => body.includes(w))
  check('No protected portal shown when signed out', leaked.length === 0, leaked.length ? `found: ${leaked.join(', ')}` : '')

  await page.goto(`${base}admin`, { waitUntil: 'networkidle' })
  check('Deep link while signed out still shows the login screen', await page.locator('input[type="email"]').isVisible())

  await page.goto(base, { waitUntil: 'networkidle' })
  await page.screenshot({ path: path.join(artifacts, 'login-desktop.png'), fullPage: true })

  // ── 4. axe-core ─────────────────────────────────────────────────────────
  await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') })
  const axe = await page.evaluate(async () => {
    const r = await axe.run(document, { resultTypes: ['violations'] })
    return r.violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, helpUrl: v.helpUrl, nodes: v.nodes.map((n) => ({ target: n.target, html: n.html.slice(0, 200), summary: n.failureSummary })) }))
  })

  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, serviceWorkers: 'block' })
  const mpage = await mobile.newPage()
  await mpage.route('**/*.supabase.co/**', (route) => (route.request().method() === 'GET' && !/\/auth\/v1\/token/.test(route.request().url()) ? route.continue() : route.abort()))
  await mpage.goto(base, { waitUntil: 'networkidle' })
  await mpage.locator('input[type="email"]').waitFor({ state: 'visible', timeout: 15000 }).catch(() => {})
  check('Mobile (390px): login form visible', await mpage.locator('input[type="email"]').isVisible())
  await mpage.screenshot({ path: path.join(artifacts, 'login-mobile.png'), fullPage: true })

  writeFileSync(path.join(artifacts, 'axe-report.json'), JSON.stringify({ url: base, violations: axe }, null, 2))
  console.log(`\naxe-core: ${axe.length} violation rule(s) on the login screen`)
  for (const v of axe) {
    console.log(`  [${v.impact}] ${v.id} — ${v.help} (${v.nodes.length} node(s))`)
    for (const n of v.nodes) console.log(`      ${n.target.join(' ')}  ${n.html}`)
  }
  const critical = axe.filter((v) => v.impact === 'critical')
  const serious = axe.filter((v) => v.impact === 'serious')
  check('axe: no CRITICAL violations', critical.length === 0, critical.map((v) => v.id).join(', '))
  if (serious.length) console.log(`FINDING  axe SERIOUS (reported, not failing): ${serious.map((v) => v.id).join(', ')}`)

  if (consoleErrors.length) console.log(`\nBrowser console errors (${consoleErrors.length}):\n  ${consoleErrors.join('\n  ')}`)
  console.log(`Supabase requests seen (GET only allowed): ${supabaseCalls.length ? [...new Set(supabaseCalls)].join(', ') : 'none'}`)
} catch (e) {
  check('Smoke run completed', false, String(e?.stack ?? e))
} finally {
  await browser?.close()
  server.close()
  if (tempDir) rmSync(tempDir, { recursive: true, force: true })
}

const failed = results.filter((r) => !r.ok)
console.log(`\nSmoke: ${results.length - failed.length} passed, ${failed.length} failed`)
console.log(`Screenshots: ${path.join(artifacts, 'login-desktop.png')}, ${path.join(artifacts, 'login-mobile.png')}`)
if (failed.length) exitCode = 1
process.exit(exitCode)
