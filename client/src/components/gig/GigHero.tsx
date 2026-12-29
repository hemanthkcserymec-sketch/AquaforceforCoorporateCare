import Image from "./NextImage";
import { ArrowRight } from "lucide-react";
import { useOrderModal } from "../../context/OrderModalContext";

interface GigHeroProps {
  salePrice?: number;
  mrpPrice?: number;
  discountPercent?: number;
  onInquireNow?: () => void;
}

export default function GigHero({
  salePrice = 46189,
  mrpPrice = 62418,
  discountPercent = 26,
  onInquireNow,
}: GigHeroProps) {
  const { openModal } = useOrderModal();

  const formattedSale = `₹${salePrice.toLocaleString("en-IN")}`;
  const formattedMrp = `₹${mrpPrice.toLocaleString("en-IN")}`;

  return (
    <section id="home" className="relative w-full bg-[#060709] overflow-hidden">
      {/* ========================================================= */}
      {/* DESKTOP HERO (Flow 3 / 2222-191 Exact Layout)             */}
      {/* ========================================================= */}
      <div className="hidden md:flex relative w-full min-h-[max(600px,calc(100vh-60px))] max-h-[840px] flex-col justify-center items-start px-10 lg:px-[80px] pt-[108px] pb-[32px] bg-[#060709] isolation-auto">
        {/* Background Photo framed right so technician head, cap & vacuum stay unclipped */}
        <div className="absolute inset-y-0 right-0 w-full lg:w-[66%] z-0">
          <Image
            src="/All%20the%20images/01-hero/corporate-facility-hero.png"
            alt="Corporate facility technician operating PROMEC portable cleaning system"
            fill
            priority
            sizes="66vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-y-0 left-0 w-44 lg:w-64 bg-gradient-to-r from-[#060709] via-[#060709]/80 to-transparent pointer-events-none" />
        </div>

        {/* Contrast Overlay Matching Flow 3 Desktop */}
        <div
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(6, 7, 9, 0.99) 0%, rgba(6, 7, 9, 0.92) 34%, rgba(6, 7, 9, 0.35) 56%, rgba(6, 7, 9, 0.04) 100%)",
          }}
        />

        {/* Hero Copy & CTAs (scales gracefully for 1366x660 laptops and 1440x900 desktops) */}
        <div className="relative z-[2] w-full max-w-[640px] flex flex-col items-start gap-[clamp(10px,1.8vh,18px)]">
          <p className="font-open-sans font-bold text-[clamp(13px,1.8vh,17px)] leading-[1.25] tracking-[0.12em] uppercase text-white">
            CORDLESS. POWERFUL. PORTABLE.
          </p>

          <h1 className="font-montserrat font-extrabold text-[clamp(46px,8vh,78px)] leading-[1.04] tracking-[-0.015em] text-white uppercase">
            CLEAN MORE.
            <br />
            MOVE FREELY.
          </h1>

          <p className="font-open-sans font-semibold text-[clamp(15px,2vh,19px)] leading-[1.38] text-white max-w-[610px]">
            A portable cleaning solution for offices, commercial spaces and facility-maintenance teams.
          </p>

          <p className="font-open-sans font-normal text-[clamp(14px,1.7vh,16px)] leading-[1.45] text-[#BFC7CF] max-w-[600px]">
            From entrances and parking areas to outdoor walkways and suitable equipment, AquaForce® 1400 helps make routine cleaning more convenient.
          </p>

          <p className="font-open-sans font-semibold text-[14px] xl:text-[15px] leading-[1.35] text-white">
            AquaForce® 1400 — One System. Multiple Cleaning Jobs.
          </p>

          {/* Price Row — Commercial ₹46,189 (26% OFF MRP ₹62,418) + Carry bag included */}
          <div className="flex flex-wrap items-center gap-3 pt-0.5">
            <span className="font-montserrat font-bold text-[28px] leading-[1.2] text-white">
              {formattedSale}
            </span>
            <span className="font-open-sans text-[15px] text-[#9CA3AF] line-through">
              {formattedMrp}
            </span>
            <span className="font-montserrat font-bold text-[12px] px-2 py-0.5 rounded bg-[#6EE7D8]/15 border border-[#6EE7D8]/35 text-[#6EE7D8]">
              {discountPercent}% OFF
            </span>
            <span className="font-open-sans font-normal text-[15px] leading-[1.2] text-[#6EE7D8]">
              Carry bag included
            </span>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="flex items-center gap-3 pt-0.5">
            <button
              type="button"
              onClick={openModal}
              className="w-[166px] h-[46px] bg-[#0066CC] hover:bg-[#0055AD] text-white font-montserrat font-bold text-[12px] leading-[1.2] tracking-[0.02em] uppercase rounded-[4px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>BUY NOW</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>

            <button
              type="button"
              onClick={onInquireNow}
              className="w-[166px] h-[46px] border border-white/70 hover:bg-white/10 text-white font-montserrat font-bold text-[12px] leading-[1.2] tracking-[0.02em] uppercase rounded-[4px] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              INQUIRE NOW
            </button>
          </div>

          <p className="font-open-sans font-bold text-[11px] leading-[1.25] tracking-[0.04em] uppercase text-[#BFC7CF]">
            NO COST EMI / COD AVAILABLE
          </p>
        </div>
      </div>

      {/* ========================================================= */}
      {/* MOBILE HERO (Corporate Care Mobile / 2222-596 Exact)      */}
      {/* ========================================================= */}
      <div className="md:hidden flex flex-col pt-[60px] bg-[#060709]">
        {/* Top Photo with Eyebrow bottom-left */}
        <div className="relative w-full h-[330px] xs:h-[360px] overflow-hidden">
          <Image
            src="/All%20the%20images/01-hero/corporate-facility-hero.png"
            alt="Corporate facility technician operating PROMEC portable cleaning system"
            fill
            priority
            sizes="100vw"
            className="object-cover object-top"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,7,9,0.12) 0%, rgba(6,7,9,0.18) 55%, rgba(6,7,9,0.92) 100%)",
            }}
          />
          <p className="absolute bottom-3 left-5 right-5 z-10 font-open-sans font-bold text-[11px] leading-[1.25] tracking-[0.12em] uppercase text-white">
            CORDLESS. POWERFUL. PORTABLE.
          </p>
        </div>

        {/* Bottom Dark Content Block */}
        <div className="px-5 pt-2 pb-8 bg-[#0A0E17] flex flex-col items-start gap-3.5">
          <h1 className="font-montserrat font-extrabold text-[36px] xs:text-[40px] leading-[1.06] tracking-[-0.015em] text-white uppercase">
            CLEAN MORE.
            <br />
            MOVE FREELY.
          </h1>

          <p className="font-open-sans font-normal text-[14px] leading-[1.55] text-[#CBD5E1]">
            A portable cleaning solution for offices, commercial spaces and facility-maintenance teams. From entrances and parking areas to outdoor walkways and suitable equipment, AquaForce® 1400 helps make routine cleaning more convenient.
          </p>

          <p className="font-open-sans font-semibold text-[14px] leading-[1.4] text-white">
            AquaForce® 1400 — One System. Multiple Cleaning Jobs.
          </p>

          {/* Price Row (Mobile 2222-596: ₹46,189 + white Carry bag included) */}
          <div className="flex flex-wrap items-baseline gap-2.5 pt-0.5">
            <span className="font-montserrat font-bold text-[26px] leading-[1.2] text-white">
              {formattedSale}
            </span>
            <span className="font-open-sans text-[14px] text-[#9CA3AF] line-through">
              {formattedMrp}
            </span>
            <span className="font-montserrat font-bold text-[11px] text-[#6EE7D8]">
              {discountPercent}% OFF
            </span>
            <span className="font-open-sans font-normal text-[13.5px] text-white">
              Carry bag included
            </span>
          </div>

          <div className="w-full flex flex-col gap-3 pt-1">
            <button
              type="button"
              onClick={openModal}
              className="w-full h-[46px] bg-[#0066CC] hover:bg-[#0055AD] active:bg-[#004A99] text-white font-montserrat font-bold text-[12.5px] tracking-[0.04em] uppercase rounded-[4px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>BUY NOW</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>

            <button
              type="button"
              onClick={onInquireNow}
              className="w-full h-[46px] border border-white/60 hover:bg-white/10 text-white font-montserrat font-bold text-[12.5px] tracking-[0.04em] uppercase rounded-[4px] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              INQUIRE NOW
            </button>
          </div>

          <p className="font-open-sans font-bold text-[11px] leading-[1.25] tracking-[0.06em] uppercase text-[#9CA3AF] pt-0.5">
            NO COST EMI / COD AVAILABLE
          </p>
        </div>
      </div>
    </section>
  );
}
