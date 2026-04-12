import {
  PiInstagramLogoBold,
  PiLinkedinLogoBold,
  PiTwitterLogoBold,
} from "react-icons/pi";

function PrimaryFooter() {
  return (
    <footer className="bg-emerald-950 px-8 pb-20 text-emerald-100/50">
      <div className="max-w-7xl mx-auto pt-20 border-t border-white/5 grid md:grid-cols-4 gap-16">
        <div className="col-span-2 space-y-8">
          <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg"></div> Room-Gen
          </h3>
          <p className="max-w-xs text-sm font-medium leading-relaxed">
            The world&apos;s most advanced interior intelligence. Join the
            future of home styling and space optimization.
          </p>
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-white/10 rounded-2xl hover:bg-emerald-500 hover:text-white flex items-center justify-center transition cursor-pointer">
              <PiInstagramLogoBold size={24} />
            </div>
            <div className="w-12 h-12 bg-white/10 rounded-2xl hover:bg-emerald-500 hover:text-white flex items-center justify-center transition cursor-pointer">
              <PiTwitterLogoBold size={24} />
            </div>
            <div className="w-12 h-12 bg-white/10 rounded-2xl hover:bg-emerald-500 hover:text-white flex items-center justify-center transition cursor-pointer">
              <PiLinkedinLogoBold size={24} />
            </div>
          </div>
        </div>
        <div>
          <h5 className="text-white font-black uppercase text-xs tracking-widest mb-8">
            Platform
          </h5>
          <ul className="space-y-4 text-xs font-bold uppercase tracking-widest">
            <li className="hover:text-emerald-400 cursor-pointer transition">
              Web App
            </li>
            <li className="hover:text-emerald-400 cursor-pointer transition">
              Mobile iOS
            </li>
            <li className="hover:text-emerald-400 cursor-pointer transition">
              Desktop
            </li>
          </ul>
        </div>
        <div>
          <h5 className="text-white font-black uppercase text-xs tracking-widest mb-8">
            Support
          </h5>
          <ul className="space-y-4 text-xs font-bold uppercase tracking-widest">
            <li className="hover:text-emerald-400 cursor-pointer transition">
              API Docs
            </li>
            <li className="hover:text-emerald-400 cursor-pointer transition">
              Privacy
            </li>
            <li className="hover:text-emerald-400 cursor-pointer transition">
              Contact
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-24 text-[10px] font-black uppercase tracking-[0.4em] flex justify-between italic">
        <p>&copy; {new Date().getFullYear()} Room-Gen AI</p>
        <p className="text-lime-500">Built for the bold</p>
      </div>
    </footer>
  );
}

export default PrimaryFooter;
