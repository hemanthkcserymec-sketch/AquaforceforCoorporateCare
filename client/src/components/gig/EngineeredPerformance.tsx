import Image from "./NextImage";
import ScrollReveal from "./ScrollReveal";
import PerformanceVideoPlayer from "./PerformanceVideoPlayer";

const FEATURES_LEFT = [
  {
    iconSrc: "/images/Engineered/Precision%20engineering-01%20Powerful%20Battery%20Operation.svg",
    title: "Powerful Battery Operation",
    desc: "Clean suitable facility areas without a power socket connected during washing.",
  },
  {
    iconSrc: "/images/Engineered/Precision%20engineering-02%203%20Hours%20Continuous%20Use.svg",
    title: "Up to 3 Hours of Continuous Use",
    desc: "Runtime depends on usage and operating conditions.",
  },
  {
    iconSrc: "/images/Engineered/Precision%20engineering-03%20No%20Power%20Socket%20Required.svg",
    title: "No Power Socket Needed",
    desc: "Move between entrances, parking areas and walkways.",
  },
  {
    iconSrc: "/images/Engineered/Precision%20engineering-04%20Cordless%20%26%20Portable.svg",
    title: "Cordless & Portable",
    desc: "Work across suitable areas without dragging power cables.",
  },
];

const FEATURES_RIGHT = [
  {
    iconSrc: "/images/Engineered/Precision%20engineering-05%20Built-In%20Pressure%20Pump.svg",
    title: "High-Pressure Cleaning",
    desc: "Up to 1400 PSI for suitable hard surfaces.",
  },
  {
    iconSrc: "/images/Engineered/Precision%20engineering-06%20Vehicle%20Optimised.svg",
    title: "Flexible Water Intake",
    desc: "Draw water from a suitable bucket or container.",
  },
  {
    iconSrc: "/images/Engineered/Precision%20engineering-07%20Zero%20Power%20Reliance.svg",
    title: "Quick Setup",
    desc: "Connect the hose and prepare the washer as directed.",
  },
  {
    iconSrc: "/images/Engineered/Precision%20engineering-08%20Compact%20%26%20Easy%20to%20Carry.svg",
    title: "Easy to Carry and Store",
    desc: "Carry and store the kit with the included carry bag.",
  },
];

export default function EngineeredPerformance() {
  return (
    <section
      id="features"
      className="w-full pt-10 sm:pt-14 pb-8 sm:pb-10 bg-gradient-to-b from-[#bcdbf5] via-[#dcebf9] to-[#c2def6] relative overflow-hidden"
    >
      {/* Top Header */}
      <ScrollReveal direction="up" className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        {/* Eyebrow Pill Badge */}
        <div className="inline-flex items-center px-4 py-1 rounded-full border border-sky-600/50 font-open-sans text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase text-slate-900 bg-transparent mb-3">
          KEY FEATURES
        </div>

        {/* Section Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium font-montserrat text-[#0F1729] tracking-tight">
          Cleaning Flexibility for Busy Facilities
        </h2>
        <p className="text-slate-600 font-open-sans max-w-2xl mx-auto mt-2 text-sm sm:text-base leading-relaxed">
          AquaForce® 1400 helps facility teams manage everyday cleaning across suitable commercial spaces.
        </p>
      </ScrollReveal>

      {/* GIG_Workers Responsive 3-Column Layout with Video & Product Glow Player */}
      <div className="max-w-[560px] lg:max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-[80px] mt-4 sm:mt-6 lg:mt-8 grid grid-cols-2 lg:grid-cols-12 gap-2.5 xs:gap-3 sm:gap-4 items-center">
        {/* Center Column on Desktop / First Row on Mobile: Video Player with Glow */}
        <ScrollReveal
          direction="zoom"
          className="col-span-2 lg:col-span-6 lg:order-2 flex flex-col items-center justify-center relative my-2 lg:my-0 lg:px-2"
        >
          <PerformanceVideoPlayer />
        </ScrollReveal>

        {/* Left Column (4 Features) */}
        <div className="contents lg:flex lg:flex-col lg:col-span-3 lg:order-1 lg:gap-10 lg:text-right">
          {FEATURES_LEFT.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-start text-left bg-white/50 backdrop-blur-xs border border-white/80 rounded-[12px] p-3 xs:p-3.5 shadow-[0_2px_8px_rgba(15,40,75,0.05)] hover:bg-white/70 transition-colors lg:flex-row-reverse lg:items-start lg:text-right lg:gap-4 lg:bg-transparent lg:backdrop-blur-none lg:border-0 lg:rounded-none lg:p-0 lg:shadow-none lg:hover:bg-transparent"
            >
              <div className="w-7 h-7 xs:w-8 xs:h-8 rounded-[8px] bg-sky-600/10 flex items-center justify-center mb-2 shrink-0 p-1 lg:w-9 lg:h-9 lg:rounded-none lg:bg-transparent lg:mb-0 lg:p-0 lg:mt-0.5 relative">
                <Image
                  src={item.iconSrc}
                  alt={item.title}
                  width={36}
                  height={36}
                  unoptimized
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-[12px] xs:text-[13px] sm:text-[14.5px] lg:text-[15px] font-bold font-montserrat text-[#0F1729] lg:text-slate-900 leading-tight">
                  {item.title}
                </h3>
                <p className="text-[10.5px] xs:text-[11px] sm:text-[12px] text-slate-600 font-open-sans mt-1 leading-snug lg:leading-relaxed font-normal lg:max-w-[260px] lg:ml-auto">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column (4 Features) */}
        <div className="contents lg:flex lg:flex-col lg:col-span-3 lg:order-3 lg:gap-10 lg:text-left">
          {FEATURES_RIGHT.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-start text-left bg-white/50 backdrop-blur-xs border border-white/80 rounded-[12px] p-3 xs:p-3.5 shadow-[0_2px_8px_rgba(15,40,75,0.05)] hover:bg-white/70 transition-colors lg:flex-row lg:items-start lg:gap-4 lg:bg-transparent lg:backdrop-blur-none lg:border-0 lg:rounded-none lg:p-0 lg:shadow-none lg:hover:bg-transparent"
            >
              <div className="w-7 h-7 xs:w-8 xs:h-8 rounded-[8px] bg-sky-600/10 flex items-center justify-center mb-2 shrink-0 p-1 lg:w-9 lg:h-9 lg:rounded-none lg:bg-transparent lg:mb-0 lg:p-0 lg:mt-0.5 relative">
                <Image
                  src={item.iconSrc}
                  alt={item.title}
                  width={36}
                  height={36}
                  unoptimized
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-[12px] xs:text-[13px] sm:text-[14.5px] lg:text-[15px] font-bold font-montserrat text-[#0F1729] lg:text-slate-900 leading-tight">
                  {item.title}
                </h3>
                <p className="text-[10.5px] xs:text-[11px] sm:text-[12px] text-slate-600 font-open-sans mt-1 leading-snug lg:leading-relaxed font-normal lg:max-w-[260px]">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
