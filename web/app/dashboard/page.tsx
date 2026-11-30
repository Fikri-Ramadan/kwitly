import { ProfileDropdown } from "@/components/dashboard/ProfileDropdown";
import { getSession } from "@/lib/auth/session";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) return redirect('/sign-in');

  return (
    <div className="px-8 py-4 text-2xl text-primary font-bold">
      <div className="flex justify-between">
        Dashboard
        <ProfileDropdown name={session.fullName} email={session.email} />
      </div>
    </div>
  );
}