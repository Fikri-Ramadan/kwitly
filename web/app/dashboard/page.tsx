import FollowUpCard from "@/components/dashboard/FollowUpCard";
import InvoiceInfo from "@/components/dashboard/InvoiceInfo";
import { ProfileDropdown } from "@/components/dashboard/ProfileDropdown";
import RecurringAndActivityCard from "@/components/dashboard/RecurringAndActivityCard";
import { RevenueBarChart } from "@/components/dashboard/RevenueBarChart";
import SearchBar from "@/components/dashboard/SearchBar";
import { TableInvoice } from "@/components/dashboard/TableInvoice";
import { Button } from "@/components/ui/button";
import { getSession } from "@/lib/auth/session";
import { dateOptions } from "@/lib/definitions";
import { ArrowDownToLine, Plus } from "lucide-react";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) return redirect('/sign-in');

  return (
    <div className="px-11 py-6 text-2xl space-y-5">

      <div className="flex justify-between">
        <SearchBar />
        <ProfileDropdown name={session.fullName} email={session.email} />
      </div>

      <div className="flex items-center justify-between">
        <div className="space-y-1.5">
          <h2 className="text-[26px] font-bold">Selamat siang, {session.fullName.split(' ')[0]}</h2>
          <p className="text-sm text-muted/90 font-medium">{new Date().toLocaleDateString("id-ID", dateOptions)}</p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={'outline'}
            className={'px-4 py-5 border'}
          >
            <ArrowDownToLine className="size-3" /> Ekspor laporan
          </Button>
          <Button
            className={'px-5 py-5.5'}
          >
            <Plus /> Buat invoice
          </Button>
        </div>
      </div>

      <InvoiceInfo />

      <div className="flex items-start gap-4">
        <RevenueBarChart />
        <FollowUpCard />
      </div>

      <div className="flex items-start gap-4">
        <TableInvoice />
        <RecurringAndActivityCard />
      </div>
    </div>
  );
}