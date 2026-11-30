/**
 * Edge Function: fix-cheque-lines
 *
 * Admin corrects what the AI read from a cheque's remittance stub:
 *   add    → link an invoice (the one the AI missed / misread) to the cheque
 *   remove → unlink an invoice the AI attached by mistake
 * Used from the Dashboard Audit To-Do ("Fix invoices" on a cheque whose
 * invoice total differs from the cheque amount). Not an automation trigger.
 *
 * POST /functions/v1/fix-cheque-lines
 * Body: { cheque_id, action: 'add' | 'remove', invoice_number, amount? }
 *   amount = what the cheque paid on that invoice (defaults to the invoice's amount)
 */

import { createClient } from '@supabase/supabase-js'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })

const TERMINAL = ['Paid', 'Void', 'Cancelled']

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_ANON_KEY')!,
      { global: { headers: { Authorization: req.headers.get('Authorization')! } } },
    )
    const { data: { user }, error: authErr } = await supabase.auth.getUser()
    if (authErr || !user) return json({ error: 'Unauthorized' }, 401)

    const service = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
    const { data: profile } = await service.from('profiles').select('role').eq('id', user.id).single()
    if (profile?.role !== 'admin') return json({ error: 'Forbidden — admin only' }, 403)

    const body = await req.json()
    const action = body.action
    const cheque_id = body.cheque_id
    const invoice_number = String(body.invoice_number ?? '').replace(/[#\s]/g, '').replace(/[^A-Za-z0-9-]/g, '')
    if (!cheque_id || !['add', 'remove'].includes(action) || !invoice_number) {
      return json({ error: 'cheque_id, action (add|remove) and invoice_number are required' }, 400)
    }

    const { data: cheque } = await service.from('cheques').select('id, check_number, amount').eq('id', cheque_id).single()
    if (!cheque) return json({ error: 'Cheque not found' }, 404)
    const { data: inv } = await service.from('invoices')
      .select('id, invoice_number, invoice_amount, status').eq('invoice_number', invoice_number).maybeSingle()
    if (!inv) return json({ error: `Invoice ${invoice_number} is not in the portal — upload/add that invoice first, then try again.` }, 404)

    // Every row of this physical cheque (n8n / older uploads may have several rows per cheque number).
    const key = (cheque.check_number ?? '').replace(/\D/g, '').replace(/^0+/, '')
    let chequeIds = [cheque.id]
    if (key) {
      const { data: rows } = await service.from('cheques').select('id, check_number').ilike('check_number', `%${key}`)
      chequeIds = (rows ?? []).filter((r) => (r.check_number ?? '').replace(/\D/g, '').replace(/^0+/, '') === key).map((r) => r.id)
      if (!chequeIds.includes(cheque.id)) chequeIds.push(cheque.id)
    }

    const now = new Date().toISOString()
    let summary: string
    let warning: string | null = null

    if (action === 'add') {
      const paid = body.amount === undefined || body.amount === null || body.amount === ''
        ? Number(inv.invoice_amount) : Number(String(body.amount).replace(/[$,\s]/g, ''))
      if (!Number.isFinite(paid) || paid <= 0) return json({ error: 'Amount must be a number greater than 0' }, 400)

      // Already on this cheque? update its amount instead of failing on the primary key.
      const { error: linkErr } = await service.from('cheque_invoices').upsert({
        cheque_id: cheque.id, invoice_id: inv.id, amount: paid, invoice_amount_on_cheque: paid,
      }, { onConflict: 'cheque_id,invoice_id' })
      if (linkErr) throw linkErr

      await service.from('cheques').update({ status: 'matched', matched_at: now }).in('id', chequeIds).neq('status', 'matched')

      // A cheque naming an invoice IS proof Ryder paid it (same rule as the upload path).
      if (!TERMINAL.includes(inv.status)) {
        await service.from('invoices').update({
          status: 'Paid', paid_at: now, ryder_paid_at: now, due_date: null,
        }).eq('id', inv.id)
      }
      if (Math.abs(Number(inv.invoice_amount) - paid) > 0.01) {
        warning = `Portal invoice amount is $${Number(inv.invoice_amount).toFixed(2)} but you entered $${paid.toFixed(2)} — the dashboard total uses the portal amount.`
      }
      summary = `Cheque ${cheque.check_number ?? ''}: invoice ${inv.invoice_number} added manually ($${paid.toFixed(2)})`
    } else {
      await service.from('cheque_invoices').delete().in('cheque_id', chequeIds).eq('invoice_id', inv.id)
      await service.from('cheques').update({ invoice_id: null, invoice_number: null }).in('id', chequeIds).eq('invoice_id', inv.id)
      summary = `Cheque ${cheque.check_number ?? ''}: invoice ${inv.invoice_number} removed manually (status of the invoice was not changed)`
    }

    // Re-check the cheque: once its linked invoices add up to the cheque amount, close its open "unmatched" alerts.
    const { data: linked } = await service.from('cheque_invoices').select('invoice_id').in('cheque_id', chequeIds)
    const ids = [...new Set((linked ?? []).map((l) => l.invoice_id))]
    const { data: invs } = ids.length
      ? await service.from('invoices').select('invoice_amount').in('id', ids)
      : { data: [] as { invoice_amount: number }[] }
    const total = Math.round((invs ?? []).reduce((s, i) => s + Number(i.invoice_amount), 0) * 100) / 100
    const matches = cheque.amount !== null && Math.abs(total - Number(cheque.amount)) < 0.01
    if (matches) {
      await service.from('needs_attention')
        .update({ resolved: true, resolved_at: now, resolved_by: user.id })
        .in('cheque_id', chequeIds).eq('resolved', false)
    }

    await service.from('audit_logs').insert({
      table_name: 'cheques',
      record_id: cheque.id,
      action: 'update',
      actor_id: user.id,
      actor_email: user.email,
      invoice_number: inv.invoice_number,
      summary: `${summary}${matches ? ' — invoices now match the cheque amount' : ` — invoices total $${total.toFixed(2)} vs cheque $${Number(cheque.amount ?? 0).toFixed(2)}`}`,
      source: 'fix-cheque-lines',
    })

    return json({ success: true, invoices_total: total, cheque_amount: cheque.amount, matches, warning })
  } catch (err) {
    console.error('fix-cheque-lines error:', err)
    return json({ error: err instanceof Error ? err.message : String(err) }, 500)
  }
})
