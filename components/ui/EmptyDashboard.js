import { PiSquaresFourBold } from "react-icons/pi";

function EmptyDashboard() {
  return (
    <section className="flex-1 p-12 overflow-y-auto">
      {/* Main Flat Card (Placeholder for your content) */}
      <div className="bg-white border border-emerald-50 rounded-[40px] p-12 min-h-100 flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 bg-emerald-50 rounded-4xl flex items-center justify-center mb-8 border border-emerald-100">
          <PiSquaresFourBold size={40} className="text-emerald-300" />
        </div>

        <h2 className="text-3xl font-black text-[#064E3B] uppercase italic mb-4">
          Your Gallery is <span className="text-emerald-500">Empty.</span>
        </h2>
        <p className="text-slate-400 max-w-sm font-medium leading-relaxed mb-8">
          Start your first AI room transformation to see your designs appear
          here.
        </p>

        <button className="px-10 py-4 border-2 border-emerald-100 text-[#064E3B] font-black rounded-2xl hover:bg-emerald-50 transition-colors uppercase tracking-widest text-[10px] cursor-pointer">
          Explore Style Templates
        </button>
      </div>
    </section>
  );
}

export default EmptyDashboard;
