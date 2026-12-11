import { Clock, Pencil, Send, TriangleExclamationPoint } from "lucide-react";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Separator } from "../ui/separator";
import { Button } from "../ui/button";

export default function FollowUpCard() {
  return (
    <Card className="flex-2/5 rounded-xl border-0 p-5">
      <CardHeader className="px-0 flex justify-between items-center">
        <span className="font-bold text-base">Perlu ditindaklanjuti</span>
        <span className="px-3 py-0.5 font-bold text-xs bg-danger-bg text-danger-fg rounded-xl">3</span>
      </CardHeader>
      <Separator className={'h-[0.5px]!'} />
      <CardContent className="px-0 space-y-7">
        <div className="flex justify-start items-start gap-3">
          <div className="p-2.5 text-danger-fg bg-danger-bg rounded-md">
            <TriangleExclamationPoint className="size-5" />
          </div>
          <div className="flex flex-col gap-2">
            <div className="leading-4.5">
              <div className="font-semibold">PT Maju Jaya terlambat 8 hari</div>
              <div className="text-[13px] font-medium text-muted/90">
                INV-2026-0042 . Rp 4.200.000
              </div>
            </div>
            <Button className={'w-fit px-2.5 py-4.5 text-[13px] text-primary bg-primary-tint font-bold shadow-none hover:bg-primary/20'}>
              <Send className="size-3.5" /> Kirim pengingat
            </Button>
          </div>
        </div>

        <div className="flex justify-start items-start gap-3">
          <div className="p-2.5 text-warning-fg bg-warning-bg rounded-md">
            <Clock className="size-5" />
          </div>
          <div className="flex flex-col gap-2">
            <div className="leading-4.5">
              <div className="font-semibold">CV Nusantara jatuh tempo hari ini</div>
              <div className="text-[13px] font-medium text-muted/90">
                INV-2026-0041 . Rp 7.500.000
              </div>
            </div>
            <Button variant={'outline'} className={'w-fit px-2.5 py-4.5 text-[13px] font-bold shadow-none border-[1.5px]'}>
              <Send className="size-3.5" /> Kirim pengingat
            </Button>
          </div>
        </div>

        <div className="flex justify-start items-start gap-3">
          <div className="p-2.5 text-draft-fg bg-draft-bg rounded-md">
            <Pencil className="size-5" />
          </div>
          <div className="flex flex-col gap-2">
            <div className="leading-4.5">
              <div className="font-semibold">CV Nusantara jatuh tempo hari ini</div>
              <div className="text-[13px] font-medium text-muted/90">
                Terlama dibuat 25 sep 2026
              </div>
            </div>
            <Button variant={'outline'} className={'w-fit px-2.5 py-4.5 text-[13px] font-bold shadow-none border-[1.5px]'}>
              Tinjau draft
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}