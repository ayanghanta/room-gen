"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { PiSignOutBold } from "react-icons/pi";
import ButtonLoader from "./ButtonLoader";

function LogoutButton() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/auth/logout", {
        method: "POST",
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Logout failed");
        return;
      }

      router.push("/");
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <button
      className="mt-auto flex items-center justify-center gap-3 px-6 py-4 bg-orange-50 text-orange-600 border border-orange-100 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-orange-600 hover:text-white transition-all cursor-pointer active:scale-95"
      onClick={handleLogout}
      disabled={isLoading}
    >
      {isLoading ? (
        <ButtonLoader />
      ) : (
        <>
          <PiSignOutBold size={18} />
          Logout
        </>
      )}
    </button>
  );
}

export default LogoutButton;
