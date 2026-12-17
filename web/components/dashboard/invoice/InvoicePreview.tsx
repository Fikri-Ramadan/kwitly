import Logo from "@/components/Logo";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/lib/utils";

export default function InvoicePreview() {
  return (
    <div className="rounded-xl bg-muted/10 p-5">
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Logo logoOnly width={28} height={28} />
            <span className="text-sm font-extrabold">{'Studio Kita'}</span>
          </div>

          <div className="flex flex-col items-end gap-0.5">
            <span className="text-xs text-muted/90 tracking-widest">INVOICE</span>
            <span className="text-xs font-bold">{'INV-2026-0043'}</span>
          </div>
        </div>

        <Separator className={'my-4 h-[0.5px]!'} />

        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-0.5">
            <span className="text-xs text-muted">Kepada</span>
            <span className="text-xs font-bold">{'PT Maju Jaya'}</span>
          </div>

          <div className="flex flex-col items-end gap-0.5">
            <span className="text-xs text-muted">Terbit · Jatuh tempo</span>
            <span className="text-xs font-bold">{'3 Nov' + ' · ' + '17 Nov 2026'}</span>
          </div>
        </div>

        <Separator className={'my-4 h-[0.5px]!'} />

        <div className="flex flex-col gap-2">
          <div className="flex justify-between">
            <span className="text-xs">{'Desain logo' + ' x ' + 1}</span>
            <span className="text-xs">{formatCurrency(3_500_000, 1)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs">{'Hosting Tahunan' + ' x ' + 2}</span>
            <span className="text-xs">{formatCurrency(1_600_000, 1)}</span>
          </div>
        </div>

        <Separator className={'my-4 h-[0.5px]!'} />

        <div className="flex flex-col gap-2">
          <div className="flex justify-between">
            <span className="text-xs">Subtotal</span>
            <span className="text-xs">{formatCurrency(5_100_000, 1)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs">{'Pajak ' + 11 + '%'}</span>
            <span className="text-xs">{formatCurrency(561_000, 1)}</span>
          </div>
        </div>

        <div className="mt-3 mb-5 bg-primary-tint/40 rounded-md flex justify-between items-center p-3">
          <span className="text-[13px] text-primary font-bold">Total</span>
          <span className="text-[13px] text-primary font-bold">{'Rp ' + formatCurrency(5_661_000, 1)}</span>
        </div>

        <div className="flex flex-col">
          <span className="text-xs text-muted/90">{'Transfer BCA, 14 hari'}</span>
          <span className="text-xs text-muted/90">{'Terimakasih atas kerjsamanya.'}</span>
        </div>
      </div>
    </div>
  );
}