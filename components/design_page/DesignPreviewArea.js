"use client";

import { useDesignRoom } from "@/lib/context/DesignsRoomContext";
import { useEffect, useState } from "react";
import {
  PiArrowsClockwiseBold,
  PiCaretLeftBold,
  PiCaretRightBold,
  PiDownloadSimpleBold,
  PiImagesBold,
} from "react-icons/pi";

function DesignPreviewArea() {
  const { state } = useDesignRoom();

  const genImages = state.generations || [];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (genImages.length > 0) {
      setCurrentIndex(genImages.length - 1);
    }
  }, [genImages]);

  const currentImageSet = genImages[currentIndex];

  const image = currentImageSet?.generatedImage || currentImageSet?.image;

  return (
    <section className="flex-1 p-8 flex flex-col gap-6 overflow-y-auto bg-[#FBFBFC]">
      <div className="w-full max-w-4xl mx-auto aspect-video bg-white border border-slate-200 rounded-3xl flex items-center justify-center relative overflow-hidden shadow-sm">
        {currentImageSet?.generatedImage ? (
          <img
            src={image}
            alt="Generated room design"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-center space-y-3">
            <PiImagesBold size={40} className="text-slate-100 mx-auto" />
            <p className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.2em]">
              Canvas Ready
            </p>
          </div>
        )}

        <div className="absolute top-6 right-6 flex gap-2">
          <button className="p-3 bg-white/80 backdrop-blur-md border border-slate-200 text-[#064E3B] rounded-xl cursor-pointer hover:bg-white transition-all">
            <PiDownloadSimpleBold size={18} />
          </button>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white border border-slate-200 px-4 py-2 rounded-2xl flex items-center gap-4 text-xs font-bold text-[#064E3B] shadow-sm">
          <PiCaretLeftBold
            onClick={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))}
            className="cursor-pointer hover:text-emerald-500"
          />

          <span className="font-mono tracking-tighter italic">
            {genImages.length === 0
              ? "0 / 0"
              : `${currentIndex + 1} / ${genImages.length}`}
          </span>

          <PiCaretRightBold
            onClick={() =>
              setCurrentIndex((prev) =>
                Math.min(prev + 1, genImages.length - 1),
              )
            }
            className="cursor-pointer hover:text-emerald-500"
          />
        </div>
      </div>

      {genImages.length > 0 && (
        <div className="w-full max-w-4xl mx-auto">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {genImages.map((img, index) => (
              <button
                key={img.setId}
                onClick={() => setCurrentIndex(index)}
                className={`shrink-0 w-32 h-24 rounded-2xl overflow-hidden border-2 transition-all ${
                  currentIndex === index
                    ? "border-emerald-500"
                    : "border-slate-200"
                }`}
              >
                <img
                  src={img.generatedImage}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="w-full max-w-4xl mx-auto flex gap-3">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Ask AI to refine lighting, furniture, or textures..."
            className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 text-sm outline-none focus:border-emerald-500 transition-all placeholder:text-slate-300"
          />
        </div>

        <button className="px-8 py-4 bg-emerald-50 text-emerald-700 rounded-2xl font-black uppercase tracking-widest text-[10px] cursor-pointer hover:bg-emerald-100 transition-colors flex items-center gap-2 border border-emerald-100">
          <PiArrowsClockwiseBold size={14} />
          Refine
        </button>
      </div>
    </section>
  );
}

export default DesignPreviewArea;
