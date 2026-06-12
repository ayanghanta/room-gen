"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { PiPlusBold } from "react-icons/pi";

import createNewDesignRoomAction from "@/actions/createNewDesignRoomAction";

function CreateNewDesignButton() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    try {
      setLoading(true);

      const result = await createNewDesignRoomAction();

      if (!result.success) {
        toast.error(result.message);
        return;
      }

      router.push(`/dashboard/design/${result._id}`);
    } catch (error) {
      toast.error("Failed to create design");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleCreate}
      disabled={loading}
      className="bg-emerald-500 text-white font-black px-8 py-3 rounded-2xl hover:bg-emerald-600 transition-all uppercase tracking-widest text-[10px] flex items-center gap-2 shadow-xl shadow-emerald-500/20 cursor-pointer disabled:opacity-70"
    >
      <PiPlusBold size={16} />

      {loading ? "Creating..." : "New Design"}
    </button>
  );
}

export default CreateNewDesignButton;
