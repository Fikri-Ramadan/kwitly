import BreadCrumbComp from "@/components/BreadCrumbComp";
import ChooseClientCard from "@/components/dashboard/invoice/ChooseClientCard";
import ChooseProductCard from "@/components/dashboard/invoice/ChooseProductCard";
import RecurringCard from "@/components/dashboard/invoice/RecurringCard";
import TaxNoteCard from "@/components/dashboard/invoice/TaxNoteCard";
import { ProfileDropdown } from "@/components/dashboard/ProfileDropdown";
import SearchBar from "@/components/dashboard/SearchBar";
import { getSession } from "@/lib/auth/session";
import { redirect } from "next/navigation";

export default async function NewInvoicePage() {
  const session = await getSession();

  if (!session) return redirect('/sign-in');

  return (
    <div className="px-11 py-6 text-2xl space-y-5">
      <div className="flex justify-between">
        <SearchBar />
        <ProfileDropdown name={session.fullName} email={session.email} />
      </div>

      <div className="space-y-1.5">
        <BreadCrumbComp links={[
          { title: 'Dashboard', href: '/dashboard' },
          { title: 'Invoice', href: '/dashboard/invoices' },
          { title: 'Buat Baru', href: '/dashboard/invoices/new' },
        ]} />
        <h2 className="text-[28px] font-bold">Buat invoice baru</h2>
      </div>

      <div className="flex items-start justify-between gap-5">
        <div className="flex-3/5 space-y-4 mb-100">
          <ChooseClientCard />
          <ChooseProductCard />
          <TaxNoteCard />
          <RecurringCard />
        </div>
        <div className="sticky top-6 self-start flex-2/5 border border-red-500">asd</div>
      </div>
    </div>
  );
}