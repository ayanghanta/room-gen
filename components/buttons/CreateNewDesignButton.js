"use client";

import Link from "next/link";
import { PiPlusBold } from "react-icons/pi";

function CreateNewDesignButton() {
  //FIXME: remove the static link make it dinamic
  return (
    <Link href="/dashboard/design/1234">
      <button className="bg-emerald-500 text-white font-black px-8 py-3 rounded-2xl hover:bg-emerald-600 transition-all uppercase tracking-widest text-[10px] flex items-center gap-2 shadow-xl shadow-emerald-500/20 cursor-pointer">
        <PiPlusBold size={16} /> New Design
      </button>
    </Link>
  );
}

export default CreateNewDesignButton;
