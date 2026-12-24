import LoadingSpinner from "@/components/LoadingSpinner";

export default function LoadingNewInvoice() {
  return (
    <div className="min-h-screen flex justify-center items-center">
      <LoadingSpinner />
    </div>
  );
}