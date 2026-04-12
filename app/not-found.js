import BackButton from "@/components/buttons/BackButton";

function NotFound() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-[#064E3B]">
      <div className="absolute inset-0 bg-linear-to-b from-emerald-50/30 to-white pointer-events-none"></div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <h1 className="text-[140px] md:text-[200px] font-black leading-none tracking-tighter opacity-10 select-none italic">
          404
        </h1>

        <div className="-mt-10 md:-mt-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight italic">
            Page Not Found.
          </h2>
          <p className="text-slate-400 font-medium max-w-xs mx-auto leading-relaxed uppercase text-[10px] tracking-[0.3em]">
            This page does not exist or has been moved.
          </p>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center gap-6">
          <BackButton />

          <div className="h-px w-8 bg-emerald-100 hidden sm:block"></div>
        </div>
      </div>

      <div className="absolute bottom-12">
        <p className="text-[8px] font-bold uppercase tracking-[1em] text-slate-300 opacity-50">
          Room-Gen Architecture
        </p>
      </div>
    </div>
  );
}

export default NotFound;
