import { useOrderModal } from "../../context/OrderModalContext";

export default function SaleTicker() {
  const { openModal } = useOrderModal();

  const items = Array(12).fill("SALE 26% OFF");

  return (
    <div
      onClick={openModal}
      className="hidden md:block relative w-full bg-[#E52626] overflow-hidden cursor-pointer select-none h-[60px] shadow-[0_8px_16px_rgba(0,0,0,0.251)] z-20 transition-colors hover:bg-[#d61f1f]"
      title="Click to claim 26% OFF"
    >
      <div className="animate-marquee h-full flex items-center whitespace-nowrap">
        {[...items, ...items].map((text, idx) => (
          <div key={idx} className="flex items-center shrink-0">
            <span className="text-white font-unbounded font-semibold text-[22.4878px] leading-[28px] tracking-[-0.015em] uppercase px-6">
              {text}
            </span>
            <svg
              className="w-5 h-5 text-white fill-current shrink-0"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}
