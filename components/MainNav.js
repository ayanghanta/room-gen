import Link from "next/link";
import {
  PiLayoutBold,
  PiMagicWandBold,
  PiSelectionAllBold,
} from "react-icons/pi";

function MainNav() {
  return (
    <nav className="px-8 py-6 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-[#064E3B] rounded-2xl flex items-center justify-center rotate-3 shadow-lg shadow-emerald-900/20">
          <span className="text-white font-black text-xl italic">R</span>
        </div>
        <span className="font-black tracking-tighter text-2xl text-[#064E3B] uppercase">
          Room-Gen
        </span>
      </div>

      <div className="hidden md:flex bg-emerald-100/50 backdrop-blur-md px-10 py-3 rounded-full border border-emerald-200/50 gap-10 text-sm font-bold uppercase tracking-widest text-[#064E3B]">
        <Link
          href="#"
          className="hover:text-emerald-500 transition flex items-center gap-2"
        >
          <PiMagicWandBold size={18} /> Design
        </Link>
        <Link
          href="#"
          className="hover:text-emerald-500 transition flex items-center gap-2"
        >
          <PiLayoutBold size={18} /> Styles
        </Link>
        <Link
          href="/dashboard/gallery"
          className="hover:text-emerald-500 transition flex items-center gap-2"
        >
          <PiSelectionAllBold size={18} /> Showcase
        </Link>
      </div>

      <Link href="/signin">
        <button className="bg-[#064E3B] text-white px-8 py-3 rounded-full text-xs font-black uppercase tracking-[0.2em] hover:bg-emerald-800 transition-all shadow-lg shadow-emerald-900/20 cursor-pointer">
          Sign In
        </button>
      </Link>
    </nav>
  );
}

export default MainNav;
