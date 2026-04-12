import Link from "next/link";
import { PiArrowLeftBold } from "react-icons/pi";

function BackToHomeButton() {
  return (
    <Link href="/">
      <button className="mb-8 flex items-center gap-2 text-[#064E3B] font-bold text-xs uppercase tracking-widest hover:text-emerald-600 transition-colors cursor-pointer bg-emerald-200 px-3 py-1.5 rounded-3xl hover:bg-emerald-100">
        <PiArrowLeftBold size={16} /> Back to Home
      </button>
    </Link>
  );
}

export default BackToHomeButton;
