import Image from "./NextImage";
import { ArrowRight } from "lucide-react";
import { useOrderModal } from "../../context/OrderModalContext";
import ScrollReveal from "./ScrollReveal";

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
    <section className="relative w-full h-auto sm:h-[480px] md:h-[520px] lg:h-[550px] sm:min-h-[480px] md:min-h-[520px] lg:min-h-[550px] overflow-hidden flex flex-col sm:flex-row sm:items-center bg-[#060709]">
      {/* Mobile Full Uncropped Image */}
      <div className="sm:hidden relative w-full aspect-[1170/720] z-0 bg-[#060709]">
        <Image
          src="/All%20the%20images/06-final-cta/facility-care-cta.png"
          alt="Facility team operating AquaForce 1400 on corporate campus"
          fill
          sizes="100vw"
          className="object-contain object-center"
        />
        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#060709] via-[#060709]/65 to-transparent pointer-events-none" />
      </div>

      {/* Desktop Background Image (Full height uncropped with smooth left fade) */}
      <div className="hidden sm:flex justify-end items-center absolute inset-0 z-0 bg-[#060709] pointer-events-none">
        <div
          className="relative h-full max-w-full aspect-[1170/720]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.8) 14%, black 26%, black 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.8) 14%, black 26%, black 100%)",
          }}
        >
          <Image
            src="/All%20the%20images/06-final-cta/facility-care-cta.png"
            alt="Facility team operating AquaForce 1400 on corporate campus"
            fill
            sizes="72vw"
            className="object-contain object-right"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#060709] via-[#060709]/88 via-34% to-transparent to-56% pointer-events-none" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-12 md:px-16 lg:px-20 xl:px-24 pb-10 sm:pb-0 pt-2 sm:py-8 md:py-10 flex flex-col justify-end sm:justify-center items-center sm:items-start text-center sm:text-left">
        <ScrollReveal
          direction="up"
          className="w-full max-w-[340px] sm:max-w-[623px] flex flex-col items-center sm:items-start"
        >
          <h2 className="text-white font-semibold font-montserrat text-[28px] xs:text-[32px] sm:text-[42px] md:text-[52px] leading-tight sm:leading-[1.12] tracking-normal text-center sm:text-left uppercase">
            <span className="block">MAKE FACILITY CLEANING</span>
            <span className="block">MORE FLEXIBLE.</span>
          </h2>

          <p className="text-white text-[13px] xs:text-[14px] sm:text-[16px] lg:text-[17px] font-normal font-montserrat mt-3 sm:mt-4 leading-relaxed max-w-[520px] text-center sm:text-left">
            Take AquaForce® 1400 between suitable cleaning areas with a portable cordless setup.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-3 font-open-sans">
            <span className="font-montserrat font-bold text-[22px] text-white">
              {formattedSale}
            </span>
            <span className="text-[15px] text-[#9CA3AF] line-through">
              {formattedMrp}
            </span>
            <span className="text-[13px] text-[#6EE7D8]">
              · {discountPercent}% OFF
            </span>
          </div>

          <button
            type="button"
            onClick={onBuyNow ?? openModal}
            className="w-full sm:w-auto mt-6 sm:mt-7 inline-flex items-center justify-center gap-2.5 bg-white hover:bg-slate-100 active:bg-slate-200 text-[#0066cc] font-montserrat text-xs sm:text-[13px] font-bold tracking-wider uppercase px-7 sm:px-8 py-3.5 rounded-[6px] shadow-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer group"
          >
            <span>BUY AQUAFORCE® 1400</span>
            <ArrowRight className="w-4 h-4 text-[#0066cc] stroke-[2.5] transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </ScrollReveal>
      </div>
    </section>
  );
}
