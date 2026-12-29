import Image from "./NextImage";

const STEPS = [
  {
    n: "01",
    title: "Fill Water",
    desc: "Place the filter hose into a clean water container.",
    imgSrc: "/All%20the%20images/04-how-it-works/01-fill-water.png",
  },
  {
    n: "02",
    title: "Connect Hose",
    desc: "Securely connect the hose to the washer.",
    imgSrc: "/All%20the%20images/04-how-it-works/02-connect-hose.png",
  },
  {
    n: "03",
    title: "Switch ON",
    desc: "Start the washer and select the appropriate spray setting.",
    imgSrc: "/All%20the%20images/04-how-it-works/03-switch-on.png",
  },
  {
    n: "04",
    title: "Start Cleaning",
    desc: "Spray away dirt from suitable outdoor surfaces.",
    imgSrc: "/All%20the%20images/04-how-it-works/04-start-cleaning.png",
  },
];

export default function FourSteps() {
  return (
    <section id="how-it-works" className="relative w-full bg-[#000000] overflow-hidden">
      {/* ========================================================= */}
      {/* DESKTOP 4 STEPS (Flow 3 / 2222-191)                       */}
      {/* ========================================================= */}
      <div className="hidden md:flex relative w-full h-[940px] lg:h-[1000px] flex-col justify-between items-center pt-[64px] pb-[48px] px-6 isolation-auto">
        <div className="absolute inset-0 z-0">
          <Image
            src="/All%20the%20images/04-how-it-works/product-demonstration.png"
            alt="AquaForce 1400 on perforated workbench with spray accessories"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(0, 0, 0, 0.12) 0%, rgba(0, 0, 0, 0) 55%, rgba(0, 0, 0, 0.66) 100%)",
          }}
        />

        {/* Top Heading */}
        <div className="relative z-[2] w-full max-w-[1400px] flex flex-col items-center gap-[10px] text-center">
          <p className="font-montserrat font-bold text-[20px] leading-[24px] tracking-[4px] uppercase text-[#CCCCCC]">
            4 STEPS TO
          </p>
          <h2 className="font-montserrat font-normal text-[54px] lg:text-[68px] leading-[1.1] text-white">
            A Cleaner Home
          </h2>
        </div>

        {/* Bottom Four Photo Steps */}
        <div className="relative z-[2] w-full max-w-[1229.73px] grid grid-cols-4 gap-[21.08px]">
          {STEPS.map((step) => (
            <div key={step.n} className="flex flex-col items-start gap-[8.78px] group">
              <div className="relative w-full h-[180.95px] rounded-[10.54px] overflow-hidden border border-white/10 shadow-lg">
                <Image
                  src={step.imgSrc}
                  alt={step.title}
                  fill
                  sizes="292px"
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="font-open-sans font-bold text-[17.57px] leading-[1.375] text-white mt-0.5">
                {step.title}
              </h3>
              <p className="font-open-sans font-normal text-[12.3px] leading-[1.5] text-[#CCCCCC]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ========================================================= */}
      {/* MOBILE HOW IT WORKS (Corporate Care Mobile / 2222-596)    */}
      {/* ========================================================= */}
      <div className="md:hidden bg-[#060709] py-12 px-4 flex flex-col items-center text-center">
        <span className="font-open-sans font-bold text-[11px] tracking-[0.14em] uppercase text-[#60A5FA]">
          HOW IT WORKS
        </span>
        <h2 className="font-montserrat font-bold text-[26px] leading-[1.2] text-white uppercase mt-2">
          GET STARTED IN 4 SIMPLE STEPS
        </h2>
        <p className="font-open-sans text-[13.5px] leading-[1.55] text-[#BFC7CF] mt-2.5 max-w-[340px]">
          Set up the washer as directed in the product manual before cleaning suitable hard surfaces.
        </p>

        <div className="relative w-full h-[220px] rounded-[12px] overflow-hidden my-6 border border-white/10">
          <Image
            src="/All%20the%20images/04-how-it-works/product-demonstration.png"
            alt="AquaForce 1400 on dark perforated surface"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* 2x2 Grid of Numbered Steps 01-04 */}
        <div className="w-full grid grid-cols-2 gap-3 text-left">
          {STEPS.map((step) => (
            <div
              key={step.n}
              className="rounded-[12px] bg-[#0F131B] border border-white/10 p-3.5 flex flex-col gap-2"
            >
              <div className="relative w-full h-[88px] rounded-[8px] overflow-hidden">
                <Image
                  src={step.imgSrc}
                  alt={step.title}
                  fill
                  sizes="45vw"
                  className="object-cover object-center"
                />
                <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/75 text-[#60A5FA] font-montserrat font-bold text-[10px]">
                  {step.n}
                </span>
              </div>
              <h3 className="font-open-sans font-bold text-[14px] leading-[1.3] text-white">
                {step.title}
              </h3>
              <p className="font-open-sans font-normal text-[11.5px] leading-[1.45] text-[#BFC7CF]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
