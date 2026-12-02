/**
 * Edge Function: admin-delete-invoices   (admin only)
 *
 * Deletes one or many invoices from the Master tab (row menu "Delete" or the
 * bulk "Delete selected" bar). Any status can be deleted by an admin.
 *
 * Each invoice is archived first, exactly like the customer delete:
 *   1. full row snapshot → public.deleted_invoices (Deleted Invoices tab, restorable)
 *   2. delete the invoice row (if that fails, the archive row is removed again)
 *   3. audit_logs row with the admin + optional reason
 * One invoice failing never stops the others; the reply lists both.
 *
 * Note: deleting also removes rows that hang off the invoice (timeline,
 * cheque links, Ryder send history, open alerts — ON DELETE CASCADE).
 * "Restore" brings back the invoice row only.
 *
 * POST /functions/v1/admin-delete-invoices   { invoice_ids: string[], reason?: string }
 * Returns { deleted: [{ id, invoice_number }], failed: [{ id, invoice_number?, error }] }
 */

import { HttpError, json, preflight } from '../_shared/http.ts'
import { adminClient, requireRole } from '../_shared/auth.ts'

const MAX_PER_CALL = 200
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

Deno.serve(async (req) => {
  const pre = preflight(req)
  if (pre) return pre

  const admin = adminClient()
  try {
    const caller = await requireRole(req, admin, ['admin'])
    const body = await req.json().catch(() => ({})) as { invoice_ids?: unknown; reason?: unknown }
    const ids = [...new Set(Array.isArray(body.invoice_ids) ? body.invoice_ids.map(String) : [])]
    if (!ids.length) throw new HttpError(400, 'invoice_ids is required')
    if (ids.length > MAX_PER_CALL) throw new HttpError(400, `At most ${MAX_PER_CALL} invoices at a time`)
    if (ids.some((id) => !UUID.test(id))) throw new HttpError(400, 'invoice_ids must be invoice ids')
    const reason = typeof body.reason === 'string' ? body.reason.trim().slice(0, 500) : ''

    const { data: rows, error } = await admin.from('invoices').select('*').in('id', ids)
    if (error) throw error
    const byId = new Map((rows ?? []).map((r) => [r.id as string, r]))

    const deleted: { id: string; invoice_number: string }[] = []
    const failed: { id: string; invoice_number?: string; error: string }[] = []
    for (const id of ids) {
      const row = byId.get(id)
      if (!row) { failed.push({ id, error: 'Invoice not found — it may already be deleted' }); continue }

      const { data: archived, error: archiveErr } = await admin.from('deleted_invoices').insert({
        invoice_id: row.id,
        invoice_number: row.invoice_number,
        invoice_amount: row.invoice_amount,
        status_at_delete: row.status,
        client_id: row.client_id,
        snapshot: row,
        drive_file_id: row.drive_file_id ?? null,
        drive_file_url: row.drive_file_url ?? null,
        storage_path: row.storage_path ?? null,
        deleted_by: caller.user.id,
        deleted_by_email: caller.user.email ?? null,
      }).select('id').single()
      if (archiveErr || !archived) {
        console.error('archive failed', row.invoice_number, archiveErr)
        failed.push({ id, invoice_number: row.invoice_number, error: 'Could not archive it, so it was not deleted' })
        continue
      }

      const { error: delErr } = await admin.from('invoices').delete().eq('id', id)
      if (delErr) {
        console.error('delete failed', row.invoice_number, delErr)
        await admin.from('deleted_invoices').delete().eq('id', archived.id)
        failed.push({ id, invoice_number: row.invoice_number, error: delErr.message })
        continue
      }
      deleted.push({ id, invoice_number: row.invoice_number })
    }

    if (deleted.length) {
      await admin.from('audit_logs').insert(deleted.map((d) => ({
        table_name: 'invoices',
        record_id: d.id,
        action: 'delete',
        actor_id: caller.user.id,
        actor_email: caller.user.email,
        invoice_number: d.invoice_number,
        old_status: byId.get(d.id)?.status ?? null,
        summary: `Admin deleted invoice ${d.invoice_number}${reason ? ` — ${reason}` : ''}`,
        source: 'admin-delete-invoices',
      }))).then(({ error: e }) => { if (e) console.error('audit insert failed (non-fatal):', e) })
    }

    return json({ deleted, failed })
  } catch (err) {
    const status = err instanceof HttpError ? err.status : 500
    if (status === 500) console.error('admin-delete-invoices error:', err)
    return json({ error: err instanceof Error ? err.message : String(err) }, status)
  }
})
