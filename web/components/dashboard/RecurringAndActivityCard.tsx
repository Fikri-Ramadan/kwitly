import { cn, formatCurrency } from "@/lib/utils";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Separator } from "../ui/separator";
import UserAvatar from "./UserAvatar";
import { dateOptions } from "@/lib/definitions";

const recurrings = [
  {
    clientName: 'PT Maju Jaya',
    recurringDetails: {
      frequency: 'Bulanan',
      nextRunAt: '2026-12-1',
    },
    total: 9_900_000
  },
  {
    clientName: 'CV Galery Indonesia',
    recurringDetails: {
      frequency: 'Tahunan',
      nextRunAt: '2027-6-5',
    },
    total: 12_300_000
  },
  {
    clientName: 'PT Yahahaa',
    recurringDetails: {
      frequency: 'Mingguan',
      nextRunAt: '2026-12-15',
    },
    total: 700_000
  },
];

const activities: any[] = [
  {
    description: 'INVOICE_PAID',
    invoiceNumber: 'INV-2026-0025',
    clientName: 'PT Maju Jaya',
    createdAt: '2026-12-12T13:00:00Z'
  },
  {
    description: 'INVOICE_AUTO_CREATED',
    invoiceNumber: 'INV-2026-0030',
    clientName: 'Kopi Senja',
    createdAt: '2026-12-11T13:00:00Z'
  },
  {
    description: 'INVOICE_SENT',
    invoiceNumber: 'INV-2026-0020',
    clientName: 'PT Astra Motors',
    createdAt: '2026-12-08T13:00:00Z'
  },
];

const activityDetails: any = {
  INVOICE_CREATED: 'Invoice dibuat',
  INVOICE_AUTO_CREATED: 'Invoice dibuat otomatis',
  INVOICE_SENT: 'Invoice dikirim',
  INVOICE_PAID: 'Pembayaran diterima',
};

export default function RecurringAndActivityCard() {
  return (
    <Card className="flex-2/5 rounded-xl border-0 p-5 gap-2">
      <div>
        <span className="font-bold text-base">Recurring berikutnya</span>
        <Separator className={'my-3 h-[0.5px]!'} />
        <div>
          {recurrings.map((rec, index) => {
            const nextRunDate = new Date(rec.recurringDetails.nextRunAt);
            return (
              <div key={`rec-${index}`}>
                <div className="flex justify-between items-center">
                  <div className="font-medium flex items-center gap-3">
                    <UserAvatar name={rec.clientName} />
                    <div className="flex flex-col">
                      <span className="font-semibold">{rec.clientName}</span>
                      <span className="text-muted text-xs">{rec.recurringDetails.frequency + ' · ' + nextRunDate.toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        ...(new Date().getFullYear() !== nextRunDate.getFullYear() && { year: 'numeric' })
                      })}</span>
                    </div>
                  </div>
                  <span className="font-bold text-[13px]">Rp {formatCurrency(rec.total, 2)}</span>
                </div>
                <Separator className={'my-3 h-[0.5px]!'} />
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <span className="font-bold text-base">Aktivitas</span>
        <div className="my-3 space-y-4">
          {activities.map((acti, index) => {
            return (
              <div
                key={`acti-${index}`}
                className="flex items-center gap-2"
              >
                <div className={cn(
                  'size-2.5 rounded-full',
                  index === 0 && 'bg-green-500',
                  index === 1 && 'bg-green-700',
                  index === 2 && 'bg-orange-600',
                )}></div>
                <div className="flex flex-col justify-center leading-4">
                  <span className="font-bold text-[13px]">{activityDetails[acti.description]}</span>
                  <span className="font-medium text-xs text-muted/80">{acti.invoiceNumber + ' · ' + acti.clientName}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </Card>
  );
}