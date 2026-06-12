import Link from "next/link";
import { PiGraphBold, PiLightbulbBold, PiMagicWandBold } from "react-icons/pi";

function HeroSection() {
  return (
    <header className="px-8 py-12 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-emerald-200 text-[#064E3B] rounded-full text-[10px] font-black uppercase tracking-[0.3em]">
            <span className="w-2 h-2 bg-lime-500 rounded-full animate-pulse"></span>
            Interior AI v3.0
          </div>
          <h1 className="text-6xl md:text-8xl font-black leading-[0.85] text-[#064E3B] uppercase ">
            Your Space <br />
            <span className="not-italic text-emerald-500">Perfected.</span>
          </h1>
          <p className="text-slate-500 max-w-md text-lg leading-relaxed font-medium">
            We don&apos;t just change your room; we evolve it. Upload a photo to
            see your exact layout reimagined with professional lighting and
            designer furniture.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/dashboard">
              <button className="bg-emerald-500 text-white font-black px-10 py-5 rounded-[20px] hover:scale-105 transition-transform uppercase tracking-widest text-sm shadow-xl shadow-emerald-500/30 flex items-center gap-3 cursor-pointer">
                <PiMagicWandBold size={20} /> Start Rendering
              </button>
            </Link>
            <div className="text-left">
              <p className="text-xl font-black text-[#064E3B] flex items-center gap-2">
                <PiGraphBold className="text-lime-600" /> 12.5k+
              </p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Renders Today
              </p>
            </div>
          </div>
        </div>

        <div className="relative h-full grid grid-cols-12 gap-4">
          <div className="col-span-8 bg-emerald-100 rounded-[40px] overflow-hidden shadow-2xl relative group">
            <img
              src="/interiors/hero_img_1.jpg"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              alt="Room Design"
            />
            <div className="absolute top-6 left-6 bg-white/20 backdrop-blur-md p-3 rounded-2xl border border-white/30 text-white">
              <PiLightbulbBold size={24} />
            </div>
          </div>
          <div className="col-span-4 grid grid-rows-2 gap-4">
            <div className="bg-emerald-200 rounded-[30px] overflow-hidden border-4 border-white shadow-lg relative">
              <img
                src="/interiors/hero_img_2.jpg"
                className="w-full h-full object-cover"
                alt="room image"
              />
            </div>
            <div className="bg-emerald-200 rounded-[30px] overflow-hidden border-4 border-white shadow-lg relative">
              <img
                src="/interiors/hero_img_3.jpg"
                className="w-full h-full object-cover"
                alt="room image"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default HeroSection;
