import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader } from "../ui/card";
import Link from "next/link";
import { cn, formatCurrency } from "@/lib/utils";
import UserAvatar from "./UserAvatar";

interface Invoice {
  invoice: string;
  paymentStatus: 'paid' | 'pending' | 'overdue' | 'draft';
  totalAmount: number;
  clientName: string;
  paymentMethod?: string;
}

const paymentStatusList = {
  paid: 'Lunas',
  overdue: 'Terlambat',
  pending: 'Menunggu',
  draft: 'Belum dikirim'
};

const invoices: Invoice[] = [
  {
    invoice: "INV-2026-0041",
    paymentStatus: "overdue",
    totalAmount: 4_200_000,
    paymentMethod: "Credit Card",
    clientName: 'PT Maju Jaya',
  },
  {
    invoice: "INV-2026-0042",
    paymentStatus: "pending",
    totalAmount: 1_500_000,
    paymentMethod: "PayPal",
    clientName: 'CV Nusantara Digital',
  },
  {
    invoice: "INV-2026-0043",
    paymentStatus: "paid",
    totalAmount: 3_100_000,
    paymentMethod: "Bank Transfer",
    clientName: 'Toko Sinar Abadi',
  },
  {
    invoice: "INV-2026-0044",
    paymentStatus: "paid",
    totalAmount: 2_500_000,
    paymentMethod: "Credit Card",
    clientName: 'Kopi Senja',
  },
];

export function TableInvoice() {
  return (
    <Card className="w-full max-w-xl rounded-2xl border-0 pb-0">
      <CardHeader className="px-5 flex justify-between items-center">
        <span className="font-bold text-base">Invoice terbaru</span>
        <Link
          className="text-primary font-extrabold"
          href={'/dashboard/invoices'}
        >Lihat semua</Link>
      </CardHeader>
      <CardContent className="px-0">
        <Table className="w-full table-fixed">
          <TableHeader>
            <TableRow className="hover:bg-transparent bg-muted/4">
              <TableHead className="pl-5 w-[45%] text-left text-muted font-semibold text-[13px]" align="left">Klien</TableHead>
              <TableHead className="w-[30%] text-right text-muted font-semibold text-[13px]">Total</TableHead>
              <TableHead className="pr-5 w-[25%] pl-6 text-left text-muted font-semibold text-[13px]">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.slice(0, 4).map((invoice) => (
              <TableRow key={invoice.invoice} className="hover:bg-transparent">
                <TableCell className="pl-5 font-medium flex items-center gap-3 py-3">
                  <UserAvatar name={invoice.clientName} />
                  <div className="flex flex-col">
                    <span className="font-semibold">{invoice.clientName}</span>
                    <span className="text-muted text-xs">{invoice.invoice}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right font-bold tabular-nums">Rp. {formatCurrency(invoice.totalAmount, 2)}</TableCell>
                <TableCell className={'px-5'}>
                  <div
                    className={cn(
                      'px-2.5 py-1 w-fit flex items-center gap-1.5 font-bold text-xs rounded-2xl',
                      invoice.paymentStatus === 'pending' && 'bg-warning-bg text-warning-fg',
                      invoice.paymentStatus === 'paid' && 'bg-success-bg text-success-fg',
                      invoice.paymentStatus === 'overdue' && 'bg-danger-bg text-danger-fg',
                      invoice.paymentStatus === 'draft' && 'bg-draft-bg text-draft-fg',
                    )}
                  >
                    <div className={cn(
                      'size-1.5 rounded-full animate-pulse',
                      invoice.paymentStatus === 'pending' && 'bg-warning-fg!',
                      invoice.paymentStatus === 'paid' && 'bg-success-fg!',
                      invoice.paymentStatus === 'overdue' && 'bg-danger-fg!',
                      invoice.paymentStatus === 'draft' && 'bg-draft-fg!',
                    )}></div> 
                    {paymentStatusList[invoice.paymentStatus]}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>

  );
}
