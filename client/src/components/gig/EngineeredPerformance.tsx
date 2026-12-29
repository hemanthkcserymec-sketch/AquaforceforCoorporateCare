import Image from "./NextImage";
import {
  Activity,
  Award,
  Battery,
  Box,
  Cpu,
  Navigation2,
  Sun,
  ZapOff,
} from "lucide-react";

const FEATURES_LEFT = [
  {
    icon: Battery,
    title: "Powerful Battery Operation",
    desc: "Clean suitable facility areas without a power socket connected during washing.",
  },
  {
    icon: Activity,
    title: "Up to 3 Hours of Continuous Use",
    desc: "Runtime depends on usage and operating conditions.",
  },
  {
    icon: ZapOff,
    title: "No Power Socket Needed",
    desc: "Move between entrances, parking areas and walkways.",
  },
  {
    icon: Navigation2,
    title: "Cordless & Portable",
    desc: "Work across suitable areas without dragging power cables.",
  },
];

const FEATURES_RIGHT = [
  {
    icon: Cpu,
    title: "High-Pressure Cleaning",
    desc: "Up to 1400 PSI for suitable hard surfaces.",
  },
  {
    icon: Award,
    title: "Flexible Water Intake",
    desc: "Draw water from a suitable bucket or container.",
  },
  {
    icon: Sun,
    title: "Quick Setup",
    desc: "Connect the hose and prepare the washer as directed.",
  },
  {
    icon: Box,
    title: "Easy to Carry and Store",
    desc: "Carry and store the kit with the included carry bag.",
  },
];

const ALL_FEATURES = [...FEATURES_LEFT, ...FEATURES_RIGHT];

export default function EngineeredPerformance() {
  return (
    <section
      id="features"
      className="w-full py-12 px-4 md:p-[80px] flex flex-col items-center gap-8 md:gap-[64px] relative overflow-hidden"
      style={{
        background:
          "radial-gradient(62.5% 62.5% at 50% 50%, #F2F7FF 0%, #D1E8FA 45%, #A6D1F0 100%)",
      }}
    >
      {/* Top Header */}
      <div className="w-full max-w-[1280px] flex flex-col items-start md:items-center text-left md:text-center gap-3 md:gap-4">
        {/* Eyebrow: Plain blue uppercase on Mobile (2222-596), Pill border on Desktop (2222-191) */}
        <span className="md:hidden font-open-sans font-bold text-[11px] leading-[15px] tracking-[1.2px] uppercase text-[#0066CC]">
          KEY FEATURES
        </span>
        <div className="hidden md:inline-flex items-center px-[12px] py-[6px] h-[27px] rounded-[99px] border border-[#005DA6] font-open-sans font-semibold text-[11px] leading-[15px] tracking-[1.2px] uppercase text-[#111827]">
          KEY FEATURES
        </div>

        <h2 className="font-montserrat font-medium text-[28px] md:text-[42px] leading-[1.12] text-[#0F1729]">
          Cleaning Flexibility for Busy Facilities
        </h2>

        <p className="font-open-sans font-normal text-[14.5px] md:text-[20px] leading-[1.55] md:leading-[1.6] text-[#333340] max-w-[832px]">
          AquaForce® 1400 helps facility teams manage everyday cleaning across suitable commercial spaces.
        </p>
      </div>

      {/* Desktop 3-Column Feature Diagram */}
      <div className="hidden lg:grid grid-cols-[1fr_424.5px_1fr] items-center gap-[35.38px] w-full max-w-[1132px]">
        {/* Left 4 Features */}
        <div className="flex flex-col items-end gap-[53.06px]">
          {FEATURES_LEFT.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center justify-end gap-[14.15px] text-right group transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="flex flex-col items-end gap-[3.54px] max-w-[265.31px]">
                  <h3 className="font-open-sans font-bold text-[14.15px] leading-[19px] text-[#0F1729]">
                    {item.title}
                  </h3>
                  <p className="font-open-sans font-normal text-[11.5px] leading-[1.55] text-[#52525B]">
                    {item.desc}
                  </p>
                </div>
                <div className="w-[38.91px] h-[38.91px] rounded-[8.84px] flex items-center justify-center text-[#005DA6] shrink-0 group-hover:bg-[#0066CC]/10 transition-colors">
                  <Icon className="w-[26px] h-[26px] stroke-[1.77]" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Center Cutout Visual */}
        <div className="relative w-[424.5px] h-[459.88px] flex items-center justify-center">
          <Image
            src="/All%20the%20images/03-key-features/aquaforce-product.png"
            alt="AquaForce 1400 PSI cordless pressure washer unit"
            fill
            sizes="425px"
            className="object-contain drop-shadow-[0_24px_36px_rgba(15,23,42,0.22)] animate-[gentleUnitFloat_5s_ease-in-out_infinite]"
          />
        </div>

        {/* Right 4 Features */}
        <div className="flex flex-col items-start gap-[53.06px]">
          {FEATURES_RIGHT.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center justify-start gap-[14.15px] text-left group transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="w-[38.91px] h-[38.91px] rounded-[8.84px] flex items-center justify-center text-[#005DA6] shrink-0 group-hover:bg-[#0066CC]/10 transition-colors">
                  <Icon className="w-[26px] h-[26px] stroke-[1.77]" />
                </div>
                <div className="flex flex-col items-start gap-[3.54px] max-w-[265.31px]">
                  <h3 className="font-open-sans font-bold text-[14.15px] leading-[19px] text-[#0F1729]">
                    {item.title}
                  </h3>
                  <p className="font-open-sans font-normal text-[11.5px] leading-[1.55] text-[#52525B]">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tablet / Mobile Layout (2222-596: centered image + stacked white cards, no icons) */}
      <div className="lg:hidden w-full max-w-[560px] flex flex-col items-center gap-6">
        <div className="relative w-[260px] h-[280px] sm:w-[340px] sm:h-[360px]">
          <Image
            src="/All%20the%20images/03-key-features/aquaforce-product.png"
            alt="AquaForce 1400 PSI cordless pressure washer unit"
            fill
            sizes="340px"
            className="object-contain drop-shadow-[0_18px_28px_rgba(15,23,42,0.2)]"
          />
        </div>

        <div className="w-full flex flex-col gap-3">
          {ALL_FEATURES.map((item) => (
            <div
              key={item.title}
              className="w-full bg-white rounded-[12px] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.06)] text-left"
            >
              <h3 className="font-open-sans font-bold text-[14.5px] leading-[1.35] text-[#0F1729]">
                {item.title}
              </h3>
              <p className="font-open-sans font-normal text-[13px] leading-[1.5] text-[#52525B] mt-1">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
