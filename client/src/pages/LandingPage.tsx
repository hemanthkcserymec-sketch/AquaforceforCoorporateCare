import React from 'react';
import { Battery, Feather, Wind, ZapOff } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import GigHero from '../components/gig/GigHero';
import SaleTicker from '../components/gig/SaleTicker';
import EngineeredPerformance from '../components/gig/EngineeredPerformance';
import FourSteps from '../components/gig/FourSteps';
import UseCase from '../components/gig/UseCase';
import Testimonials from '../components/gig/Testimonials';
import CTABanner from '../components/gig/CTABanner';
import ScrollReveal, { ScrollRevealStagger, ScrollRevealItem } from '../components/gig/ScrollReveal';
import type { ProductData, ReviewItem, UserProfile } from '../types';

interface LandingPageProps {
  product: ProductData | null;
  reviews: ReviewItem[];
  user: UserProfile | null;
  onBuyNow: () => void;
  onInquireNow: () => void;
}

const STATS = [
  {
    icon: Battery,
    kicker: 'BATTERY',
    value: '3 HRS',
    sub: 'UP TO · CONTINUOUS USE',
  },
  {
    icon: ZapOff,
    kicker: 'PRESSURE',
    value: '1400 PSI',
    sub: 'CLEANING PRESSURE',
  },
  {
    icon: Wind,
    kicker: 'POWER',
    value: '0',
    sub: 'SOCKETS NEEDED',
  },
  {
    icon: Feather,
    kicker: 'PORTABILITY',
    value: '100%',
    sub: 'CORDLESS',
  },
];

export const LandingPage: React.FC<LandingPageProps> = ({
  product,
  user,
  onBuyNow,
  onInquireNow,
}) => {
  const salePrice = product?.sale_price ?? 46189;
  const mrpPrice = product?.mrp ?? 62418;
  const discountPercent = product?.discount_percent ?? 26;
  const applications = product?.applications;

  return (
    <main className="min-h-screen w-full bg-white flex flex-col">
      <Navbar user={user} onBuyNow={onBuyNow} onInquireNow={onInquireNow} />

      <div className="relative z-[2] bg-white lg:shadow-[0_30px_60px_rgba(0,0,0,0.4)]">
        {/* 01 — GIG_Workers 4-Slide Hero Layout */}
        <GigHero
          salePrice={salePrice}
          mrpPrice={mrpPrice}
          discountPercent={discountPercent}
          onInquireNow={onInquireNow}
        />

        {/* Sale Ticker Marquee */}
        <SaleTicker />

        {/* Stats Strip with GIG_Workers ScrollRevealStagger */}
        <section className="bg-[#f8f9fb] border-y border-slate-200/70 py-5 sm:py-7 lg:py-8 w-full">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-8 lg:px-[80px]">
            <ScrollRevealStagger
              className="grid grid-cols-2 lg:grid-cols-4 items-center"
              staggerDelay={0.1}
            >
              {STATS.map((stat, idx) => {
                const Icon = stat.icon;
                const borderClasses =
                  idx === 0
                    ? 'border-r border-b lg:border-b-0 border-slate-200/80'
                    : idx === 1
                    ? 'border-b lg:border-b-0 lg:border-r border-slate-200/80'
                    : idx === 2
                    ? 'border-r border-slate-200/80'
                    : '';
                return (
                  <ScrollRevealItem
                    key={stat.kicker}
                    className={`flex flex-col items-center justify-center text-center px-2.5 sm:px-4 py-3 sm:py-2 ${borderClasses}`}
                  >
                    <div className="h-10 sm:h-12 flex items-center justify-center mb-1 text-[#1F2937]">
                      <Icon className="w-7 h-7 sm:w-8 sm:h-8 stroke-[1.6]" />
                    </div>
                    <span className="font-open-sans text-[9px] sm:text-[10px] font-bold tracking-[0.14em] uppercase text-[#9CA3AF] leading-tight">
                      {stat.kicker}
                    </span>
                    <span className="font-montserrat text-xl sm:text-3xl lg:text-[32px] font-black text-[#111827] my-0.5 tracking-tight leading-tight">
                      {stat.value}
                    </span>
                    <span className="font-open-sans text-[9px] sm:text-[10px] font-bold tracking-[0.14em] uppercase text-[#9CA3AF] leading-tight">
                      {stat.sub}
                    </span>
                  </ScrollRevealItem>
                );
              })}
            </ScrollRevealStagger>
          </div>
        </section>

        {/* 02 — Why AquaForce® 1400? with ScrollReveal */}
        <section className="w-full py-12 px-4 md:p-[80px] bg-white flex flex-col items-start gap-8 md:gap-[40px] overflow-x-hidden">
          <div className="w-full max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-[64px] items-start">
            <ScrollReveal direction="left" className="flex flex-col items-start gap-3 md:gap-[18px]">
              <div className="inline-flex items-center px-[12px] py-[6px] h-[27px] border border-[#005DA6] rounded-[99px] font-open-sans font-bold text-[11px] leading-[15px] uppercase tracking-[0.06em] text-[#111827]">
                WHY AQUAFORCE® 1400?
              </div>

              <h2 className="font-montserrat font-medium text-[28px] md:text-[44px] leading-[1.12] text-[#0F1729]">
                A Smarter Way to Handle Everyday Cleaning.
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.1} className="flex flex-col gap-4">
              <p className="font-open-sans font-normal text-[15px] md:text-[20px] leading-[1.6] text-[#333340]">
                Facility teams move between office entrances, parking areas and outdoor walkways, where access to power sockets or fixed water connections may be limited.
              </p>
              <p className="font-open-sans font-normal text-[15px] md:text-[20px] leading-[1.6] text-[#333340]">
                With AquaForce® 1400, cordless battery power, flexible water intake and the included carry bag help facility teams manage routine cleaning across suitable commercial spaces.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal
            direction="up"
            delay={0.12}
            className="w-full max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-[756fr_500fr] gap-4 md:gap-[24px]"
          >
            <div className="aspect-[1050/720] md:aspect-auto md:h-[440px] rounded-[12px] md:rounded-[16px] overflow-hidden bg-[#F1F5F9]">
              <img
                src="/All%20the%20images/02-why-aquaforce/office-entrance-cleaning.png"
                alt="Technician pressure-washing corporate office entrance walkway"
                className="w-full h-full object-cover object-[center_20%] transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
            <div className="aspect-[1050/840] md:aspect-auto md:h-[440px] rounded-[12px] md:rounded-[16px] overflow-hidden bg-[#F1F5F9]">
              <img
                src="/All%20the%20images/02-why-aquaforce/facility-maintenance.png"
                alt="Facility team vacuuming commercial office corridor"
                className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
          </ScrollReveal>
        </section>

        {/* 03 — Cleaning Flexibility for Busy Facilities (GIG_Workers EngineeredPerformance + Video Player) */}
        <EngineeredPerformance />

        {/* 04 — A Cleaner Home (GIG_Workers FourSteps + Workbench & Stagger) */}
        <FourSteps />

        {/* 05 — Corporate & Facility Care Applications */}
        <UseCase applications={applications} />

        {/* Note: Comparison Table ("Why AquaForce® 1400 for Facility Care?") omitted as requested */}

        {/* 06 — What AquaForce® Users Say (GIG_Workers Animated 3-Col Marquee) */}
        <Testimonials />

        {/* 07 — Bottom CTA Banner */}
        <CTABanner
          salePrice={salePrice}
          mrpPrice={mrpPrice}
          discountPercent={discountPercent}
          onBuyNow={onBuyNow}
        />
      </div>

      <Footer stickyReveal />
    </main>
  );
};
