import DesignRoomModel from "@/db/models/designRoomModel";
import connectDB from "@/lib/connectDB";
import { notFound } from "next/navigation";
import {
  PiSparkleFill,
  PiPaintBrushBroadBold,
  PiPaletteBold,
  PiCubeBold,
  PiCalendarBold,
} from "react-icons/pi";
import Link from "next/link";

export async function generateMetadata({ params }) {
  const { designId } = await params;
  await connectDB();
  const design = await DesignRoomModel.findById(designId).lean();

  return {
    title: design?.public
      ? `${design.title} | Studio Exhibition`
      : "Room-Gen Showcase",
    description:
      "Explore the complete high-resolution AI evolutionary interior design stack on Room-Gen.",
  };
}

async function PublicWallPage({ params }) {
  const { designId } = await params;
  await connectDB();

  const designDoc = await DesignRoomModel.findOne({
    _id: designId,
    public: true,
  }).lean();

  if (!designDoc) {
    notFound();
  }

  const design = JSON.parse(JSON.stringify(designDoc));
  const generations = [...(design.generations || [])].reverse();

  const formattedMasterDate = new Date(design.createdAt).toLocaleDateString(
    "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric",
    },
  );

  return (
    <div className="min-h-screen w-full bg-[#FAFAFB] text-[#2D3436] antialiased flex flex-col font-sans selection:bg-emerald-800 selection:text-white">
      {/* Dynamic Floating Global Header Bar */}
      <header className="h-20 px-6 sm:px-12 border-b border-slate-100 bg-white/70 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 cursor-pointer group">
          <div className="w-9 h-9 bg-[#064E3B] rounded-xl flex items-center justify-center rotate-3 shadow-md transition-transform group-hover:rotate-6">
            <span className="text-white font-black text-base italic font-serif">
              R
            </span>
          </div>
          <div>
            <span className="font-black tracking-tighter text-lg text-[#064E3B] uppercase block">
              Room-Gen
            </span>
            <span className="text-[9px] font-bold text-emerald-600 tracking-widest block uppercase leading-none mt-0.5">
              Studio Exhibition
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-2 text-slate-400 text-xs font-bold">
            <PiCalendarBold size={14} />
            <span>Published {formattedMasterDate}</span>
          </div>

          <Link
            href="/"
            className="rounded-full bg-[#064E3B] px-5 py-2 text-[10px] font-black uppercase tracking-widest text-lime-400 transition shadow-sm hover:scale-[1.02] hover:bg-[#043427]"
          >
            Create Your Space
          </Link>
        </div>
      </header>

      {/* Main Exhibition Layout */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-8 py-12 space-y-24">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h1 className="text-3xl sm:text-4xl font-black text-[#064E3B] tracking-tighter leading-tight">
            {design.title || "Untitled Exhibition"}
          </h1>
          <p className="text-xs font-medium text-slate-400 leading-relaxed max-w-md mx-auto">
            Public designs
          </p>
        </div>

        {/* Cinematic Vertical Stack Area */}
        <div className="space-y-20">
          {generations.map((gen, idx) => {
            const currentIterationNumber = generations.length - idx;
            const formattedGenDate = new Date(
              gen.createdAt || design.createdAt,
            ).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            });

            return (
              <article
                key={gen._id || idx}
                className="group bg-white rounded-[32px] border border-slate-100 p-4 sm:p-6 shadow-xs transition-all duration-300 hover:shadow-xl hover:border-emerald-100/60 flex flex-col gap-6"
              >
                {/* Image Rendering Section */}
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-slate-900 border border-slate-50">
                  <img
                    src={gen.generatedImage}
                    alt={`Render iteration phase v${currentIterationNumber}`}
                    className="w-full h-full object-cover select-none transition-transform duration-700 group-hover:scale-[1.015]"
                  />

                  {/* Floating Top-Left Adaptive Version Pin */}
                  <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-xl bg-slate-950/80 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-lime-400 backdrop-blur-sm shadow-md">
                    <PiSparkleFill
                      size={11}
                      className={
                        idx === 0
                          ? "animate-spin text-lime-400"
                          : "text-emerald-400"
                      }
                    />
                    <span>Variant v{currentIterationNumber}.0</span>
                  </div>

                  {/* Floating Bottom-Right Timestamp Metadata badge */}
                  <div className="absolute bottom-4 right-4 rounded-lg bg-white/90 px-2.5 py-1 text-[9px] font-bold text-slate-600 backdrop-blur-sm shadow-xs font-mono">
                    {formattedGenDate}
                  </div>
                </div>

                {/* Presets Horizontal Row Container: Completely side-by-side on sm viewports */}
                <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-6">
                  <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block mb-4">
                    Target Presets
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {/* Style Profile */}
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                        <PiPaintBrushBroadBold size={16} />
                      </div>
                      <div className="truncate">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tight block">
                          Style Profile
                        </span>
                        <span className="text-sm font-black text-[#064E3B] uppercase truncate block mt-0.5">
                          {gen.style || "Modern"}
                        </span>
                      </div>
                    </div>

                    {/* Room Variant */}
                    <div className="flex items-center gap-3 sm:border-l sm:border-slate-200/60 sm:pl-6">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                        <PiCubeBold size={16} />
                      </div>
                      <div className="truncate">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tight block">
                          Room Variant
                        </span>
                        <span className="text-sm font-black text-[#064E3B] uppercase truncate block mt-0.5">
                          {design.roomType || "Living Workspace"}
                        </span>
                      </div>
                    </div>

                    {/* Color Scheme */}
                    <div className="flex items-center gap-3 sm:border-l sm:border-slate-200/60 sm:pl-6">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                        <PiPaletteBold size={16} />
                      </div>
                      <div className="truncate">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tight block">
                          Color Scheme
                        </span>
                        <span className="text-sm font-black text-[#064E3B] uppercase truncate block mt-0.5">
                          {design.colorTone || "Earth Tones & Walnut"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Global Action Conversion Card Banner */}
        <div className="bg-linear-to-br from-[#064E3B] to-[#043427] rounded-[36px] p-8 sm:p-12 text-white shadow-xl text-center space-y-6 max-w-3xl mx-auto">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-lime-400">
              Transform Your Own Spaces with AI
            </h3>
            <p className="text-xs text-emerald-100/80 font-medium leading-relaxed max-w-md mx-auto">
              Upload raw snapshots of any room, assign style parameters, and
              generate high-resolution, photorealistic design concept variations
              instantly.
            </p>
          </div>
          <Link
            href="/"
            className="inline-block bg-white text-[#064E3B] px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs transition-transform shadow-md hover:scale-[1.02] hover:bg-lime-400 hover:text-[#064E3B]"
          >
            Get Started Free
          </Link>
        </div>
      </main>

      <footer className="py-12 border-t border-slate-100 bg-white text-[9px] font-bold text-slate-300 uppercase tracking-[0.4em] text-center shrink-0">
        Powered by Room-Gen AI Core • Matrix Network Blueprint Exhibition Wall
      </footer>
    </div>
  );
}

export default PublicWallPage;
