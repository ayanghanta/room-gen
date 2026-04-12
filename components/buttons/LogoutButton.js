import { PiSignOutBold } from "react-icons/pi";

function LogoutButton() {
  return (
    <button className="mt-auto flex items-center justify-center gap-3 px-6 py-4 bg-orange-50 text-orange-600 border border-orange-100 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-orange-600 hover:text-white transition-all cursor-pointer active:scale-95">
      <PiSignOutBold size={18} />
      Logout
    </button>
  );
}

export default LogoutButton;
