"use client";

import { useEffect } from "react";
import { PiArrowClockwiseBold, PiWarningCircleBold } from "react-icons/pi";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-[#064E3B] antialiased">
      <div className="absolute inset-0 bg-linear-to-t from-orange-50/20 via-white to-white pointer-events-none"></div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="mb-6 text-orange-600">
          <PiWarningCircleBold size={40} />
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-black uppercase tracking-tighter italic">
            Unexpected <span className="text-orange-600">Occurrence.</span>
          </h1>
          <p className="text-slate-400 font-bold text-[9px] uppercase tracking-[0.4em]">
            An error occurred while building this view.
          </p>
        </div>

        <p className="mt-8 text-[8px] font-mono text-slate-300 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-full">
          {error?.message || "unknown_system_state"}
        </p>

        <button
          onClick={() => reset()}
          className="mt-12 flex items-center gap-3 bg-orange-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] shadow-xl shadow-orange-600/20 hover:bg-orange-700 transition-all active:scale-95 cursor-pointer"
        >
          <PiArrowClockwiseBold size={16} />
          Try Again
        </button>
      </div>

      <div className="absolute bottom-12">
        <p className="text-[7px] font-bold uppercase tracking-[1em] text-slate-200">
          Room-Gen Recovery System
        </p>
      </div>
    </div>
  );
}
