import { useState, useEffect } from "react";
import Image from "./NextImage";
import { ArrowRight } from "lucide-react";
import { useOrderModal } from "../../context/OrderModalContext";
import EmiCodBadges from "./EmiCodBadges";

interface GigHeroProps {
  salePrice?: number;
  mrpPrice?: number;
  discountPercent?: number;
  onInquireNow?: () => void;
}

const TOTAL_SLIDES = 4;

export default function GigHero({
  salePrice = 46189,
  mrpPrice = 62418,
  discountPercent = 26,
  onInquireNow,
}: GigHeroProps) {
  const { openModal } = useOrderModal();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mountedSlides, setMountedSlides] = useState<number[]>([0]);

  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);
  const minSwipeDistance = 40;

  // Stage-mount upcoming slides shortly after initial paint
  useEffect(() => {
    const delay = currentSlide === 0 && mountedSlides.length === 1 ? 600 : 150;
    const timer = setTimeout(() => {
      setMountedSlides((prev) => {
        const next = (currentSlide + 1) % TOTAL_SLIDES;
        return Array.from(new Set([...prev, currentSlide, next, 2, 3]));
      });
    }, delay);
    return () => clearTimeout(timer);
  }, [currentSlide, mountedSlides.length]);

  // Auto-advance slides every 4.5 seconds matching GIG_Workers Hero
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % TOTAL_SLIDES);
    }, 4500);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEndX(null);
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStartX === null || touchEndX === null) return;
    const distance = touchStartX - touchEndX;
    if (distance > minSwipeDistance) {
      setCurrentSlide((prev) => (prev + 1) % TOTAL_SLIDES);
    } else if (distance < -minSwipeDistance) {
      setCurrentSlide((prev) => (prev - 1 + TOTAL_SLIDES) % TOTAL_SLIDES);
    }
  };

  const formattedSale = `₹${salePrice.toLocaleString("en-IN")}`;
  const formattedMrp = `₹${mrpPrice.toLocaleString("en-IN")}`;

  return (
    <section
      id="home"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-[785px] xs:h-[805px] sm:h-[calc(100svh-48px)] md:h-[calc(100dvh-52px)] lg:h-[calc(100vh-56px)] min-h-[760px] sm:min-h-[600px] md:min-h-[640px] lg:min-h-[680px] max-h-[840px] 2xl:max-h-[880px] flex items-center overflow-hidden bg-[#060709] select-none group touch-pan-y"
    >
      {/* ========================================================= */}
      {/* SLIDE 1: Corporate & Facility Care Hero (Banner 1)        */}
      {/* ========================================================= */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ease-in-out bg-[#060709] ${
          currentSlide === 0
            ? "opacity-100 z-10 pointer-events-auto"
            : "opacity-0 z-0 pointer-events-none"
        }`}
      >
        <div className="sm:hidden absolute inset-x-0 top-[62px] z-0 bg-[#060709]">
          <div className="relative w-full aspect-[1170/1026] max-h-[345px] mx-auto">
            <Image
              src="/All%20the%20images/01-hero/corporate-facility-hero.png"
              alt="Corporate facility technician operating AquaForce unit"
              fill
              priority
              sizes="100vw"
              className="object-contain object-center"
            />
            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#060709] via-[#060709]/65 to-transparent pointer-events-none" />
          </div>
        </div>

        <div className="hidden sm:flex justify-end items-end absolute inset-y-0 right-0 w-full z-0 bg-[#060709] pointer-events-none">
          <div
            className="relative h-full max-w-full aspect-[1170/1026]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.85) 14%, black 26%, black 100%)",
              maskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.85) 14%, black 26%, black 100%)",
            }}
          >
            <Image
              src="/All%20the%20images/01-hero/corporate-facility-hero.png"
              alt="Corporate facility technician operating AquaForce unit"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 68vw"
              className="object-contain object-right-bottom"
            />
          </div>
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/55 to-transparent pointer-events-none" />
        </div>
        <div
          className="hidden sm:block absolute inset-0 z-[1] pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(6,7,9,0.98) 0%, rgba(6,7,9,0.9) 34%, rgba(6,7,9,0.35) 54%, transparent 72%)",
          }}
        />

        {/* Mobile Slide 1 Overlay */}
        <div className="sm:hidden relative z-10 w-full h-full flex flex-col justify-end pointer-events-none">
          <div className="w-full bg-gradient-to-t from-[#060709] via-[#060709] via-85% to-transparent pt-6 pb-8 px-5 pointer-events-auto">
            <p className="text-white/90 font-inter text-[10px] font-bold tracking-[0.14em] uppercase mb-1 drop-shadow">
              CORDLESS. POWERFUL. PORTABLE.
            </p>
            <h1 className="text-white font-black text-[26px] xs:text-[30px] leading-[1.06] uppercase drop-shadow">
              CLEAN MORE.
              <br />
              MOVE FREELY.
            </h1>
            <p className="mt-1.5 text-white font-open-sans text-[12.5px] font-semibold leading-snug">
              A portable cleaning solution for offices, commercial spaces and facility-maintenance teams.
            </p>
            <p className="mt-1 text-[#BFC7CF] font-open-sans text-[11.5px] leading-snug">
              From entrances and parking areas to outdoor walkways and suitable equipment, AquaForce® 1400 helps make routine cleaning more convenient.
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <div className="flex items-baseline gap-2 font-open-sans">
                <span className="text-white/70 line-through text-xs font-semibold">
                  {formattedMrp}
                </span>
                <span className="text-white text-[22px] font-black tracking-tight">
                  {formattedSale}
                </span>
              </div>
              <span className="inline-block bg-[#18c49e] font-open-sans text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-xs uppercase tracking-wider shadow-md">
                {discountPercent}% OFF
              </span>
              <span className="font-open-sans text-[11.5px] text-[#6EE7D8]">
                Carry bag included
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 mt-2.5 mb-2 w-full">
              <button
                type="button"
                onClick={openModal}
                className="w-full inline-flex items-center justify-center gap-1.5 bg-[#0066cc] active:bg-[#0052b3] text-white font-montserrat text-[11.5px] font-black tracking-wider uppercase py-2.5 rounded-[6px] shadow-xl shadow-blue-600/40 transition-all active:scale-[0.98] cursor-pointer"
              >
                <span>BUY NOW</span>
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </button>
              <button
                type="button"
                onClick={onInquireNow}
                className="w-full inline-flex items-center justify-center border border-white/70 bg-black/25 backdrop-blur-xs active:border-white text-white active:bg-white/15 font-open-sans text-[11.5px] font-bold tracking-wider uppercase py-2.5 rounded-[6px] transition-all active:scale-[0.98] text-center cursor-pointer"
              >
                INQUIRE NOW
              </button>
            </div>
            <p className="font-open-sans text-[10px] font-bold tracking-[0.06em] uppercase text-[#BFC7CF]">
              NO COST EMI / COD AVAILABLE
            </p>
          </div>
        </div>

        {/* Desktop Slide 1 Left-Aligned Content (Exact Match to Reference Banner 1) */}
        <div className="hidden sm:flex relative z-10 w-full px-6 sm:px-12 lg:px-16 xl:px-20 h-full flex-col justify-center max-w-[760px] pt-8">
          <p className="text-white/95 font-open-sans text-[13px] sm:text-[14px] lg:text-[15px] font-bold tracking-[0.14em] uppercase mb-2.5 drop-shadow">
            CORDLESS. POWERFUL. PORTABLE.
          </p>

          <h1 className="text-white font-montserrat font-extrabold text-[40px] sm:text-[52px] lg:text-[62px] xl:text-[68px] tracking-[-0.015em] leading-[1.04] uppercase drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
            <span className="block sm:whitespace-nowrap">CLEAN MORE.</span>
            <span className="block sm:whitespace-nowrap">MOVE FREELY.</span>
          </h1>

          <p className="mt-3 sm:mt-4 text-white font-open-sans text-[15px] sm:text-[16.5px] lg:text-[18px] leading-[1.42] max-w-[540px] font-semibold drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            A portable cleaning solution for offices, commercial spaces and facility-maintenance teams.
          </p>

          <p className="mt-2.5 text-[#BFC7CF] font-open-sans text-[13.5px] sm:text-[14.5px] lg:text-[15px] leading-[1.48] max-w-[540px]">
            From entrances and parking areas to outdoor walkways and suitable equipment, AquaForce® 1400 helps make routine cleaning more convenient.
          </p>

          <p className="mt-3 font-open-sans font-semibold text-[13.5px] sm:text-[14.5px] text-white">
            AquaForce® 1400 — One System. Multiple Cleaning Jobs.
          </p>

          <div className="mt-3.5 flex flex-wrap items-center gap-3 font-open-sans">
            <span className="text-white/70 line-through text-sm sm:text-base font-semibold drop-shadow">
              {formattedMrp}
            </span>
            <span className="text-white text-2xl sm:text-[28px] font-extrabold tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              {formattedSale}
            </span>
            <span className="bg-[#18c49e] text-slate-950 text-[11px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow">
              {discountPercent}% OFF
            </span>
            <span className="text-[14px] text-[#6EE7D8]">
              Carry bag included
            </span>
          </div>

          <div className="mt-3.5 flex items-center gap-3">
            <button
              type="button"
              onClick={openModal}
              className="inline-flex items-center justify-center gap-2 bg-[#0066cc] hover:bg-[#0052b3] text-white font-montserrat text-xs font-black tracking-wider uppercase w-[166px] h-[44px] rounded-[4px] shadow-xl shadow-blue-600/30 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <span>BUY NOW</span>
              <ArrowRight className="w-3.5 h-3.5 text-white" />
            </button>
            <button
              type="button"
              onClick={onInquireNow}
              className="inline-flex items-center justify-center border border-white/75 hover:border-white text-white hover:bg-white/15 bg-black/40 backdrop-blur-xs font-montserrat text-xs font-black tracking-wider uppercase w-[166px] h-[44px] rounded-[4px] transition-all active:scale-[0.98] drop-shadow cursor-pointer"
            >
              INQUIRE NOW
            </button>
          </div>

          <p className="mt-3 font-open-sans font-bold text-[10.5px] tracking-[0.06em] uppercase text-[#BFC7CF]">
            NO COST EMI / COD AVAILABLE
          </p>
        </div>
      </div>

      {/* ========================================================= */}
      {/* SLIDE 2: Promotional Launch Offer Banner (26% OFF)        */}
      {/* ========================================================= */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
          currentSlide === 1
            ? "opacity-100 z-10 pointer-events-auto"
            : "opacity-0 z-0 pointer-events-none"
        }`}
      >
        <div className="sm:hidden absolute inset-0 z-0">
          {(mountedSlides.includes(1) || currentSlide === 1) && (
            <Image
              src="/images/hero-promo-mobile.webp"
              alt="AquaForce 1400 Promotional Launch Offer 26% OFF"
              fill
              sizes="100vw"
              className="object-cover object-[center_20%]"
            />
          )}
        </div>

        <div className="hidden sm:block absolute inset-0 z-0 bg-[#050d1a]">
          {(mountedSlides.includes(1) || currentSlide === 1) && (
            <Image
              src="/images/hero-promo-desktop.webp"
              alt="AquaForce 1400 Promotional Launch Offer 26% OFF"
              fill
              sizes="100vw"
              className="object-cover object-right"
            />
          )}
          <div className="absolute inset-y-0 left-0 w-full sm:w-[72%] lg:w-[60%] bg-gradient-to-r from-slate-950/90 via-slate-950/65 via-65% to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-slate-950/70 via-slate-950/20 to-transparent pointer-events-none" />
        </div>

        {/* Mobile Slide 2 Overlay */}
        <div className="sm:hidden relative z-10 w-full h-full flex flex-col justify-end pointer-events-none">
          <div className="w-full bg-gradient-to-t from-slate-950 via-slate-950/85 via-50% to-transparent pt-12 pb-7 px-4 xs:px-5 pointer-events-auto">
            <div className="inline-block bg-[#e53e3e] text-white font-inter text-[9.5px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-[3px] shadow-sm mb-1.5 w-fit">
              PROMOTIONAL LAUNCH OFFER
            </div>

            <p className="text-white font-inter font-semibold text-base xs:text-lg drop-shadow">
              Get AQUAFORCE 1400 at
            </p>

            <h2 className="font-inter text-4xl xs:text-5xl font-black tracking-tight leading-none my-1 bg-gradient-to-b from-white via-[#f0f6ff] to-[#cfe2fe] bg-clip-text text-transparent drop-shadow-md">
              {discountPercent}% OFF
            </h2>

            <div className="text-white font-inter text-xs font-bold flex items-center gap-2 mt-1 drop-shadow">
              <span className="text-white/70 font-normal">
                MRP: <span className="line-through">{formattedMrp}</span>
              </span>
              <span className="text-white font-extrabold ml-1">
                Offer Price: {formattedSale}
              </span>
            </div>

            <div className="mt-2.5">
              <EmiCodBadges />
            </div>

            <div className="grid grid-cols-2 gap-2 mt-3 mb-4 w-full">
              <button
                type="button"
                onClick={openModal}
                className="w-full inline-flex items-center justify-center gap-1.5 bg-[#0066cc] active:bg-[#0052b3] text-white font-montserrat text-[11.5px] font-black tracking-wider uppercase py-3 rounded-[6px] shadow-xl shadow-blue-600/30 transition-all active:scale-[0.98] cursor-pointer"
              >
                <span>BUY NOW</span>
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </button>
              <button
                type="button"
                onClick={onInquireNow}
                className="w-full inline-flex items-center justify-center border border-white/70 bg-black/25 backdrop-blur-xs active:border-white text-white active:bg-white/15 font-open-sans text-[11.5px] font-bold tracking-wider uppercase py-3 rounded-[6px] transition-all active:scale-[0.98] drop-shadow text-center cursor-pointer"
              >
                INQUIRE NOW
              </button>
            </div>

            <p className="text-white/70 font-inter text-[10.5px] mt-1.5 text-center drop-shadow">
              Limited-period promotional offer.
            </p>
          </div>
        </div>

        {/* Desktop Slide 2 Left Content */}
        <div className="hidden sm:flex relative z-10 w-full px-6 sm:px-12 lg:px-16 xl:px-20 pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 h-full flex-col justify-center">
          <div className="max-w-[560px] lg:max-w-[640px] xl:max-w-[700px]">
            <div className="inline-block bg-[#e53e3e] text-white font-inter text-xs sm:text-[13px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-[4px] shadow-lg mb-3.5 w-fit drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              PROMOTIONAL LAUNCH OFFER
            </div>

            <p className="text-white font-inter font-bold text-xl sm:text-2xl lg:text-[32px] leading-[1.2] drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
              Get AQUAFORCE 1400 at
            </p>

            <h2 className="font-inter text-6xl sm:text-8xl lg:text-[104px] xl:text-[120px] font-black tracking-tight leading-none my-2 text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]">
              {discountPercent}% OFF
            </h2>

            <div className="text-white font-inter text-base sm:text-lg font-bold flex items-center gap-2 mt-3 drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
              <span className="text-white/80 font-normal">
                MRP: <span className="line-through">{formattedMrp}</span>
              </span>
              <span className="text-white font-extrabold ml-1 text-lg sm:text-xl">
                Offer Price: {formattedSale}
              </span>
            </div>

            <div className="mt-4 sm:mt-5">
              <EmiCodBadges />
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-6 sm:mt-7">
              <button
                type="button"
                onClick={openModal}
                className="inline-flex items-center gap-2 bg-[#0066cc] hover:bg-[#0052b3] text-white font-montserrat text-xs sm:text-sm font-black tracking-wider uppercase px-7 py-3.5 rounded-[4px] shadow-xl shadow-blue-600/30 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <span>BUY NOW</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
              <button
                type="button"
                onClick={onInquireNow}
                className="inline-flex items-center border border-white/60 hover:border-white text-white hover:bg-white/15 bg-black/20 backdrop-blur-xs font-open-sans text-xs sm:text-sm font-black tracking-wider uppercase px-6 sm:px-7 py-3.5 rounded-[4px] transition-all active:scale-[0.98] drop-shadow cursor-pointer"
              >
                INQUIRE NOW
              </button>
            </div>

            <p className="text-white/85 font-inter text-xs mt-3 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
              Limited-period promotional offer.
            </p>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* SLIDE 3: Complete Outdoor Cleaning (Uploaded Banner 3)    */}
      {/* ========================================================= */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ease-in-out bg-[#060709] ${
          currentSlide === 2
            ? "opacity-100 z-10 pointer-events-auto"
            : "opacity-0 z-0 pointer-events-none"
        }`}
      >
        <div className="sm:hidden absolute inset-x-0 top-[62px] z-0 bg-[#060709]">
          <div className="relative w-full aspect-[1170/1026] max-h-[345px] mx-auto">
            {(mountedSlides.includes(2) || currentSlide === 2) && (
              <Image
                src="/All%20the%20images/01-hero/corporate-outdoor-cleaning-hero.png"
                alt="AquaForce 1400 Complete Outdoor Cleaning for Facilities"
                fill
                sizes="100vw"
                className="object-contain object-center"
              />
            )}
            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#060709] via-[#060709]/65 to-transparent pointer-events-none" />
          </div>
        </div>

        <div className="hidden sm:flex justify-end items-end absolute inset-y-0 right-0 w-full z-0 bg-[#060709] pointer-events-none">
          <div
            className="relative h-full max-w-full aspect-[1170/1026]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.85) 14%, black 26%, black 100%)",
              maskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.85) 14%, black 26%, black 100%)",
            }}
          >
            {(mountedSlides.includes(2) || currentSlide === 2) && (
              <Image
                src="/All%20the%20images/01-hero/corporate-outdoor-cleaning-hero.png"
                alt="AquaForce 1400 Complete Outdoor Cleaning"
                fill
                sizes="(max-width: 1024px) 90vw, 68vw"
                className="object-contain object-right-bottom"
              />
            )}
          </div>
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/55 to-transparent pointer-events-none" />
        </div>
        <div
          className="hidden sm:block absolute inset-0 z-[1] pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(6,7,9,0.98) 0%, rgba(6,7,9,0.9) 32%, rgba(6,7,9,0.32) 54%, transparent 70%)",
          }}
        />

        {/* Mobile Slide 3 Overlay */}
        <div className="sm:hidden relative z-10 w-full h-full flex flex-col justify-end pointer-events-none">
          <div className="w-full bg-gradient-to-t from-[#060709] via-[#060709] via-85% to-transparent pt-6 pb-8 px-5 pointer-events-auto">
            <p className="text-white/85 font-inter text-[10px] font-bold tracking-[0.14em] uppercase mb-1 drop-shadow">
              POWERFUL. PORTABLE. VERSATILE.
            </p>
            <h2 className="text-white font-black text-[24px] xs:text-[27px] leading-[1.08] uppercase drop-shadow">
              COMPLETE
              <br />
              OUTDOOR CLEANING
              <br />
              <span className="text-[#BFC7CF]">FOR YOUR HOME.</span>
            </h2>
            <p className="mt-1.5 text-[#CBD5E1] font-open-sans text-[12px] xs:text-[12.5px] leading-snug">
              Remove dirt, dust and tough stains from driveways, patios, walls and more with AquaForce 1400 PSI TECH.
            </p>

            <div className="mt-2 flex items-center gap-2.5">
              <div className="flex items-baseline gap-2 font-open-sans">
                <span className="text-white/70 line-through text-xs font-semibold">
                  {formattedMrp}
                </span>
                <span className="text-white text-[22px] xs:text-2xl font-black tracking-tight">
                  {formattedSale}
                </span>
              </div>
              <span className="inline-block bg-[#18c49e] font-open-sans text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-xs uppercase tracking-wider shadow-md">
                {discountPercent}% OFF
              </span>
            </div>

            <div className="mt-2">
              <EmiCodBadges />
            </div>

            <div className="grid grid-cols-2 gap-2.5 mt-2.5 mb-1.5 w-full">
              <button
                type="button"
                onClick={openModal}
                className="w-full inline-flex items-center justify-center gap-1.5 bg-[#0066cc] active:bg-[#0052b3] text-white font-montserrat text-[11.5px] font-black tracking-wider uppercase py-2.5 rounded-[6px] shadow-xl shadow-blue-600/40 transition-all active:scale-[0.98] cursor-pointer"
              >
                <span>BUY NOW</span>
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </button>
              <button
                type="button"
                onClick={onInquireNow}
                className="w-full inline-flex items-center justify-center border border-white/70 bg-black/25 backdrop-blur-xs active:border-white text-white active:bg-white/15 font-open-sans text-[11.5px] font-bold tracking-wider uppercase py-2.5 rounded-[6px] transition-all active:scale-[0.98] text-center cursor-pointer"
              >
                INQUIRE NOW
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Slide 3 Left-Aligned Content (Exact Match to Reference Banner 3) */}
        <div className="hidden sm:flex relative z-10 w-full px-6 sm:px-12 lg:px-16 xl:px-20 h-full flex-col justify-center max-w-[740px] pt-6">
          <p className="text-white/95 font-open-sans text-[12px] sm:text-[13px] font-bold tracking-[0.14em] uppercase mb-2.5 drop-shadow">
            POWERFUL. PORTABLE. VERSATILE.
          </p>

          <h2 className="text-white font-montserrat font-extrabold text-[34px] sm:text-[42px] lg:text-[48px] xl:text-[52px] tracking-[-0.015em] leading-[1.06] uppercase drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
            <span className="block">COMPLETE</span>
            <span className="block sm:whitespace-nowrap">OUTDOOR CLEANING</span>
            <span className="block text-[#BFC7CF] sm:whitespace-nowrap">FOR YOUR HOME.</span>
          </h2>

          <p className="mt-3 text-white/90 font-open-sans text-[14px] sm:text-[15px] leading-[1.48] max-w-[460px] font-normal drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            Remove dirt, dust and tough stains from driveways, patios, walls and more with AquaForce 1400 PSI TECH.
          </p>

          <p className="mt-3 font-open-sans text-[11px] font-bold tracking-[0.08em] uppercase text-white/85">
            NO COST EMI &nbsp;/&nbsp; COD AVAILABLE
          </p>

          <div className="mt-3.5 flex items-center gap-2.5 font-open-sans">
            <span className="text-white/70 line-through text-xs sm:text-sm font-semibold drop-shadow">
              {formattedMrp}
            </span>
            <span className="text-white text-xl sm:text-2xl font-black tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              {formattedSale}
            </span>
            <span className="bg-[#18c49e] text-slate-950 text-[10.5px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow">
              {discountPercent}% OFF
            </span>
          </div>

          <div className="mt-3.5 flex items-center gap-3">
            <button
              type="button"
              onClick={openModal}
              className="inline-flex items-center gap-2 bg-[#0066cc] hover:bg-[#0052b3] text-white font-montserrat text-xs font-black tracking-wider uppercase px-5 sm:px-6 py-2.5 rounded-[4px] shadow-xl shadow-blue-600/30 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <span>BUY NOW</span>
              <ArrowRight className="w-3.5 h-3.5 text-white" />
            </button>
            <button
              type="button"
              onClick={onInquireNow}
              className="inline-flex items-center border border-white/80 hover:border-white text-white hover:bg-white/15 bg-black/40 backdrop-blur-xs font-open-sans text-xs font-black tracking-wider uppercase px-5 sm:px-6 py-2.5 rounded-[4px] transition-all active:scale-[0.98] drop-shadow cursor-pointer"
            >
              INQUIRE NOW
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* SLIDE 4: Clean More. Move Freely. (Uploaded Banner 4)    */}
      {/* ========================================================= */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ease-in-out bg-[#060709] ${
          currentSlide === 3
            ? "opacity-100 z-10 pointer-events-auto"
            : "opacity-0 z-0 pointer-events-none"
        }`}
      >
        <div className="sm:hidden absolute inset-x-0 top-[62px] z-0 bg-[#060709]">
          <div className="relative w-full aspect-[1170/1026] max-h-[345px] mx-auto">
            {(mountedSlides.includes(3) || currentSlide === 3) && (
              <Image
                src="/All%20the%20images/01-hero/corporate-office-glass-cleaning-hero.png"
                alt="AquaForce 1400 Clean More Move Freely Glass Facade Cleaning"
                fill
                sizes="100vw"
                className="object-contain object-center"
              />
            )}
            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#060709] via-[#060709]/65 to-transparent pointer-events-none" />
          </div>
        </div>

        <div className="hidden sm:flex justify-end items-end absolute inset-y-0 right-0 w-full z-0 bg-[#060709] pointer-events-none">
          <div
            className="relative h-full max-w-full aspect-[1170/1026]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.85) 14%, black 26%, black 100%)",
              maskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.85) 14%, black 26%, black 100%)",
            }}
          >
            {(mountedSlides.includes(3) || currentSlide === 3) && (
              <Image
                src="/All%20the%20images/01-hero/corporate-office-glass-cleaning-hero.png"
                alt="AquaForce 1400 Take Cleaning Anywhere Glass Facade Cleaning"
                fill
                sizes="(max-width: 1024px) 90vw, 68vw"
                className="object-contain object-right-bottom"
              />
            )}
          </div>
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/55 to-transparent pointer-events-none" />
        </div>
        <div
          className="hidden sm:block absolute inset-0 z-[1] pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(6,7,9,0.98) 0%, rgba(6,7,9,0.92) 34%, rgba(6,7,9,0.34) 56%, transparent 72%)",
          }}
        />

        {/* Mobile Slide 4 Overlay */}
        <div className="sm:hidden relative z-10 w-full h-full flex flex-col justify-end pointer-events-none">
          <div className="w-full bg-gradient-to-t from-[#060709] via-[#060709] via-85% to-transparent pt-6 pb-8 px-5 pointer-events-auto">
            <p className="text-white/90 font-inter text-[10px] font-bold tracking-[0.14em] uppercase mb-1 drop-shadow">
              FREEDOM TO CLEAN. POWER TO PERFORM.
            </p>
            <h2 className="text-white font-black text-[25px] xs:text-[28px] leading-[1.06] uppercase drop-shadow">
              TAKE CLEANING
              <br />
              ANYWHERE.
            </h2>
            <p className="mt-1.5 text-white font-open-sans text-[12.5px] font-semibold leading-snug">
              No complicated setup. No unnecessary limitations. Just a convenient cleaning solution that moves with your work.
            </p>
            <p className="mt-1 text-[#BFC7CF] font-open-sans text-[11.5px] leading-snug">
              Designed for professional cleaning applications, AquaForce® 1400 makes maintaining offices, commercial spaces, entrances, and outdoor areas easier.
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <div className="flex items-baseline gap-2 font-open-sans">
                <span className="text-white/70 line-through text-xs font-semibold">
                  {formattedMrp}
                </span>
                <span className="text-white text-[22px] font-black tracking-tight">
                  {formattedSale}
                </span>
              </div>
              <span className="inline-block bg-[#18c49e] font-open-sans text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-xs uppercase tracking-wider shadow-md">
                {discountPercent}% OFF
              </span>
              <span className="font-open-sans text-[11.5px] text-[#6EE7D8]">
                Carry bag included
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 mt-2.5 mb-2 w-full">
              <button
                type="button"
                onClick={openModal}
                className="w-full inline-flex items-center justify-center gap-1.5 bg-[#0066cc] active:bg-[#0052b3] text-white font-montserrat text-[11.5px] font-black tracking-wider uppercase py-2.5 rounded-[6px] shadow-xl shadow-blue-600/40 transition-all active:scale-[0.98] cursor-pointer"
              >
                <span>BUY NOW</span>
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </button>
              <button
                type="button"
                onClick={onInquireNow}
                className="w-full inline-flex items-center justify-center border border-white/70 bg-black/25 backdrop-blur-xs active:border-white text-white active:bg-white/15 font-open-sans text-[11.5px] font-bold tracking-wider uppercase py-2.5 rounded-[6px] transition-all active:scale-[0.98] text-center cursor-pointer"
              >
                INQUIRE NOW
              </button>
            </div>
            <p className="font-open-sans text-[10px] font-bold tracking-[0.06em] uppercase text-[#BFC7CF]">
              NO COST EMI / COD AVAILABLE
            </p>
          </div>
        </div>

        {/* Desktop Slide 4 Left-Aligned Content (Exact Match to Reference Banner 4) */}
        <div className="hidden sm:flex relative z-10 w-full px-6 sm:px-12 lg:px-16 xl:px-20 h-full flex-col justify-center max-w-[760px] pt-8">
          <p className="text-white/95 font-open-sans text-[13px] sm:text-[14px] lg:text-[15px] font-bold tracking-[0.14em] uppercase mb-2.5 drop-shadow">
            FREEDOM TO CLEAN. POWER TO PERFORM.
          </p>

          <h2 className="text-white font-montserrat font-extrabold text-[40px] sm:text-[52px] lg:text-[62px] xl:text-[68px] tracking-[-0.015em] leading-[1.04] uppercase drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
            <span className="block sm:whitespace-nowrap">TAKE CLEANING</span>
            <span className="block">ANYWHERE.</span>
          </h2>

          <p className="mt-3 sm:mt-4 text-white font-open-sans text-[15px] sm:text-[16.5px] lg:text-[18px] leading-[1.42] max-w-[540px] font-semibold drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            No complicated setup. No unnecessary limitations. Just a convenient cleaning solution that moves with your work.
          </p>

          <p className="mt-2.5 text-[#BFC7CF] font-open-sans text-[13.5px] sm:text-[14.5px] lg:text-[15px] leading-[1.48] max-w-[540px]">
            Designed for professional cleaning applications, AquaForce® 1400 makes maintaining offices, commercial spaces, entrances, and outdoor areas easier.
          </p>

          <p className="mt-3 font-open-sans font-semibold text-[13.5px] sm:text-[14.5px] text-white">
            AquaForce® 1400 — One System. Multiple Cleaning Jobs.
          </p>

          <div className="mt-3.5 flex flex-wrap items-center gap-3 font-open-sans">
            <span className="text-white/70 line-through text-sm sm:text-base font-semibold drop-shadow">
              {formattedMrp}
            </span>
            <span className="text-white text-2xl sm:text-[28px] font-extrabold tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              {formattedSale}
            </span>
            <span className="bg-[#18c49e] text-slate-950 text-[11px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow">
              {discountPercent}% OFF
            </span>
            <span className="text-[14px] text-[#6EE7D8]">
              Carry bag included
            </span>
          </div>

          <div className="mt-3.5 flex items-center gap-3">
            <button
              type="button"
              onClick={openModal}
              className="inline-flex items-center justify-center gap-2 bg-[#0066cc] hover:bg-[#0052b3] text-white font-montserrat text-xs font-black tracking-wider uppercase w-[166px] h-[44px] rounded-[4px] shadow-xl shadow-blue-600/30 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <span>BUY NOW</span>
              <ArrowRight className="w-3.5 h-3.5 text-white" />
            </button>
            <button
              type="button"
              onClick={onInquireNow}
              className="inline-flex items-center justify-center border border-white/75 hover:border-white text-white hover:bg-white/15 bg-black/40 backdrop-blur-xs font-montserrat text-xs font-black tracking-wider uppercase w-[166px] h-[44px] rounded-[4px] transition-all active:scale-[0.98] drop-shadow cursor-pointer"
            >
              INQUIRE NOW
            </button>
          </div>

          <p className="mt-3 font-open-sans font-bold text-[10.5px] tracking-[0.06em] uppercase text-[#BFC7CF]">
            NO COST EMI / COD AVAILABLE
          </p>
        </div>
      </div>

      {/* ========================================================= */}
      {/* Carousel Indicators (4 Slides)                            */}
      {/* ========================================================= */}
      <div className="absolute bottom-1 sm:bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 sm:gap-2">
        {[0, 1, 2, 3].map((idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrentSlide(idx)}
            className="p-1.5 cursor-pointer focus:outline-none"
            aria-label={`Go to Slide ${idx + 1}`}
          >
            <div
              className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                currentSlide === idx
                  ? "w-7 sm:w-8 bg-white"
                  : "w-1.5 sm:w-2 bg-white/40 hover:bg-white/70"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
