"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  PiHouseBold,
  PiQuestionBold,
  PiSquaresFourBold,
  PiUserCircleBold,
} from "react-icons/pi";
import LogoutButton from "./buttons/LogoutButton";

function DashboardSidebar() {
  const pathname = usePathname();

  const getLinkStyles = (href) => {
    const isActive = pathname === href;

    return `flex items-center gap-4 px-5 py-4 rounded-2xl font-bold text-sm transition-all duration-200 cursor-pointer w-full text-left ${
      isActive
        ? "bg-emerald-50 text-[#064E3B] shadow-sm"
        : "text-slate-400 hover:text-emerald-600 hover:bg-emerald-50/40"
    }`;
  };

  return (
    <aside className="w-64 bg-white border-r border-emerald-50 flex flex-col py-8 px-4 shrink-0 select-none">
      <Link
        href="/dashboard"
        className="flex items-center gap-3 mb-12 px-2 group cursor-pointer outline-none"
      >
        <div className="w-10 h-10 bg-[#064E3B] rounded-2xl flex items-center justify-center rotate-3 shadow-md shadow-emerald-900/10 transition-transform group-hover:rotate-6 duration-200">
          <span className="text-white font-black text-xl italic font-serif">
            R
          </span>
        </div>
        <span className="font-black tracking-tighter text-2xl text-[#064E3B] uppercase group-hover:text-[#0b634c] transition-colors">
          Room-Gen
        </span>
      </Link>

      <nav className="flex-1 flex flex-col gap-1.5">
        <Link href="/dashboard" className={getLinkStyles("/dashboard")}>
          <PiHouseBold size={20} className="shrink-0" />
          <span>Home</span>
        </Link>

        <Link
          href="/dashboard/gallery"
          className={getLinkStyles("/dashboard/gallery")}
        >
          <PiSquaresFourBold size={20} className="shrink-0" />
          <span>Design Gallery</span>
        </Link>

        <Link
          href="/dashboard/account"
          className={getLinkStyles("/dashboard/account")}
        >
          <PiUserCircleBold size={20} className="shrink-0" />
          <span>My Profile</span>
        </Link>

        <Link href="/help-center" className={getLinkStyles("/help-center")}>
          <PiQuestionBold size={20} className="shrink-0" />
          <span>Help Center</span>
        </Link>
      </nav>

      <div className="pt-4 border-t border-slate-50">
        <LogoutButton />
      </div>
    </aside>
  );
}

export default DashboardSidebar;
