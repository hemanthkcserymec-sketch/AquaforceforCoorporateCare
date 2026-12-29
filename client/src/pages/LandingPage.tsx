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
import type { ProductData, ReviewItem, UserProfile } from '../types';

interface LandingPageProps {
  product: ProductData | null;
  reviews: ReviewItem[];
  user: UserProfile | null;
  onBuyNow: () => void;
  onInquireNow: () => void;
}

const DESKTOP_STATS = [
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

const MOBILE_SPECS = [
  { kicker: 'PRESSURE', value: '1400 PSI', sub: 'Up to' },
  { kicker: 'OPERATION', value: 'Cordless', sub: 'Battery powered' },
  { kicker: 'RUNTIME', value: 'Up to 3 hrs', sub: 'Continuous use' },
  { kicker: 'PORTABILITY', value: 'Carry bag', sub: 'Included' },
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
    <div className="min-h-screen w-full bg-white flex flex-col">
      <Navbar user={user} onBuyNow={onBuyNow} onInquireNow={onInquireNow} />

      <main className="relative z-10 w-full bg-white">
        {/* 01 — Hero Section (Flow 3 Desktop 2222-191 & Mobile 2222-596) */}
        <GigHero
          salePrice={salePrice}
          mrpPrice={mrpPrice}
          discountPercent={discountPercent}
          onInquireNow={onInquireNow}
        />

        {/* Desktop Red Marquee Strip (Hidden on Mobile per 2222-596) */}
        <SaleTicker />

        {/* Spec Strip: Desktop 4-col bar / Mobile 2x2 white bordered cards */}
        <section aria-label="Key Specifications" className="w-full">
          {/* Desktop Spec Strip */}
          <div className="hidden md:flex w-full h-[197px] px-8 lg:px-[80px] py-[32px] bg-[#F8F8F8] flex-row justify-center items-center gap-12 lg:gap-[88px]">
            {DESKTOP_STATS.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <React.Fragment key={stat.kicker}>
                  {idx > 0 && <div className="w-[1px] h-[64px] bg-[#E5E7EB] shrink-0" />}
                  <div className="flex flex-col items-center gap-[10px]">
                    <div className="w-[36px] h-[36px] flex items-center justify-center text-[#1F2937]">
                      <Icon className="w-[26px] h-[26px] stroke-[1.6]" />
                    </div>
                    <span className="font-open-sans font-semibold text-[10px] leading-[14px] tracking-[0.04em] uppercase text-[#9CA3AF]">
                      {stat.kicker}
                    </span>
                    <span className="font-montserrat font-extrabold text-[28px] lg:text-[32px] leading-[39px] text-[#111827] whitespace-nowrap">
                      {stat.value}
                    </span>
                    <span className="font-open-sans font-semibold text-[10px] leading-[14px] uppercase text-[#9CA3AF] text-center whitespace-nowrap">
                      {stat.sub}
                    </span>
                  </div>
                </React.Fragment>
              );
            })}
          </div>

          {/* Mobile 2x2 Spec Grid (2222-596) */}
          <div className="md:hidden w-full bg-[#F4F7FB] px-4 py-6 grid grid-cols-2 gap-3">
            {MOBILE_SPECS.map((item) => (
              <div
                key={item.kicker}
                className="bg-white border border-[#E2E8F0] rounded-[12px] p-4 flex flex-col items-start gap-1"
              >
                <span className="font-open-sans font-bold text-[10px] leading-[14px] tracking-[0.06em] uppercase text-[#0066CC]">
                  {item.kicker}
                </span>
                <span className="font-montserrat font-extrabold text-[20px] leading-[1.25] text-[#0F1729]">
                  {item.value}
                </span>
                <span className="font-open-sans font-normal text-[12px] leading-[1.3] text-[#475569]">
                  {item.sub}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 02 — Why AquaForce® 1400? */}
        <section className="w-full py-12 px-4 md:p-[80px] bg-white flex flex-col items-start gap-8 md:gap-[40px]">
          <div className="w-full max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-[64px] items-start">
            <div className="flex flex-col items-start gap-3 md:gap-[18px]">
              {/* Eyebrow: Plain blue uppercase on Mobile (2222-596), Pill border on Desktop (2222-191) */}
              <span className="md:hidden font-open-sans font-bold text-[11px] leading-[15px] tracking-[0.08em] uppercase text-[#0066CC]">
                WHY AQUAFORCE® 1400?
              </span>
              <div className="hidden md:inline-flex items-center px-[12px] py-[6px] h-[27px] border border-[#005DA6] rounded-[99px] font-open-sans font-bold text-[11px] leading-[15px] uppercase tracking-[0.06em] text-[#111827]">
                WHY AQUAFORCE® 1400?
              </div>

              <h2 className="font-montserrat font-medium text-[28px] md:text-[44px] leading-[1.12] text-[#0F1729]">
                A Smarter Way to Handle Everyday Cleaning.
              </h2>
            </div>

            <div className="flex flex-col gap-4">
              <p className="font-open-sans font-normal text-[15px] md:text-[20px] leading-[1.6] text-[#333340]">
                Facility teams move between office entrances, parking areas and outdoor walkways, where access to power sockets or fixed water connections may be limited.
              </p>
              <p className="font-open-sans font-normal text-[15px] md:text-[20px] leading-[1.6] text-[#333340]">
                With AquaForce® 1400, cordless battery power, flexible water intake and the included carry bag help facility teams manage routine cleaning across suitable commercial spaces.
              </p>
            </div>
          </div>

          <div className="w-full max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-[756fr_500fr] gap-4 md:gap-[24px]">
            <div className="h-[220px] sm:h-[320px] md:h-[440px] rounded-[12px] md:rounded-[16px] overflow-hidden bg-[#F1F5F9]">
              <img
                src="/All%20the%20images/02-why-aquaforce/office-entrance-cleaning.png"
                alt="Technician pressure-washing corporate office entrance walkway"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="h-[220px] sm:h-[320px] md:h-[440px] rounded-[12px] md:rounded-[16px] overflow-hidden bg-[#F1F5F9]">
              <img
                src="/All%20the%20images/02-why-aquaforce/facility-maintenance.png"
                alt="Facility team vacuuming commercial office corridor"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </section>

        {/* 03 — Key Features (Cleaning Flexibility for Busy Facilities) */}
        <EngineeredPerformance />

        {/* 04 — How It Works (4 STEPS TO A Cleaner Home / Mobile 2222-596) */}
        <FourSteps />

        {/* 05 — Corporate & Facility Care Applications */}
        <UseCase applications={applications} />

        {/* Note: Comparison Table ("Why AquaForce® 1400 for Facility Care?") omitted as requested */}

        {/* 06 — Testimonials (What AquaForce® Users Say) */}
        <Testimonials />

        {/* 07 — Bottom CTA Banner */}
        <CTABanner
          salePrice={salePrice}
          mrpPrice={mrpPrice}
          discountPercent={discountPercent}
          onBuyNow={onBuyNow}
        />
      </main>

      <Footer />
    </div>
  );
};
