import BreadCrumbComp from "@/components/BreadCrumbComp";
import ChooseClientCard from "@/components/dashboard/invoice/ChooseClientCard";
import ChooseProductCard from "@/components/dashboard/invoice/ChooseProductCard";
import InvoiceActiveBar from "@/components/dashboard/invoice/InvoiceActionBar";
import InvoicePreview from "@/components/dashboard/invoice/InvoicePreview";
import RecurringCard from "@/components/dashboard/invoice/RecurringCard";
import TaxNoteCard from "@/components/dashboard/invoice/TaxNoteCard";
import { ProfileDropdown } from "@/components/dashboard/ProfileDropdown";
import SearchBar from "@/components/dashboard/SearchBar";
import { authGet } from "@/lib/auth/server-api";
import { getSession } from "@/lib/auth/session";
import { DummyClient, DummyProduct } from "@/lib/definitions";
import { CategoryDetails, ClientDetails, ProductDetails } from "@/lib/types";
import { redirect } from "next/navigation";

export default async function NewInvoicePage() {
  const session = await getSession();

  if (!session) return redirect('/sign-in');

  // const resClients = await authGet<ClientDetails[]>('/client');
  // const defaultClient = resClients.ok ? (resClients.data[0] ?? null) : null;
  // const myClients = resClients.ok ? resClients.data : null;

  // const  resProducts = await authGet<CategoryDetails[]>('/category');
  // const defaultProduct = resProducts.ok ? (resProducts.data[0].products[0] ?? null) : null;
  // const myProducts = resProducts.ok ? resProducts.data : null;

  const defaultClient = DummyClient[0];
  const myClients = DummyClient;
  const defaultProduct = DummyProduct[0].products[0];
  const myProducts = DummyProduct;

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

      <div className="flex justify-between gap-5">
        <div className="max-w-[63%] w-full space-y-4">
          <ChooseClientCard
            defaultClient={defaultClient}
            myClients={myClients}
          />
          <ChooseProductCard
            defaultProduct={defaultProduct}
            myProducts={myProducts}
          />
          <TaxNoteCard />
          <RecurringCard />
        </div>

        <div className="max-w-[37%] w-full sticky self-start top-6 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-base font-bold">Pratinjau</span>
            <span className="text-[13px] text-muted/90">Diperbarui langsung</span>
          </div>

          <InvoicePreview
            company={session.company ?? session.fullName}
          />
        </div>
      </div>

      <InvoiceActiveBar />
    </div>
  );
}