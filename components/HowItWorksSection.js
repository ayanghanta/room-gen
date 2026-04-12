import {
  PiHighlighterCircleBold,
  PiMagicWandBold,
  PiUploadSimpleBold,
} from "react-icons/pi";

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    icon: <PiUploadSimpleBold size={32} />,
    title: "Spatial Mapping",
    desc: "Our AI scans the image for depth. We map walls, windows, and heavy furniture like beds or sofas. This ensures your new design fits perfectly within your actual room dimensions.",
  },
  {
    step: "02",
    icon: <PiHighlighterCircleBold size={32} />,
    title: "Vibe Synthesis",
    desc: "Select a design 'Vibe'. The AI cross-references your room's layout with thousands of professional interior trends to select textures, colors, and materials that suit your specific space.",
  },
  {
    step: "03",
    icon: <PiMagicWandBold size={32} />,
    title: "Neural Rendering",
    desc: "We apply global illumination and physically based rendering (PBR). Dirt is removed, lighting is optimized, and you get a 4K render ready for your contractor or your shopping list.",
  },
];

function HowItWorksSection() {
  return (
    <section className="py-24 px-8 bg-white border-y border-emerald-100 rounded-[60px] my-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
          <h2 className="text-4xl font-black uppercase italic text-[#064E3B]">
            Simple Logic, <br /> Stunning Results
          </h2>
          <p className="text-slate-400 max-w-xs text-sm font-bold uppercase tracking-widest">
            Our neural engine analyzes depth, texture, and lighting in three
            core phases.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 font-medium">
          {HOW_IT_WORKS_STEPS.map((item, i) => (
            <div
              key={i}
              className="group cursor-default p-8 hover:bg-emerald-50 rounded-[40px] transition-all duration-500"
            >
              <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-3xl flex flex-col items-center justify-center font-black mb-8 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-500 shadow-sm relative">
                <span className="absolute -top-2 -right-2 bg-lime-400 text-[#064E3B] text-[10px] px-2 py-1 rounded-lg shadow-sm">
                  STEP {item.step}
                </span>
                {item.icon}
              </div>
              <h3 className="text-xl font-black uppercase text-[#064E3B] mb-4 tracking-tighter italic">
                {item.title}
              </h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorksSection;
