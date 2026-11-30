-- Reset cheque 0006508024 (Ryder, $6,754.27) so it can be re-uploaded and re-read.
-- Run in Supabase SQL Editor on project fhmdtbvpjqftwsbdihcu. Safe to run twice.
--
-- 1. removes the old cheque row, its links, to-do, alerts and upload jobs
-- 2. puts the 7 invoices on the cheque stub back to "Acknowledged" (Ryder confirmed)
-- 3. creates any of the 7 that are missing from the portal (under client RZR)
-- 4. prints a check table

begin;

-- ── 1. remove the old cheque ────────────────────────────────
create temp table _c on commit drop as
  select id from public.cheques where regexp_replace(check_number,'^0+','') = '6508024';

delete from public.audit_todos     where cheque_id in (select id from _c) or check_number in ('0006508024','6508024');
delete from public.needs_attention where cheque_id in (select id from _c);
delete from public.document_jobs   where cheque_id in (select id from _c)
   or regexp_replace(coalesce(extracted->>'check_number',''),'^0+','') = '6508024';
delete from public.cheque_invoices where cheque_id in (select id from _c);
delete from public.cheques         where id in (select id from _c);

-- ── 2. the 7 invoices printed on the cheque stub (invoice date 09/19/2026) ──
create temp table _inv(invoice_number text, amount numeric(12,2)) on commit drop;
insert into _inv values
  ('22156489', 1422.30),   -- first line of the stub: please confirm it reads ...489
  ('22156839',  706.61),
  ('22156842',  863.89),
  ('22156850',  988.02),
  ('22156851',  871.22),
  ('22156852',  979.68),
  ('22156853',  922.55);      -- total 6,754.27 = cheque amount

-- ── 3. create the ones the portal doesn't have yet ──────────
insert into public.invoices (invoice_number, client_id, unit_number, invoice_date, invoice_amount, status,
                             ryder_submitted_at, ryder_confirmed_at, due_date)
select n.invoice_number,
       (select id from public.clients where name ilike 'RZR%' order by created_at limit 1),
       '', date '2026-09-19', n.amount, 'Acknowledged',
       now(), now(), current_date + 60
from _inv n
where not exists (select 1 from public.invoices i where i.invoice_number = n.invoice_number);

-- ── 4. existing invoices → Acknowledged (undo the "Paid" from the old upload) ──
update public.invoices i
   set status             = 'Acknowledged',
       ryder_confirmed_at = coalesce(i.ryder_confirmed_at, now()),
       ryder_submitted_at = coalesce(i.ryder_submitted_at, now()),
       paid_at            = null,
       ryder_paid_at      = null,
       due_date           = current_date + 60
  from _inv n
 where i.invoice_number = n.invoice_number
   and i.status::text not in ('Void','Cancelled');

-- ── 5. check: every row should be Acknowledged and amounts should match ──
select n.invoice_number, n.amount as on_cheque, i.invoice_amount as in_portal,
       i.status, i.advance_number,
       case when i.invoice_amount = n.amount then 'ok' else 'AMOUNT DIFFERS' end as amount_check
  from _inv n left join public.invoices i on i.invoice_number = n.invoice_number
 order by n.invoice_number;

commit;

