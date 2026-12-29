import Image from "./NextImage";
import { ArrowRight } from "lucide-react";
import { useOrderModal } from "../../context/OrderModalContext";

interface CTABannerProps {
  salePrice?: number;
  mrpPrice?: number;
  discountPercent?: number;
  onBuyNow?: () => void;
}

export default function CTABanner({
  salePrice = 46189,
  mrpPrice = 62418,
  discountPercent = 26,
  onBuyNow,
}: CTABannerProps) {
  const { openModal } = useOrderModal();

  const formattedSale = `₹${salePrice.toLocaleString("en-IN")}`;
  const formattedMrp = `₹${mrpPrice.toLocaleString("en-IN")}`;

  return (
    <section className="w-full bg-[#060709] overflow-hidden">
      {/* ========================================================= */}
      {/* DESKTOP CTA BANNER (Flow 3 / 2222-191)                    */}
      {/* ========================================================= */}
      <div className="hidden md:flex relative w-full h-[440px] lg:h-[480px] flex-col justify-center items-start px-10 lg:px-[80px] py-[56px] isolation-auto">
        <div className="absolute inset-y-0 right-0 w-[68%] lg:w-[62%] z-0">
          <Image
            src="/All%20the%20images/06-final-cta/facility-care-cta.png"
            alt="Facility technicians using AquaForce 1400 on corporate campus"
            fill
            sizes="68vw"
            className="object-cover object-right"
          />
          <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-[#060709] via-[#060709]/85 to-transparent pointer-events-none" />
        </div>

        <div
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(6, 7, 9, 0.98) 0%, rgba(6, 7, 9, 0.85) 38%, rgba(6, 7, 9, 0.3) 63%, rgba(6, 7, 9, 0.04) 100%)",
          }}
        />

        <div className="relative z-[2] max-w-[650px] flex flex-col items-start gap-[15px]">
          <h2 className="font-montserrat font-bold text-[36px] lg:text-[40px] leading-[1.16] text-white uppercase">
            MAKE FACILITY CLEANING
            <br />
            MORE FLEXIBLE.
          </h2>

          <p className="font-open-sans font-normal text-[17px] leading-[1.45] text-white max-w-[540px]">
            Take AquaForce® 1400 between suitable cleaning areas with a portable cordless setup.
          </p>

          <div className="flex items-baseline gap-3">
            <span className="font-montserrat font-bold text-[22px] text-white">
              {formattedSale}
            </span>
            <span className="font-open-sans text-[14px] text-[#9CA3AF] line-through">
              {formattedMrp}
            </span>
            <span className="font-montserrat font-bold text-[12px] text-[#6EE7D8]">
              {discountPercent}% OFF
            </span>
          </div>

          <button
            type="button"
            onClick={onBuyNow ?? openModal}
            className="w-[262px] h-[46px] bg-white hover:bg-slate-100 text-[#0066CC] font-montserrat font-bold text-[12px] leading-[1.2] tracking-[0.02em] uppercase rounded-[6px] inline-flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 shadow-lg cursor-pointer"
          >
            <span>BUY AQUAFORCE® 1400</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </button>
        </div>
      </div>

      {/* ========================================================= */}
      {/* MOBILE CTA BANNER (Corporate Care Mobile / 2222-596)      */}
      {/* ========================================================= */}
      <div className="md:hidden flex flex-col bg-[#0A0E17]">
        <div className="relative w-full h-[240px] overflow-hidden">
          <Image
            src="/All%20the%20images/06-final-cta/facility-care-cta.png"
            alt="Facility technicians using AquaForce 1400 on corporate campus"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="px-5 py-7 flex flex-col items-start gap-3">
          <p className="font-open-sans font-bold text-[11px] tracking-[0.12em] uppercase text-[#60A5FA]">
            CORDLESS. POWERFUL. PORTABLE.
          </p>

          <h2 className="font-montserrat font-bold text-[24px] leading-[1.2] text-white uppercase">
            MAKE FACILITY CLEANING MORE FLEXIBLE.
          </h2>

          <p className="font-open-sans font-normal text-[14px] leading-[1.5] text-[#CBD5E1]">
            Take AquaForce® 1400 between suitable cleaning areas with a portable cordless setup.
          </p>

          <div className="flex flex-wrap items-baseline gap-2 pt-0.5">
            <span className="font-montserrat font-bold text-[22px] text-white">
              {formattedSale}
            </span>
            <span className="font-open-sans text-[13.5px] text-[#9CA3AF] line-through">
              {formattedMrp}
            </span>
            <span className="font-open-sans text-[13px] text-white">
              · {discountPercent}% OFF · Carry bag included
            </span>
          </div>

          <button
            type="button"
            onClick={onBuyNow ?? openModal}
            className="w-full h-[46px] mt-1 bg-white hover:bg-slate-100 text-[#0066CC] font-montserrat font-bold text-[12px] tracking-[0.03em] uppercase rounded-[6px] inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>BUY AQUAFORCE® 1400</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </button>

          <p className="font-open-sans font-bold text-[11px] tracking-[0.06em] uppercase text-[#9CA3AF]">
            NO COST EMI / COD AVAILABLE
          </p>
        </div>
      </div>
    </section>
  );
}
