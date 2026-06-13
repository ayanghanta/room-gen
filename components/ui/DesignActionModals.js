"use client";

import { useEffect, useState } from "react";
import {
  PiCheckCircleFill,
  PiCopyBold,
  PiSpinnerBold,
  PiXBold,
} from "react-icons/pi";
import Modal from "./Modal";
import { makeDesignPublic } from "@/actions/designActions";
import toast from "react-hot-toast";

export function Toast({ message, visible }) {
  if (!visible) return null;
  return (
    <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-xl animate-in slide-in-from-bottom-4 fade-in duration-200">
      <PiCheckCircleFill size={14} className="text-emerald-400" />
      {message}
    </div>
  );
}

export function ShareModal({ isOpen, onClose, designId, designTitle }) {
  const [copied, setCopied] = useState(false);
  const [isActivating, setIsActivating] = useState(false);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/wall/${designId}`
      : "";

  useEffect(() => {
    if (isOpen && designId) {
      const activatePublicWall = async () => {
        setIsActivating(true);
        try {
          const result = await makeDesignPublic(designId);
          if (!result.success) {
            toast.error(
              "Failed to set project status to public:",
              result.error,
            );
          }
        } catch (err) {
          toast.error("Network error enabling public visibility:");
        } finally {
          setIsActivating(false);
        }
      };

      activatePublicWall();
    }
  }, [isOpen, designId]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy link: ", err);
    }
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose}>
        <div className="flex items-center justify-between border-b border-slate-50 pb-4">
          <div className="flex items-center gap-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-[#064E3B]">
              Share Matrix Blueprint
            </h3>
            {isActivating && (
              <PiSpinnerBold
                size={12}
                className="animate-spin text-emerald-600"
              />
            )}
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition cursor-pointer"
          >
            <PiXBold size={16} />
          </button>
        </div>

        <div className="mt-4">
          <p className="text-xs font-medium text-slate-500 mb-1.5">
            {isActivating
              ? "Publishing blueprint to network wall..."
              : `Public showcase link for "${designTitle}"`}
          </p>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2 pl-3">
            <input
              type="text"
              readOnly
              value={shareUrl}
              className="w-full bg-transparent text-xs text-slate-600 outline-none select-all font-mono truncate"
            />
            <button
              onClick={handleCopy}
              disabled={isActivating}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-700 shadow-sm transition hover:bg-emerald-50 hover:text-[#064E3B] disabled:opacity-40 cursor-pointer"
              title="Copy public URL"
            >
              <PiCopyBold size={16} />
            </button>
          </div>
        </div>
      </Modal>

      <Toast message="Public Link Copied!" visible={copied} />
    </>
  );
}

export function DeleteModal({ isOpen, onClose, onConfirm, designTitle }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="text-center py-2">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500 mb-4">
          <PiXBold size={20} />
        </div>
        <h3 className="text-sm font-black uppercase tracking-wider text-slate-900">
          Purge Design Room?
        </h3>
        <p className="mt-2 text-xs text-slate-500 leading-relaxed px-2">
          Are you sure you want to delete{" "}
          <span className="font-bold text-slate-700">
            &quot;{designTitle}&quot;
          </span>
          ? This will permanently wipe all generated iterations.
        </p>
      </div>

      <div className="mt-6 flex gap-3">
        <button
          onClick={onClose}
          className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-500 transition hover:bg-slate-50"
        >
          Cancel
        </button>
        <button
          onClick={() => {
            onConfirm();
            onClose();
          }}
          className="flex-1 rounded-xl bg-red-500 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-red-600"
        >
          Confirm Delete
        </button>
      </div>
    </Modal>
  );
}
