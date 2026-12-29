import { useState } from "react";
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

  return (
    <section
      id="use-cases"
      className="w-full py-12 px-4 md:py-[72px] md:px-[80px] bg-white flex flex-col items-center gap-8 md:gap-[40px]"
    >
      {/* Section Heading */}
      <div className="w-full max-w-[1100px] flex flex-col items-center text-center gap-3 md:gap-[14px]">
        <p className="font-open-sans font-bold text-[11px] md:text-[12px] leading-[1.2] tracking-[0.06em] uppercase text-[#0066CC]">
          CORPORATE &amp; FACILITY CARE APPLICATIONS
        </p>
        <h2 className="font-montserrat font-medium text-[26px] md:text-[46px] leading-[1.12] text-[#0F1729]">
          One Machine. Multiple Facility Applications.
        </h2>
        <p className="font-open-sans font-normal text-[14px] md:text-[16px] leading-[1.5] text-[#475569]">
          Support routine cleaning across a range of suitable workplace and commercial-property areas.
        </p>
      </div>

      {/* Interactive Selector Card (2222-191 Desktop / 2222-596 Mobile) */}
      <div className="w-full max-w-[1312px] md:p-4 bg-white rounded-[12px]">
        <div className="w-full max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-5 lg:gap-[32px] items-start">
          {/* Tab Selector: 2x3 grid on Mobile/Tablet, Vertical Stack on Desktop */}
          <div
            role="tablist"
            aria-label="Facility applications"
            className="grid grid-cols-2 md:grid-cols-3 lg:flex lg:flex-col gap-2"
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
                  className={`w-full min-h-[52px] lg:h-[72px] px-3.5 lg:px-[20px] py-2 rounded-[8px] lg:rounded-[10px] font-open-sans font-bold text-[12.5px] lg:text-[16px] leading-[1.35] lg:leading-[1.45] text-left transition-colors cursor-pointer flex items-center ${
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

          {/* Right Preview Panel (Selected Application) */}
          <div className="flex flex-col items-start gap-3.5 lg:gap-[16px] w-full">
            <div className="relative w-full h-[230px] sm:h-[340px] lg:h-[464px] rounded-[12px] lg:rounded-[16px] overflow-hidden bg-[#F1F5F9]">
              <Image
                src={currentItem.image}
                alt={currentItem.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 904px"
                className="object-cover object-center transition-all duration-300"
              />
            </div>

            <div className="flex flex-col items-start gap-1.5">
              <h3 className="font-montserrat font-semibold text-[20px] lg:text-[24px] leading-[1.23] text-[#0F1729]">
                {currentItem.title}
              </h3>
              <p className="font-open-sans font-normal text-[14.5px] lg:text-[16px] leading-[1.45] text-[#475569]">
                {currentItem.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
