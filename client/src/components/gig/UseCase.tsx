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
      className="w-full py-12 px-4 md:py-[64px] md:px-[80px] bg-white flex flex-col items-center gap-8 md:gap-[36px]"
    >
      {/* Section Heading */}
      <div className="w-full max-w-[1100px] flex flex-col items-center text-center gap-3.5 md:gap-[16px]">
        <div className="inline-flex items-center px-[14px] py-[6px] border border-[#005DA6] rounded-full font-open-sans font-bold text-[10.5px] md:text-[11px] leading-[15px] uppercase tracking-[0.12em] text-[#111827] bg-transparent">
          CORPORATE &amp; FACILITY CARE APPLICATIONS
        </div>
        <h2 className="font-montserrat font-medium text-[26px] md:text-[42px] leading-[1.12] text-[#0F1729]">
          One Machine. Multiple Facility Applications.
        </h2>
        <p className="font-open-sans font-normal text-[14.5px] md:text-[16px] leading-[1.55] text-[#475569] max-w-[780px]">
          Support routine cleaning across a range of suitable workplace and commercial-property areas.
        </p>
      </div>

      {/* Interactive Selector Card (2222-191 Desktop / 2222-596 Mobile) */}
      <div className="w-full max-w-[1200px] bg-white rounded-[12px]">
        <div className="w-full mx-auto grid grid-cols-1 lg:grid-cols-[310px_minmax(0,700px)] justify-center gap-6 lg:gap-[40px] items-start">
          {/* Tab Selector: 2x3 grid on Mobile/Tablet, Vertical Stack on Desktop */}
          <div
            role="tablist"
            aria-label="Facility applications"
            className="grid grid-cols-2 md:grid-cols-3 lg:flex lg:flex-col gap-2.5 lg:gap-[10px]"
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
                  className={`w-full min-h-[52px] lg:h-[64px] px-3.5 lg:px-[20px] py-2 rounded-[8px] lg:rounded-[10px] font-open-sans font-bold text-[12.5px] lg:text-[15.5px] leading-[1.35] text-left transition-colors cursor-pointer flex items-center ${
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

          {/* Right Preview Panel */}
          <div className="flex flex-col items-start gap-3.5 lg:gap-[16px] w-full">
            <div className="relative w-full aspect-[1050/672] max-h-[450px] rounded-[12px] lg:rounded-[16px] overflow-hidden bg-[#F1F5F9]">
              {items.map((item, idx) => (
                <Image
                  key={item.id}
                  src={item.image}
                  alt={item.title}
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 600px, 700px"
                  className={`object-contain object-center transition-opacity duration-500 ${
                    idx === activeIndex
                      ? "opacity-100 z-10"
                      : "opacity-0 z-0 pointer-events-none"
                  }`}
                />
              ))}
            </div>

            <div className="flex flex-col items-start gap-1.5 w-full min-h-[72px] lg:min-h-[76px]">
              <h3 className="font-montserrat font-semibold text-[19px] lg:text-[23px] leading-[1.22] text-[#0F1729]">
                {currentItem.title}
              </h3>
              <p className="font-open-sans font-normal text-[14px] lg:text-[15.5px] leading-[1.5] text-[#475569]">
                {currentItem.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
