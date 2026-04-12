import { PiSelectionAllBold } from "react-icons/pi";

function ShowcaseSection() {
  return (
    <section className="py-24 px-8 max-w-7xl mx-auto">
      <div className="bg-[#064E3B] rounded-[50px] p-12 flex flex-col lg:flex-row items-center gap-16 overflow-hidden relative">
        <div className="lg:w-1/2 space-y-6 z-10">
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic">
            Before & <br />{" "}
            <span className="text-emerald-400 underline decoration-lime-400 underline-offset-8">
              After AI
            </span>
          </h2>
          <p className="text-emerald-100/70 text-lg">
            Swipe through thousands of community-generated rooms. See how we
            turn dark, cluttered spaces into architectural masterpieces.
          </p>
          <button className="bg-emerald-400 text-[#064E3B] font-black px-8 py-4 rounded-full uppercase text-xs tracking-[0.2em] hover:bg-white transition-colors flex items-center gap-3">
            <PiSelectionAllBold size={18} /> Explore Gallery
          </button>
        </div>
        <div className="lg:w-1/2 relative flex gap-4">
          <div className="w-full h-80 bg-white/10 rounded-[40px] backdrop-blur-md border border-white/20 flex flex-col items-center justify-center text-white/40 font-black italic text-4xl">
            <span className="text-xs uppercase tracking-widest mb-4">
              Original
            </span>
            PHOTO 1
          </div>
          <div className="w-full h-80 bg-white/10 rounded-[40px] backdrop-blur-md border border-white/20 flex flex-col items-center justify-center text-emerald-400 font-black italic text-4xl transform translate-y-8">
            <span className="text-xs text-white/40 uppercase tracking-widest mb-4">
              AI Render
            </span>
            PHOTO 2
          </div>
        </div>
      </div>
    </section>
  );
}

export default ShowcaseSection;
