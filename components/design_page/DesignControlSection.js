"use client";
import { PiSparkleBold, PiUploadSimpleBold } from "react-icons/pi";

function DesignControlSection() {
  return (
    <section className="w-80 bg-white border-l border-slate-100 flex flex-col relative">
      <div className="flex-1 overflow-y-auto p-8 space-y-10 pb-32">
        <div className="space-y-4">
          <p className="font-medium text-sm text-slate-600 mb-2">
            Your Base Image
          </p>
          <div className="w-full h-32 border border-dashed border-slate-200 rounded-2xl bg-slate-50 flex flex-col items-center justify-center text-center p-4 cursor-pointer hover:border-emerald-300 transition-colors group">
            <PiUploadSimpleBold
              size={24}
              className="text-slate-300 group-hover:text-emerald-500"
            />
            <p className="text-[10px] font-bold text-slate-400 uppercase mt-2">
              Upload Photo
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <p className="font-medium text-sm text-slate-600 mb-2">Room Type</p>

          <select className="w-full bg-slate-50 border border-slate-100 px-4 py-3 rounded-xl text-xs font-bold text-[#064E3B] outline-none cursor-pointer">
            <option>Living Room</option>
            <option>Bedroom</option>
            <option>Kitchen</option>
          </select>
        </div>

        <div className="space-y-4">
          <p className="font-medium text-sm text-slate-600 mb-2">Aesthetic</p>
          <div className="grid grid-cols-2 gap-2">
            {["Modern", "Minimal", "Vintage", "Industrial"].map((style, i) => (
              <button
                key={i}
                className={`py-3 rounded-xl border text-[9px] font-black uppercase tracking-widest cursor-pointer transition-all ${i === 0 ? "bg-emerald-500 text-white border-emerald-500" : "bg-white text-slate-400 border-slate-100 hover:border-emerald-200"}`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <p className="font-medium text-sm text-slate-600 mb-2">
            Room colour Tone
          </p>
          <div className="flex gap-2">
            {["#F8FAFC", "#F1F5F9", "#E2E8F0", "#064E3B"].map((c, i) => (
              <div
                key={i}
                className="w-6 h-6 rounded-full border border-slate-200 cursor-pointer"
                style={{ backgroundColor: c }}
              ></div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full p-6 bg-white border-t border-slate-50">
        <button className="w-full bg-[#064E3B] text-white py-4 rounded-xl font-black tracking-wider shadow-lg shadow-emerald-900/10 flex items-center justify-center gap-2 cursor-pointer hover:bg-emerald-800 transition-all active:scale-95">
          <PiSparkleBold size={16} className="text-lime-400" />
          Generate Design
        </button>
      </div>
    </section>
  );
}

export default DesignControlSection;
