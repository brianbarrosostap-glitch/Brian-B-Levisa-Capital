# Codebase Intake Pointer — Levisa Capital Invoice Factoring Portal

The live codebase is NOT copied here (copies drift). This workbench (`adlc/`) sits inside the project repository; the codebase is the repository root, one level above `adlc/`.

Repository: `Brian B Levisa Capital` (git, branch `main`, plus `develop` for the portal-automation work). Snapshot date: 2026-12-14, HEAD `8f2818b`.

## Codebase Manifest (repo-relative paths)

| Area | Path | Notes |
|---|---|---|
| Frontend entry | `src/main.jsx`, `src/App.jsx` | React 19 + Vite 8, plain JS/JSX, auth listener + role routing |
| Design tokens | `src/tokens.js` | All colours, status colours, customer/admin status labels |
| Shared UI | `src/components/ui.jsx` and other files in `src/components/` | Shell, Topbar, Card, Btn, Badge, Modal, Tabs, NotificationBell, FilePreview, UploadDocumentModal |
| Admin pages | `src/pages/admin/` | Dashboard, Master, InvoiceDetailModal, Checks (Cheques), UploadReview, PastInvoices, DeletedInvoices, Automation, Connections, Alerts, AuditLogs, AuditTodos, HowItWorks |
| Customer pages | `src/pages/customer/` | InvoicesToAdvance, AdvancedInvoices, MyUploads |
| Frontend libs/hooks | `src/lib/`, `src/hooks/` | supabase client, files, alerts, documentJobs, masterFilters, persistent state, date range |
| Edge functions | `supabase/functions/` | 20 Deno functions + `_shared/` modules |
| Migrations | `supabase/migrations/` | Postgres schema, RLS, triggers, views, pg_cron |
| Ops scripts | `deploy-functions.ps1`, `deploy-functions.sh`, `scripts/clone-prod-to-dev.ps1` | |
| Build config | `package.json`, `vite.config.js`, `eslint.config.js` | |

Secrets (`.env`, function secrets) are intentionally excluded from intake.
