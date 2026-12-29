import { useEffect, useState } from "react";
import Image from "./NextImage";
import type { CorporateApplication } from "../../types";

const DEFAULT_FACILITY_USE_CASES = [
  {
    id: "office-entrances",
    title: "Office Entrances",
    description:
      "Clean suitable entrance flooring, steps and outdoor approach areas.",
    image: "/All%20the%20images/05-facility-applications/01-office-entrances.png",
  },
  {
    id: "parking-areas",
    title: "Parking Areas",
    description:
      "Wash dust, grime and tyre marks across suitable basement and outdoor parking bays without trailing power cords.",
    image: "/All%20the%20images/05-facility-applications/02-parking-areas.png",
  },
  {
    id: "walkways-courtyards",
    title: "Walkways & Courtyards",
    description:
      "Maintain stone pathways, courtyards and landscaped corporate plazas cleanly between facility shifts.",
    image: "/All%20the%20images/05-facility-applications/03-walkways-and-courtyards.png",
  },
  {
    id: "commercial-buildings",
    title: "Commercial Buildings",
    description:
      "Clean building perimeters, loading docks and exterior service corridors using one portable cordless system.",
    image: "/All%20the%20images/05-facility-applications/04-commercial-buildings.png",
  },
  {
    id: "facility-maintenance-teams",
    title: "Facility & Maintenance Teams",
    description:
      "Move effortlessly between multi-zone maintenance tasks with battery-powered operation and flexible bucket intake.",
    image:
      "/All%20the%20images/05-facility-applications/05-facility-and-maintenance-teams.png",
  },
  {
    id: "outdoor-furniture-fixtures",
    title: "Outdoor Furniture & Fixtures",
    description:
      "Rinse outdoor campus seating, planters, perimeter fixtures and metal railings with controlled spray pressure.",
    image:
      "/All%20the%20images/05-facility-applications/06-outdoor-furniture-and-fixtures.png",
  },
];

interface UseCaseProps {
  applications?: CorporateApplication[];
}

export default function UseCase({ applications }: UseCaseProps) {
  const items =
    applications && applications.length > 0
      ? applications.map((app, index) => ({
          id: app.id,
          title: app.title,
          description: app.description,
          image: DEFAULT_FACILITY_USE_CASES[index]?.image || app.image,
        }))
      : DEFAULT_FACILITY_USE_CASES;

  const [activeIndex, setActiveIndex] = useState(0);
  const currentItem = items[activeIndex] || items[0];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [activeIndex, items.length]);

  return (
    <section
      id="use-cases"
      className="w-full py-9 px-4 md:py-[24px] [@media(min-height:800px)]:md:py-[36px] md:px-[60px] xl:px-[80px] bg-white flex flex-col items-center gap-4 md:gap-[14px] [@media(min-height:800px)]:md:gap-[20px]"
    >
      {/* Section Heading */}
      <div className="w-full max-w-[1100px] flex flex-col items-center text-center gap-1.5 md:gap-[4px]">
        <p className="font-open-sans font-bold text-[11px] md:text-[12px] leading-[1.2] tracking-[0.06em] uppercase text-[#0066CC]">
          CORPORATE &amp; FACILITY CARE APPLICATIONS
        </p>
        <h2 className="font-montserrat font-medium text-[25px] md:text-[36px] [@media(min-height:800px)]:md:text-[40px] leading-[1.12] text-[#0F1729]">
          One Machine. Multiple Facility Applications.
        </h2>
        <p className="font-open-sans font-normal text-[13.5px] md:text-[14.5px] leading-[1.4] text-[#475569]">
          Support routine cleaning across a range of suitable workplace and commercial-property areas.
        </p>
      </div>

      {/* Interactive Selector Card (2222-191 Desktop / 2222-596 Mobile) */}
      <div className="w-full max-w-[1160px] bg-white rounded-[12px]">
        <div className="w-full mx-auto grid grid-cols-1 lg:grid-cols-[260px_minmax(0,580px)] [@media(min-width:1280px)_and_(min-height:800px)]:grid-cols-[280px_minmax(0,720px)] justify-center gap-4 lg:gap-[28px] items-start">
          {/* Tab Selector: 2x3 grid on Mobile/Tablet, Vertical Stack on Desktop */}
          <div
            role="tablist"
            aria-label="Facility applications"
            className="grid grid-cols-2 md:grid-cols-3 lg:flex lg:flex-col gap-2 lg:gap-[7px]"
          >
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full min-h-[48px] lg:h-[56px] [@media(min-width:1280px)_and_(min-height:800px)]:h-[70px] px-3 lg:px-[18px] py-1.5 rounded-[8px] lg:rounded-[10px] font-open-sans font-bold text-[12.5px] lg:text-[15px] leading-[1.3] text-left transition-colors cursor-pointer flex items-center ${
                    isActive
                      ? "bg-[#0066CC] text-white"
                      : "bg-[#F3F6FA] hover:bg-[#E5EDF7] text-[#0F1729]"
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>

          {/* Right Preview Panel (Balanced width so full image + text below remain completely in view) */}
          <div className="flex flex-col items-start gap-2 lg:gap-[8px] w-full">
            <div className="relative w-full sm:max-w-[540px] lg:max-w-[580px] [@media(min-width:1280px)_and_(min-height:800px)]:max-w-[720px] aspect-[1050/672] rounded-[12px] lg:rounded-[16px] overflow-hidden bg-[#F1F5F9]">
              {items.map((item, idx) => (
                <Image
                  key={item.id}
                  src={item.image}
                  alt={item.title}
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 540px, 720px"
                  className={`object-contain object-center transition-opacity duration-500 ${
                    idx === activeIndex
                      ? "opacity-100 z-10"
                      : "opacity-0 z-0 pointer-events-none"
                  }`}
                />
              ))}
            </div>

            <div className="flex flex-col items-start gap-1 w-full min-h-[68px] lg:min-h-[70px]">
              <h3 className="font-montserrat font-semibold text-[18px] lg:text-[21px] leading-[1.2] text-[#0F1729]">
                {currentItem.title}
              </h3>
              <p className="font-open-sans font-normal text-[13.5px] lg:text-[15px] leading-[1.4] text-[#475569]">
                {currentItem.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
