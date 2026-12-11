import { formatCurrency } from "@/lib/utils";
import { cn } from "cn";
import { CircleCheck, Clock, Pen, TriangleExclamationPoint } from "lucide-react";
import { Card } from "../ui/card";

const Icons = {
  pending: Clock,
  overdue: TriangleExclamationPoint,
  paid: CircleCheck,
  draft: Pen
};

const iconColors = {
  pending: 'text-warning-fg bg-warning-bg',
  overdue: 'text-danger-fg bg-danger-bg',
  paid: 'text-success-fg bg-success-bg',
  draft: 'text-draft-fg bg-draft-bg'
};

const borderColors = {
  pending: 'border-warning-bg',
  overdue: 'border-danger-bg',
  paid: 'border-success-bg',
  draft: 'border-draft-bg'
};

interface InvoiceInfoCardProps {
  type: 'pending' | 'overdue' | 'paid' | 'draft';
  title: string;
  amount: number;
  invoiceAmount?: number;
}

export default function InvoiceInfoCard({ type, title, amount, invoiceAmount }: InvoiceInfoCardProps) {
  const Icon = Icons[type];
  return (
    <Card className={cn('flex-1 flex flex-col justify-between h-40 p-5 border-[1.5px]', borderColors[type])}>
      <div className="flex justify-between items-center">
        <p className="max-w-2/3 text-[13px] leading-4 font-semibold text-muted">{title}</p>
        <span className={cn('p-2.5 rounded-md', iconColors[type])}>
          <Icon className="size-3.75" />
        </span>
      </div>

      {type !== 'draft' && (
        <span className="font-extrabold text-[22px]">Rp {formatCurrency(amount, 2)}</span>
      )}
      {type === 'draft' && (
        <span className="font-extrabold text-[22px]">{amount} Invoice</span>
      )}

      {type !== 'draft' && (
        <span className="font-medium text-[13px] text-muted/90">{invoiceAmount} invoice</span>
      )}
      {type === 'draft' && (
        <span className="font-medium text-[13px] text-muted/90">Belum dikirim</span>
      )}
    </Card>
  );
}