import {
  PiMagnifyingGlassBold,
  PiArmchairBold,
  PiBedBold,
  PiTelevisionBold,
  PiTreePalmBold,
  PiPaintBrushBroadBold,
  PiGameControllerBold,
  PiCoffeeBold,
  PiSparkleBold,
} from "react-icons/pi";

function page() {
  const categories = [
    {
      name: "Living Room",
      icon: <PiArmchairBold />,
      img: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80",
    },
  ];

  return (
    <main className="flex-1 h-screen overflow-y-auto bg-[#F9FBFA] p-8 md:p-12">
      {/* --- TOP SEARCH BAR --- */}
      <div className="max-w-2xl mx-auto mb-16 relative">
        <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-emerald-600">
          <PiMagnifyingGlassBold size={20} />
        </div>
        <input
          type="text"
          placeholder="Search styles, rooms, or colors..."
          className="w-full bg-white border border-emerald-50 py-5 pl-16 pr-6 rounded-3xl text-sm font-medium outline-none focus:ring-2 focus:ring-emerald-500/10 transition-all placeholder:text-slate-300 text-[#064E3B] shadow-sm shadow-emerald-900/5"
        />
      </div>

      {/* --- GALLERY SECTIONS --- */}
      <div className="space-y-20">
        {categories.map((cat, idx) => (
          <section key={idx} className="space-y-6">
            {/* Category Header */}
            <div className="flex items-center justify-between border-b border-emerald-50 pb-4">
              <div className="flex items-center gap-3">
                <span className="text-emerald-500 text-2xl">{cat.icon}</span>
                <h2 className="text-xl font-black text-[#064E3B] uppercase italic tracking-tighter">
                  {cat.name}
                </h2>
              </div>
              <button className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-emerald-600 transition-colors cursor-pointer">
                View All
              </button>
            </div>

            {/* Image Grid - 4 Cards per Category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="group relative aspect-[4/5] bg-emerald-50 overflow-hidden cursor-pointer"
                >
                  {/* Image - No rounded corners, no borders */}
                  <img
                    src={`${cat.img}&sig=${idx}${item}`}
                    alt={`${cat.name} inspiration`}
                    className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />

                  {/* Hover Overlay - Flat style */}
                  <div className="absolute inset-0 bg-[#064E3B]/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                    <p className="text-white text-[10px] font-black uppercase tracking-[0.2em]">
                      Style Reference #{idx}
                      {item}
                    </p>
                    <p className="text-emerald-300 text-[8px] font-bold uppercase tracking-widest mt-1">
                      AI Generated
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* --- FOOTER --- */}
      <footer className="mt-24 pt-12 border-t border-emerald-50 flex justify-between items-center text-[8px] font-black uppercase tracking-[0.5em] text-slate-200">
        <p>Curated AI Design Library</p>
        <p>Room-Gen Archive v3.0</p>
      </footer>
    </main>
  );
}

export default page;
