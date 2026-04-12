"use client";

import { PiArrowLeftBold } from "react-icons/pi";

function BackButton() {
  return (
    <button
      onClick={() => window.history.back()}
      className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-emerald-100 text-[#064E3B] font-black rounded-2xl hover:bg-emerald-50 transition-all uppercase tracking-widest text-xs flex items-center justify-center gap-2"
    >
      <PiArrowLeftBold size={18} /> Go Back
    </button>
  );
}

export default BackButton;
