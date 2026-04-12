import {
  PiGraphBold,
  PiLayoutBold,
  PiMagicWandBold,
  PiShieldCheckBold,
} from "react-icons/pi";

const STATS = [
  {
    label: "Design Styles",
    value: "48+",
    icon: <PiLayoutBold className="text-emerald-500" />,
  },
  {
    label: "Processing Time",
    value: "0.8s",
    icon: <PiMagicWandBold className="text-lime-500" />,
  },
  {
    label: "User Rating",
    value: "4.9/5",
    icon: <PiShieldCheckBold className="text-emerald-500" />,
  },
  {
    label: "Active Designers",
    value: "250k",
    icon: <PiGraphBold className="text-lime-500" />,
  },
];

function StatSection() {
  return (
    <section className="py-24 px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map((stat, i) => (
          <div
            key={i}
            className="bg-emerald-50/50 p-10 rounded-[40px] text-center border border-emerald-100 hover:bg-white transition-all hover:scale-105"
          >
            <div className="flex justify-center mb-4 text-2xl">{stat.icon}</div>
            <h4 className="text-4xl font-black text-[#064E3B] mb-2">
              {stat.value}
            </h4>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default StatSection;
