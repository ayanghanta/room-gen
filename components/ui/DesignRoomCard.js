"use client";

import { useEffect, useRef, useState } from "react";
import {
  PiArrowSquareOutBold,
  PiDotsThreeOutlineFill,
  PiImagesBold,
  PiShareBold,
  PiSparkleFill,
  PiSpinnerBold,
  PiTrashBold,
} from "react-icons/pi";
import { DeleteModal, ShareModal } from "./DesignActionModals";
import { deleteDesignRoom } from "@/actions/deleteDesignRoomAction";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useDesignRoom } from "@/lib/context/DesignsRoomContext";

function DesignRoomCard({ design, isLatest }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [formattedDate, setFormattedDate] = useState("");
  const [isEnteringStudio, setIsEnteringStudio] = useState(false);

  const menuRef = useRef(null);
  const router = useRouter();
  const { dispatch } = useDesignRoom();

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

  const handleDeleteConfirm = async () => {
    try {
      const result = await deleteDesignRoom(design._id);

      if (result.success) {
        toast.success(result.message);
      } else {
        toast.error(result.error);
      }
    } catch (error) {
      toast.error("An unexpected error occurred during deletion:");
    }
  };

  async function handleOpenDesignStudio() {
    setIsEnteringStudio(true);
    setMenuOpen(false); // Cleanly drop down option overlays

    try {
      const response = await fetch(`/api/design/${design._id}`);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Failed to load studio session profile data context",
        );
      }

      dispatch({
        type: "designRoom/setupState",
        payload: result.data,
      });

      router.push(`/dashboard/design/${design._id}`);
    } catch (error) {
      toast.error("Failed to safely prepare studio workspace");
      console.log(error);
      setIsEnteringStudio(false);
    }
  }

  const generations = design?.generations || [];
  const latestGeneration = generations[generations.length - 1];
  const historicalThumbs = generations.slice(-3, -1).reverse();

  return (
    <>
      <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-emerald-100">
        {/* Media Showcase Area */}
        <div className="relative aspect-video w-full overflow-hidden bg-slate-50 flex gap-1 p-1">
          {isEnteringStudio && (
            <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/60 text-white backdrop-blur-md animate-in fade-in duration-200">
              <div className="flex flex-col items-center gap-4 text-center">
                <PiSpinnerBold
                  size={40}
                  className="animate-spin text-lime-400"
                />
                <div>
                  <h3 className="text-sm font-black uppercase tracking-widest text-white">
                    Initializing Canvas
                  </h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">
                    Syncing generations images...
                  </p>
                </div>
              </div>
            </div>
          )}
          {latestGeneration ? (
            <>
              <div className="relative flex-1 h-full overflow-hidden rounded-xl">
                <img
                  src={latestGeneration.generatedImage}
                  alt={design.title || "Room Design"}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {isLatest && (
                  <div className="absolute top-2 left-2 flex items-center gap-1 rounded-md bg-emerald-950/80 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-lime-400 backdrop-blur-sm">
                    <PiSparkleFill size={10} className="animate-pulse" />
                    Latest
                  </div>
                )}
              </div>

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

          {/* Action Menu Trigger Node */}
          <div ref={menuRef} className="absolute top-3 right-3 z-20">
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200/50 bg-white/90 text-slate-700 shadow-sm backdrop-blur transition hover:bg-white cursor-pointer"
            >
              <PiDotsThreeOutlineFill size={14} />
            </button>

            {menuOpen && (
              <div className="absolute top-9 right-0 z-30 w-44 overflow-hidden rounded-xl border border-slate-100 bg-white shadow-xl animate-in fade-in slide-in-from-top-1 duration-150">
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    handleOpenDesignStudio();
                  }}
                  className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-[#064E3B] cursor-pointer"
                >
                  <PiArrowSquareOutBold size={15} />
                  Open Studio
                </button>

                <button
                  onClick={() => {
                    setShareOpen(true);
                    setMenuOpen(false); // hides 3-dot dropdown menu
                  }}
                  className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-[#064E3B]"
                >
                  <PiShareBold size={15} />
                  Share Design
                </button>

                <hr className="border-slate-100" />

                <button
                  onClick={() => {
                    setDeleteOpen(true);
                    setMenuOpen(false); // hides 3-dot dropdown menu
                  }}
                  className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-xs font-semibold text-red-500 transition hover:bg-red-50/50"
                >
                  <PiTrashBold size={15} />
                  Delete Design
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="p-4 flex flex-col flex-1 justify-between bg-white">
          <div>
            <h3 className="truncate text-xs font-black tracking-wider text-[#064E3B]">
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

      <ShareModal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        designId={design._id}
        designTitle={design.title || "New Design"}
      />

      <DeleteModal
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDeleteConfirm}
        designTitle={design.title || "New Design"}
      />
    </>
  );
}

export default DesignRoomCard;
