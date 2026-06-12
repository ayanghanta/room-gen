export default function Loading() {
  return (
    <div className="min-h-screen bg-[#F9FBFA] flex items-center justify-center overflow-hidden relative">
      {/* Background Blobs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-100 rounded-full blur-3xl opacity-40" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-lime-100 rounded-full blur-3xl opacity-40" />

      <div className="relative flex flex-col items-center">
        {/* Logo */}
        <div className="w-20 h-20 bg-[#064E3B] rounded-3xl flex items-center justify-center shadow-2xl shadow-emerald-900/20 animate-pulse">
          <span className="text-white text-3xl font-black italic">R</span>
        </div>

        {/* Spinner */}
        <div className="relative mt-8">
          <div className="w-16 h-16 rounded-full border-4 border-emerald-100" />
          <div className="absolute inset-0 w-16 h-16 rounded-full border-4 border-transparent border-t-emerald-500 animate-spin" />
        </div>

        {/* Text */}
        <div className="mt-8 text-center">
          <h2 className="text-[#064E3B] font-black text-xl uppercase tracking-wider">
            RoomGen
          </h2>

          <p className="text-slate-400 text-sm mt-2 font-medium">
            Designing beautiful spaces...
          </p>
        </div>

        {/* Animated Dots */}
        <div className="flex gap-2 mt-6">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" />
          <div
            className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"
            style={{ animationDelay: "0.15s" }}
          />
          <div
            className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"
            style={{ animationDelay: "0.3s" }}
          />
        </div>
      </div>
    </div>
  );
}
