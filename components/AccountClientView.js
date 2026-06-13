"use client";

import { useState, useRef, useEffect } from "react";
import DeleteAccountButton from "@/components/buttons/DeleteAccountButton";
import LogoutButton from "@/components/buttons/LogoutButton";
import {
  PiCameraBold,
  PiEnvelopeSimpleBold,
  PiUserCircleBold,
  PiPencilSimpleBold,
  PiCheckBold,
  PiSpinnerBold,
} from "react-icons/pi";
import { updateProfileName } from "@/actions/userActions";

export default function AccountClientView({ user }) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name || "");
  const [isSaving, setIsSaving] = useState(false);
  const [formattedDate, setFormattedDate] = useState("");
  const inputRef = useRef(null);

  // Fix Hydration mismatch error by resolving timestamps solely in client scope
  useEffect(() => {
    if (user.createdAt) {
      const date = new Date(user.createdAt).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
        day: "2-digit",
      });
      setFormattedDate(date);
    }
  }, [user.createdAt]);

  // Handle focusing the form text field input layer
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleSave = async () => {
    if (name.trim() === user.name || !name.trim()) {
      setName(user.name || "");
      setIsEditing(false);
      return;
    }

    setIsSaving(true);
    setIsEditing(false);

    try {
      const result = await updateProfileName(name);
      if (result.success) {
        setName(result.updatedName);
      } else {
        alert(result.error);
        setName(user.name || "");
      }
    } catch (err) {
      console.error("Failed to update profile name configuration:", err);
      setName(user.name || "");
    } finally {
      setIsSaving(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") {
      setName(user.name || "");
      setIsEditing(false);
    }
  };

  return (
    <main className="flex-1 h-full overflow-y-auto bg-[#F9FBFA] p-12 select-none">
      <header className="mb-12">
        <h1 className="text-4xl font-black text-[#064E3B] uppercase tracking-tighter leading-none">
          My{" "}
          <span className="text-emerald-500 not-italic underline decoration-lime-400 decoration-4 underline-offset-8">
            Account
          </span>
        </h1>
      </header>

      <div className="max-w-3xl space-y-8">
        <section className="bg-white border border-emerald-50 rounded-[40px] p-10 shadow-sm">
          <div className="flex items-center gap-8 mb-10">
            {/* Avatar Cluster */}
            <div className="relative group cursor-pointer shrink-0">
              <div className="w-24 h-24 bg-emerald-50 rounded-4xl flex items-center justify-center border border-emerald-100 overflow-hidden shadow-inner">
                <PiUserCircleBold size={60} className="text-emerald-200" />
              </div>
              <div className="absolute inset-0 bg-[#064E3B]/60 rounded-4xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                <PiCameraBold size={24} />
              </div>
            </div>

            {/* Editable Name Node */}
            <div className="flex-1 min-w-0">
              {isEditing ? (
                <div className="flex items-center gap-2 bg-slate-50 border border-emerald-100 px-3 py-1.5 rounded-2xl max-w-md">
                  <input
                    ref={inputRef}
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onBlur={handleSave}
                    onKeyDown={handleKeyDown}
                    disabled={isSaving}
                    maxLength={35}
                    className="text-2xl font-black text-[#064E3B] bg-transparent outline-none w-full uppercase italic"
                  />
                  <button
                    onClick={handleSave}
                    className="text-emerald-600 hover:text-emerald-700 cursor-pointer p-1"
                  >
                    <PiCheckBold size={16} />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3 group max-w-full">
                  <h2 className="text-2xl font-black text-[#064E3B] uppercase italic truncate">
                    {name || "Anonymous User"}
                  </h2>

                  {isSaving ? (
                    <PiSpinnerBold
                      size={16}
                      className="animate-spin text-emerald-600 shrink-0"
                    />
                  ) : (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="p-1.5 rounded-xl border border-transparent text-slate-300 opacity-0 group-hover:opacity-100 hover:bg-slate-50 hover:text-[#064E3B] hover:border-slate-100 transition-all cursor-pointer shrink-0"
                    >
                      <PiPencilSimpleBold size={14} />
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Form Credentials Blocks */}
          <div className="grid gap-6">
            <div className="space-y-2">
              <label className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">
                Registered Email
              </label>
              <div className="flex items-center gap-4 px-6 py-4 bg-emerald-50/30 border border-emerald-100 rounded-2xl">
                <PiEnvelopeSimpleBold size={20} className="text-emerald-600" />
                <span className="text-sm font-bold text-[#064E3B] font-mono select-all">
                  {user.email}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">
                Member Since
              </label>
              <p className="px-6 text-sm font-bold text-slate-500">
                {formattedDate || "---"}
              </p>
            </div>
          </div>
        </section>

        {/* System Management Actions Card */}
        <section className="bg-white border border-emerald-50 rounded-[40px] p-10 shadow-sm">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-8 ml-2">
            Account Management
          </h3>

          <div className="flex flex-col justify-center sm:flex-row gap-4">
            <LogoutButton />
            <DeleteAccountButton />
          </div>

          <p className="mt-8 text-center text-[9px] font-medium text-slate-300 leading-relaxed uppercase tracking-widest">
            Deleting your account will permanently erase
            <br />
            all your generated renders and style presets.
          </p>
        </section>
      </div>

      <footer className="mt-20 pt-8 border-t border-emerald-50 text-[8px] font-bold text-slate-200 uppercase tracking-[0.6em] flex justify-between">
        <p>Room-Gen System • Profile Security</p>
        <p>© 2026</p>
      </footer>
    </main>
  );
}
