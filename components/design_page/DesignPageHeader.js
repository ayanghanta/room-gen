"use client";
function DesignPageHeader({ designRoomDetails }) {
  const { title } = designRoomDetails;
  return (
    <header className="h-16 px-8 flex items-center justify-between border-b border-slate-100 bg-white shrink-0">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-[#064E3B] rounded-lg"></div>
        <h1 className="text-sm font-black text-[#064E3B] tracking-tighter">
          Studio{" "}
          <span className="text-slate-400 font-medium">
            / {title || "New Design"}
          </span>
        </h1>
      </div>
      <div className="flex items-center gap-6">
        <button className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-[#064E3B] cursor-pointer">
          Drafts
        </button>
        <div className="w-8 h-8 bg-slate-100 rounded-full border border-slate-200"></div>
      </div>
    </header>
  );
}

export default DesignPageHeader;
