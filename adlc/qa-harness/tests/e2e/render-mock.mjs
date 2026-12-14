// TS-07 visual-parity helper: renders a screen mock HTML file (a static design reference under
// adlc/stages/design/ui-design/screen-mocks/) to a PNG in tests/e2e/artifacts/ so it can be
// compared side by side with the portal screenshot taken by smoke.mjs.
//
// READ-ONLY: opens a local file:// mock only. Every non-file request is aborted, so nothing
// reaches the portal, Supabase, or any other network host.
//
//   node tests/e2e/render-mock.mjs SM-001-login            # 1280x800 desktop + 390x844 mobile
import { existsSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { chromium } from 'playwright-core'

const here = path.dirname(fileURLToPath(import.meta.url))
const adlc = path.resolve(here, '../../..')
const artifacts = path.join(here, 'artifacts')
const stem = process.argv[2] ?? 'SM-001-login'
const mock = path.join(adlc, 'stages', 'design', 'ui-design', 'screen-mocks', `${stem}.html`)
if (!existsSync(mock)) { console.error(`Mock not found: ${mock}`); process.exit(2) }

async function launch() {
  try {
    return await chromium.launch({ headless: true })
  } catch (e) {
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
const browser = await launch()
const blocked = []
try {
  for (const [label, viewport, isMobile] of [['desktop', { width: 1280, height: 800 }, false], ['mobile', { width: 390, height: 844 }, true]]) {
    const ctx = await browser.newContext({ viewport, isMobile })
    const page = await ctx.newPage()
    await page.route('**/*', (route) => {
      const u = route.request().url()
      if (u.startsWith('file:')) return route.continue()
      blocked.push(u)
      return route.abort()
    })
    await page.goto(pathToFileURL(mock).href, { waitUntil: 'load' })
    const out = path.join(artifacts, `${stem}-mock-${label}.png`)
    await page.screenshot({ path: out, fullPage: true })
    console.log(`Rendered ${stem} (${label} ${viewport.width}x${viewport.height}) -> ${out}`)
    await ctx.close()
  }
} finally {
  await browser.close()
}
console.log(`Non-file requests blocked: ${blocked.length ? [...new Set(blocked)].join(', ') : 'none'}`)
