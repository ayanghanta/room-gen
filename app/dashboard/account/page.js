import DeleteAccountButton from "@/components/buttons/DeleteAccountButton";
import LogoutButton from "@/components/buttons/LogoutButton";
import {
  PiCameraBold,
  PiEnvelopeSimpleBold,
  PiUserCircleBold,
} from "react-icons/pi";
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
    <main className="flex-1 h-screen overflow-y-auto bg-[#F9FBFA] p-12">
      <header className="mb-12">
        <h1 className="text-4xl font-black text-[#064E3B] uppercase tracking-tighter leading-none">
          My{" "}
          <span className="text-emerald-500 not-italic underline decoration-lime-400 decoration-4 underline-offset-8">
            Account
          </span>
        </h1>
      </header>

      <div className="max-w-3xl space-y-8">
        <section className="bg-white border border-emerald-50 rounded-[40px] p-10">
          <div className="flex items-center gap-8 mb-10">
            <div className="relative group cursor-pointer">
              <div className="w-24 h-24 bg-emerald-50 rounded-4xl flex items-center justify-center border border-emerald-100 overflow-hidden">
                <PiUserCircleBold size={60} className="text-emerald-200" />
              </div>

              <div className="absolute inset-0 bg-[#064E3B]/60 rounded-4xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                <PiCameraBold size={24} />
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-black text-[#064E3B] uppercase italic">
                {user.name}
              </h2>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="space-y-2">
              <label className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">
                Registered Email
              </label>

              <div className="flex items-center gap-4 px-6 py-4 bg-emerald-50/30 border border-emerald-100 rounded-2xl">
                <PiEnvelopeSimpleBold size={20} className="text-emerald-600" />

                <span className="text-sm font-bold text-[#064E3B]">
                  {user.email}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">
                Member Since
              </label>

              <p className="px-6 text-sm font-bold text-slate-500">
                {new Date(user.createdAt).toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                  day: "2-digit",
                })}
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white border border-emerald-50 rounded-[40px] p-10">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-8 ml-2">
            Account Management
          </h3>

          <div className="flex flex-col justify-center sm:flex-row gap-4">
            <LogoutButton />
            <DeleteAccountButton />
          </div>

          <p className="mt-8 text-center text-[9px] font-medium text-slate-300 leading-relaxed uppercase tracking-widest">
            Deleting your account will permanently erase
            <br />
            all your generated renders and style presets.
          </p>
        </section>
      </div>

      <footer className="mt-20 pt-8 border-t border-emerald-50 text-[8px] font-bold text-slate-200 uppercase tracking-[0.6em] flex justify-between">
        <p>Room-Gen System • Profile Security</p>
        <p>© 2026</p>
      </footer>
    </main>
  );
}
export default page;
