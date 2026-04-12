import {
  PiHouseBold,
  PiQuestionBold,
  PiSignOutBold,
  PiSquaresFourBold,
  PiUserCircleBold,
} from "react-icons/pi";
import LogoutButton from "./buttons/LogoutButton";
import Link from "next/link";

function DashboardSidebar() {
  return (
    <aside className="w-64 bg-white border-r border-emerald-50 flex flex-col py-8 px-4">
      <div className="flex items-center gap-3 mb-16 px-2">
        <div className="w-10 h-10 bg-[#064E3B] rounded-2xl flex items-center justify-center rotate-3 shadow-lg shadow-emerald-900/10">
          <span className="text-white font-black text-xl italic font-serif">
            R
          </span>
        </div>
        <span className="font-black tracking-tighter text-2xl text-[#064E3B] uppercase">
          Room-Gen
        </span>
      </div>

      <nav className="flex-1 flex flex-col gap-2">
        <Link href="/dashboard">
          <button className="flex items-center gap-4 px-5 py-4 bg-emerald-50 text-emerald-700 rounded-2xl font-bold text-sm transition-colors cursor-pointer text-left w-full">
            <PiHouseBold size={22} />
            Home
          </button>
        </Link>
        <Link href="/dashboard/gallery">
          <button className="flex items-center gap-4 px-5 py-4 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50/50 rounded-2xl font-bold text-sm transition-colors cursor-pointer text-left w-full">
            <PiSquaresFourBold size={22} />
            Gallery
          </button>
        </Link>

        <Link href="/dashboard/account">
          <button className="flex items-center gap-4 px-5 py-4 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50/50 rounded-2xl font-bold text-sm transition-colors cursor-pointer text-left w-full">
            <PiUserCircleBold size={22} />
            My Account
          </button>
        </Link>

        <Link href="/help-center">
          <button className="flex items-center gap-4 px-5 py-4 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50/50 rounded-2xl font-bold text-sm transition-colors cursor-pointer text-left w-full">
            <PiQuestionBold size={22} />
            Help Center
          </button>
        </Link>
      </nav>

      <LogoutButton />
    </aside>
  );
}

export default DashboardSidebar;
