'use client';

import { useInvoiceDraft } from "@/app/store/InvoiceDraftStore";
import Logo from "@/components/Logo";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/lib/utils";

export default function InvoicePreview({company}: {company: string}) {
  const clientDetails = useInvoiceDraft(s => s.clientDetails)
  const issueDate = useInvoiceDraft(s => s.issueDate);
  const dueDate = useInvoiceDraft(s => s.dueDate)
  const items = useInvoiceDraft(s => s.items)
  const taxDetails = useInvoiceDraft(s => s.taxDetails);
  
  const subtotal = items?.reduce(
    (acc, cur) => acc + cur.qty * cur.price,
    0
  ) ?? 0;
  const totalTax = subtotal * (taxDetails?.percent ?? 0) / 100;
  const total = subtotal + totalTax;

  return (
    <div className="rounded-xl bg-muted/10 p-5">
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="flex justify-between items-center">
          <div className="flex-1/2 flex items-center gap-2">
            <Logo logoOnly width={28} height={28} />
            <span className="text-xs font-extrabold">{company}</span>
          </div>

          <div className="flex-1/2 flex flex-col items-end gap-0.5">
            <span className="text-xs text-muted/90 tracking-widest">INVOICE</span>
            <span className="text-xs font-bold">{'INV-2026-0043'}</span>
          </div>
        </div>

        <Separator className={'my-4 h-[0.5px]!'} />

        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col gap-0.5">
            <span className="text-xs text-muted">Kepada</span>
            <span className="text-xs font-bold">{clientDetails?.name}</span>
          </div>

          <div className="flex flex-col items-end gap-0.5">
            <span className="text-xs text-muted">Terbit · Jatuh tempo</span>
            <span className="text-xs font-bold">{
              issueDate?.toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'short',
              }) + ' · ' +
              dueDate?.toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'short',
                ...(new Date().getFullYear() !== dueDate.getFullYear() && { year: 'numeric' })
              })
            }</span>
          </div>
        </div>

        <Separator className={'my-4 h-[0.5px]!'} />

        <div className="flex flex-col gap-2">
          {
            items?.map((item, index) => (
              <div key={`product-${index}`} className="flex justify-between gap-2">
                <span className="text-xs">{item.name + ' x ' + item.qty}</span>
                <span className="text-xs">{formatCurrency(item.qty * item.price, 1)}</span>
              </div>
            ))
          }
        </div>

        <Separator className={'my-4 h-[0.5px]!'} />

        <div className="flex flex-col gap-2">
          <div className="flex justify-between">
            <span className="text-xs">Subtotal</span>
            <span className="text-xs">{formatCurrency(subtotal, 1)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs">{'Pajak ' + taxDetails?.percent + '%'}</span>
            <span className="text-xs">{formatCurrency(totalTax, 1)}</span>
          </div>
        </div>

        <div className="mt-3 mb-5 bg-primary-tint/40 rounded-md flex justify-between items-center p-3">
          <span className="text-[13px] text-primary font-bold">Total</span>
          <span className="text-[13px] text-primary font-bold">{'Rp ' + formatCurrency(total, 1)}</span>
        </div>

        <div className="flex flex-col">
          <div className="max-w-full w-full wrap-break-word whitespace-pre-wrap text-xs text-muted/90">{taxDetails?.paymentTerms}</div>
          <div className="max-w-full w-full wrap-break-word whitespace-pre-wrap text-xs text-muted/90">{taxDetails?.note}</div>
        </div>
      </div>
    </div>
  );
}