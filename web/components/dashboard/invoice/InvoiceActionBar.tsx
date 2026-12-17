import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { Send } from "lucide-react";

export default function InvoiceActiveBar() {
  return (
    <Card className="z-10 sticky bottom-6 py-3 px-5 flex flex-row items-center justify-between bg-white shadow-[0_12px_30px_-10px_rgba(15,23,42,0.18)] ring-0.5">
      <div className="flex flex-col items-start -space-y-0.5">
        <span className="text-[13px] text-muted font-medium">Total · {2} item</span>
        <span className="text-[22px] text-primary font-extrabold">Rp {formatCurrency(5_661_000, 1)}</span>
      </div>

      <div className="flex items-center gap-2">
        <Button variant={'outline'} className={'px-4 py-5 font-semibold border-[1.5px]'}>Batal</Button>
        <Button variant={'outline'} className={'px-4 py-5 font-semibold border-[1.5px]'}>Simpan draft</Button>
        <Button className={'px-4 py-5 font-semibold'}><Send /> Kirim ke klien</Button>
      </div>
    </Card>
  )
}