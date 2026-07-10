import CreateNewDesignButton from "@/components/buttons/CreateNewDesignButton";
import DesignRoomCard from "@/components/ui/DesignRoomCard";
import EmptyDashboard from "@/components/ui/EmptyDashboard";
import DesignRoomModel from "@/db/models/designRoomModel";
import connectDB from "@/lib/connectDB";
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

  if (!user) redirect("/login");

  await connectDB();

  const designsRaw = await DesignRoomModel.find({ userId: user._id }).sort({
    createdAt: -1,
  });
  const designData = JSON.parse(JSON.stringify(designsRaw));

  return (
    <main className="flex-1 h-full flex flex-col overflow-hidden bg-slate-50/50">
      <header className="h-24 px-12 flex items-center justify-between shrink-0 bg-white border-b border-emerald-50">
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

      {designData.length === 0 ? (
        <div className="flex-1 flex items-center justify-center p-8">
          <EmptyDashboard />
        </div>
      ) : (
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 auto-rows-max gap-8 p-8 overflow-y-auto">
          {designData.map((design, i) => (
            <DesignRoomCard
              key={design._id}
              design={design}
              isLatest={i === 0}
            />
          ))}
        </div>
      )}
    </main>
  );
}

export default page;
