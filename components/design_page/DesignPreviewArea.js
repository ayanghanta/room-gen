"use client";

import { useDesignRoom } from "@/lib/context/DesignsRoomContext";
import { useEffect, useState } from "react";
import {
  PiArrowsClockwiseBold,
  PiCaretLeftBold,
  PiCaretRightBold,
  PiDownloadSimpleBold,
  PiImagesBold,
  PiSpinnerBold,
} from "react-icons/pi";

function DesignPreviewArea() {
  const { state } = useDesignRoom();
  const genImages = state.generations || [];

  const [currentIndex, setCurrentIndex] = useState(
    !genImages.length ? 0 : genImages.length - 1,
  );
  const [isDownloading, setIsDownloading] = useState(false);

  // Automatically jump to the latest image when the total count increases
  useEffect(() => {
    if (genImages.length > 0) {
      setCurrentIndex(genImages.length - 1);
    }
  }, [genImages.length]);

  const currentImageSet = genImages[currentIndex];
  const currectGeneratedImage = currentImageSet?.generatedImage;

  const handleDownload = () => {
    if (!currectGeneratedImage) return;

    const targetName = `room-gen-${currentImageSet?._id || Date.now()}.jpg`;

    const proxyUrl = `/api/download?url=${encodeURIComponent(currectGeneratedImage)}&name=${encodeURIComponent(targetName)}`;

    window.location.href = proxyUrl;
  };

  return (
    <section className="flex-1 p-8 flex flex-col gap-6 overflow-y-auto bg-[#FBFBFC] select-none">
      <div className="w-full max-w-4xl mx-auto aspect-video bg-white border border-slate-200 rounded-3xl flex items-center justify-center relative overflow-hidden shadow-sm">
        {currectGeneratedImage ? (
          <img
            src={currectGeneratedImage}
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

        {/* Download Action Trigger Button overlay node */}
        {currectGeneratedImage && (
          <div className="absolute top-6 right-6 flex gap-2 z-20">
            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className="p-3 bg-white/80 backdrop-blur-md border border-slate-200 text-[#064E3B] rounded-xl cursor-pointer hover:bg-white transition-all disabled:opacity-50 flex items-center justify-center"
              title="Download High-Res Render"
            >
              {isDownloading ? (
                <PiSpinnerBold
                  size={18}
                  className="animate-spin text-emerald-600"
                />
              ) : (
                <PiDownloadSimpleBold size={18} />
              )}
            </button>
          </div>
        )}

        {/* Pagination Controls Footer Overlay bar element */}
        {genImages.length > 0 && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white border border-slate-200 px-4 py-2 rounded-2xl flex items-center gap-4 text-xs font-bold text-[#064E3B] shadow-sm z-20">
            <PiCaretLeftBold
              onClick={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))}
              className={`cursor-pointer hover:text-emerald-500 ${currentIndex === 0 ? "opacity-30 pointer-events-none" : ""}`}
            />

            <span className="font-mono tracking-tighter italic">
              {`${currentIndex + 1} / ${genImages.length}`}
            </span>

            <PiCaretRightBold
              onClick={() =>
                setCurrentIndex((prev) =>
                  Math.min(prev + 1, genImages.length - 1),
                )
              }
              className={`cursor-pointer hover:text-emerald-500 ${currentIndex === genImages.length - 1 ? "opacity-30 pointer-events-none" : ""}`}
            />
          </div>
        )}
      </div>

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
