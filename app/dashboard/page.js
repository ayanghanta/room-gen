import CreateNewDesignButton from "@/components/buttons/CreateNewDesignButton";
import EmptyDashboard from "@/components/ui/EmptyDashboard";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

async function page() {
  const cookieStore = await cookies();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/me`,
    {
      headers: {
        Cookie: cookieStore.toString(),
      },
      cache: "no-store",
    },
  );

  if (!response.ok) {
    redirect("/login");
  }

  const data = await response.json();

  const user = data.user;

  return (
    <main className="flex-1 flex flex-col overflow-hidden">
      <header className="h-24 px-12 flex items-center justify-between shrink-0 bg-white/30 backdrop-blur-sm border-b border-emerald-50">
        <div>
          <h1 className="text-2xl font-black text-[#064E3B] uppercase leading-none">
            Welcome <span className="text-amber-600">{user.name}</span>
          </h1>
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.3em] mt-1">
            Your design workstation
          </p>
        </div>

        <CreateNewDesignButton />
      </header>

      {/* Content Container */}
      <EmptyDashboard />
    </main>
  );
}
export default page;
