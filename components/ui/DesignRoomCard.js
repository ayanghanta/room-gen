"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  PiArrowSquareOutBold,
  PiDotsThreeOutlineFill,
  PiImagesBold,
  PiShareBold,
  PiTrashBold,
} from "react-icons/pi";

function DesignRoomCard({ design }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formattedDate, setFormattedDate] = useState("");
  const menuRef = useRef(null);

  useEffect(() => {
    if (design?.createdAt) {
      const date = new Date(design.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
      setFormattedDate(date);
    }
  }, [design?.createdAt]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Get the latest generation as the hero image, and the next 2 as small thumbs
  const generations = design?.generations || [];
  const latestGeneration = generations[generations.length - 1];
  const historicalThumbs = generations.slice(-3, -1).reverse(); // gets up to 2 older variants

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-emerald-100">
      {/* Media Showcase Area */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-50 flex gap-1 p-1">
        {latestGeneration ? (
          <>
            {/* Left/Main Side: Hero Image (Latest Design) */}
            <div className="relative flex-1 h-full overflow-hidden rounded-xl">
              <img
                src={latestGeneration.generatedImage}
                alt={design.title || "Room Design"}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* <div className="absolute top-2 left-2 flex items-center gap-1 rounded-md bg-emerald-950/80 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-lime-400 backdrop-blur-sm">
                <PiSparkleFill size={10} className="animate-pulse" />
                Latest
              </div> */}
            </div>

            {/* Right Side: Micro Thumbnails Column (Only if older variations exist) */}
            {historicalThumbs.length > 0 && (
              <div className="flex w-20 flex-col gap-1 h-full">
                {historicalThumbs.map((gen, idx) => (
                  <div
                    key={idx}
                    className="flex-1 min-h-0 rounded-lg overflow-hidden border border-white/20"
                  >
                    <img
                      src={gen.generatedImage}
                      alt=""
                      className="h-full w-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                    />
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="flex w-full h-full flex-col items-center justify-center gap-2 text-slate-400">
            <PiImagesBold size={32} className="text-slate-300" />
            <span className="text-[10px] font-bold uppercase tracking-wider">
              No Design yet
            </span>
          </div>
        )}

        <div ref={menuRef} className="absolute top-3 right-3 z-20">
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200/50 bg-white/90 text-slate-700 shadow-sm backdrop-blur transition hover:bg-white cursor-pointer"
          >
            <PiDotsThreeOutlineFill size={14} />
          </button>

          {menuOpen && (
            <div className="absolute top-9 right-0 z-30 w-44 overflow-hidden rounded-xl border border-slate-100 bg-white shadow-xl animate-in fade-in slide-in-from-top-1 duration-150">
              <Link
                href={`/design/${design._id}`}
                className="flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-[#064E3B]"
              >
                <PiArrowSquareOutBold size={15} />
                Open Studio
              </Link>

              <button className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-[#064E3B]">
                <PiShareBold size={15} />
                Share Design
              </button>

              <hr className="border-slate-100" />

              <button className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-xs font-semibold text-red-500 transition hover:bg-red-50/50">
                <PiTrashBold size={15} />
                Delete Design
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Info & Metadata Panel */}
      <div className="p-4 flex flex-col flex-1 justify-between bg-white">
        <div>
          <h3 className="truncate text-xs font-black uppercase tracking-wider text-[#064E3B]">
            {design.title || "New Design"}
          </h3>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
              Renderings
            </p>
            <p className="text-xs font-black text-emerald-700 mt-0.5">
              {generations.length} Image
              {generations.length > 1 ? "s" : ""}
            </p>
          </div>

          <div className="text-right">
            <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
              Composed
            </p>
            <p className="text-xs font-bold text-slate-500 mt-0.5">
              {formattedDate || "Draft"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DesignRoomCard;
