"use client";

import { PiTrashBold } from "react-icons/pi";

function DeleteAccountButton() {
  return (
    <button className="flex items-center justify-center gap-3 px-6 py-4 bg-red-50 text-red-600 border border-red-100 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-red-600 hover:text-white transition-all cursor-pointer group">
      <PiTrashBold
        size={18}
        className="group-hover:scale-110 transition-transform"
      />
      Delete Account
    </button>
  );
}

export default DeleteAccountButton;
