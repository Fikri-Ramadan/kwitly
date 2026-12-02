import InvoiceInfoCard from "./InvoiceInfoCard";

export default function InvoiceInfo() {
  // Get data from api
  
  return (
    <div className="flex flex-wrap gap-4">
      <InvoiceInfoCard
        type="pending"
        title="Menunggu Pembayaran"
        amount={18450000}
        invoiceAmount={6}
      />
      <InvoiceInfoCard
        type="overdue"
        title="Terlambat"
        amount={4200000}
        invoiceAmount={2}
      />
      <InvoiceInfoCard
        type="paid"
        title="Lunas bulan ini"
        amount={32800000}
        invoiceAmount={9}
      />
      <InvoiceInfoCard
        type="draft"
        title="Draft"
        amount={3}
      />
    </div>
  );
}