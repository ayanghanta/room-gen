"use client";

import { useState, useRef, useEffect } from "react";
import { PiCheckBold, PiPencilSimpleBold, PiSpinnerBold } from "react-icons/pi";
import { updateDesignRoomTitle } from "@/actions/designActions";

function DesignPageHeader({ designRoomDetails }) {
  const { _id, title } = designRoomDetails;

  const [isEditing, setIsEditing] = useState(false);
  const [currentTitle, setCurrentTitle] = useState(title || "New Design");
  const [isSaving, setIsSaving] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (title) setCurrentTitle(title);
  }, [title]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleSave = async () => {
    if (currentTitle.trim() === title || !currentTitle.trim()) {
      setCurrentTitle(title || "New Design");
      setIsEditing(false);
      return;
    }

    setIsSaving(true);
    setIsEditing(false);

    try {
      const result = await updateDesignRoomTitle(_id, currentTitle);
      if (result.success) {
        setCurrentTitle(result.updatedTitle);
      } else {
        alert(result.error);
        setCurrentTitle(title || "New Design"); // Revert changes on error
      }
    } catch (err) {
      console.error("Failed to update design title:", err);
      setCurrentTitle(title || "New Design");
    } finally {
      setIsSaving(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") {
      setCurrentTitle(title || "New Design");
      setIsEditing(false);
    }
  };

  return (
    <header className="h-16 px-8 flex items-center justify-between border-b border-slate-100 bg-white shrink-0 select-none">
      {/* Brand & Dynamic Editable Title Breadcrumb Node */}
      <div className="flex items-center gap-2 max-w-[60%]">
        <div className="w-6 h-6 bg-[#064E3B] rounded-lg shrink-0 flex items-center justify-center text-white text-[10px] font-black">
          RG
        </div>

        <div className="flex items-center gap-2 truncate">
          <h1 className="text-sm font-black text-[#064E3B] tracking-tighter flex items-center gap-1.5 shrink-0">
            Studio{" "}
            <span className="text-slate-300 font-medium font-sans">/</span>
          </h1>

          {isEditing ? (
            <div className="flex items-center gap-1.5 bg-slate-50 border border-emerald-100 px-2 py-1 rounded-xl">
              <input
                ref={inputRef}
                type="text"
                value={currentTitle}
                onChange={(e) => setCurrentTitle(e.target.value)}
                onBlur={handleSave}
                onKeyDown={handleKeyDown}
                className="text-sm font-bold text-slate-700 bg-transparent outline-none max-w-50"
                maxLength={40}
                disabled={isSaving}
              />
              <button
                onClick={handleSave}
                className="text-emerald-600 hover:text-emerald-700 cursor-pointer"
              >
                <PiCheckBold size={14} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 group max-w-full truncate">
              <span className="text-sm font-bold text-slate-500 truncate">
                {currentTitle}
              </span>

              {isSaving ? (
                <PiSpinnerBold
                  size={13}
                  className="animate-spin text-emerald-600 shrink-0"
                />
              ) : (
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-1 rounded-md text-slate-400 opacity-0 group-hover:opacity-100 hover:bg-slate-50 hover:text-[#064E3B] transition-all cursor-pointer shrink-0"
                  title="Rename Workspace"
                >
                  <PiPencilSimpleBold size={13} />
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Auxiliary Workspace Menu Controls */}
      <div className="flex items-center gap-6">
        <button className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-[#064E3B] cursor-pointer transition-colors">
          Drafts
        </button>
        <div className="w-8 h-8 bg-slate-100 rounded-full border border-slate-200 shadow-sm shrink-0"></div>
      </div>
    </header>
  );
}

export default DesignPageHeader;
