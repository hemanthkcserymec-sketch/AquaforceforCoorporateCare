import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { X, ArrowRight } from "lucide-react";
import Image from "./NextImage";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
];

function MenuHamburgerIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="3" y1="6.5" x2="21" y2="6.5" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="17.5" x2="21" y2="17.5" />
    </svg>
  );
}

interface GigHeaderProps {
  solid?: boolean;
  onBuyNow: () => void;
  onInquireNow?: () => void;
}

export default function GigHeader({ solid = false, onBuyNow, onInquireNow }: GigHeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      if (location.pathname !== "/") {
        navigate("/" + href);
        return;
      }
      const id = href.replace("#", "");
      if (id === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  const isPillActive = scrolled && !solid;

  return (
    <header
      className={`${solid ? "sticky self-stretch w-full" : "fixed"} left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
        solid
          ? "top-0 px-0 md:px-[60px] bg-[#060709] border-b border-white/10"
          : isPillActive
          ? "top-0 md:top-3 px-0 md:px-[60px] pointer-events-none"
          : "top-0 md:top-[30px] px-0 md:px-[60px] pointer-events-none"
      }`}
    >
      <div
        className={`mx-auto transition-all duration-300 ease-in-out flex items-center justify-between pointer-events-auto ${
          solid
            ? "max-w-[1320px] w-full h-[60px] md:h-[73px] px-4 md:px-0"
            : isPillActive
            ? "w-full md:max-w-[1320px] h-[60px] md:h-[68px] px-4 md:px-[24px] bg-[#060709] md:bg-[#060709]/95 md:rounded-[8px] md:border md:border-white/15 md:backdrop-blur-md md:shadow-[0_12px_36px_rgba(0,0,0,0.65)]"
            : "w-full md:max-w-[1320px] h-[60px] md:h-[73px] px-4 md:px-[18px] bg-[#060709] md:bg-transparent md:rounded-[5px]"
        }`}
      >
        {/* PROMEC Brand Logo */}
        <Link
          to="/"
          onClick={(e) => handleNavClick(e, "#home")}
          className="flex items-center shrink-0 select-none cursor-pointer transition-opacity hover:opacity-85"
          aria-label="PROMEC Home"
        >
          <div className="relative w-[150px] h-[20px] md:w-[220.59px] md:h-[25px]">
            <Image
              src="/images/promec-logo.svg"
              alt="PROMEC"
              fill
              priority
              unoptimized
              className="object-contain object-left"
            />
          </div>
        </Link>

        {/* Center Navigation Links (Desktop Flow 3: Home | Features | How It Works) */}
        <nav className="hidden md:flex items-center justify-center gap-9 lg:gap-[36px]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-open-sans font-semibold text-[14px] leading-[1.2] text-white/95 hover:text-white transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Right Action Buttons (Account + White BUY NOW) */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/account")}
            title="My Account"
            aria-label="My Account"
            className="flex items-center justify-center w-[36px] h-[36px] rounded-full overflow-hidden border border-white/25 transition-transform hover:scale-105 active:scale-95 cursor-pointer shrink-0"
          >
            <div className="relative w-full h-full">
              <Image
                src="/images/user-3d-avatar.png"
                alt="My Account"
                fill
                className="object-cover"
              />
            </div>
          </button>

          <button
            type="button"
            onClick={onBuyNow}
            className="inline-flex items-center justify-center w-[136px] h-[46px] bg-white hover:bg-slate-100 text-[#0F1729] font-montserrat text-[12px] font-bold tracking-[0.02em] uppercase rounded-[6px] shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            BUY NOW
          </button>
        </div>

        {/* Mobile Hamburger Button (2222-596 clean dark top bar) */}
        <button
          type="button"
          className="md:hidden text-white p-1.5 -mr-1 hover:bg-white/10 rounded-lg focus:outline-none transition-colors cursor-pointer"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <MenuHamburgerIcon size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {open && (
        <>
          <div
            className="md:hidden fixed inset-0 bg-black/70 backdrop-blur-xs z-40 pointer-events-auto"
            onClick={() => setOpen(false)}
          />
          <div className="md:hidden fixed top-[64px] left-4 right-4 z-50 bg-[#0B0E14] border border-white/15 p-5 rounded-2xl shadow-2xl pointer-events-auto">
            <nav className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-open-sans text-[15px] font-semibold text-white/90 hover:text-white py-2.5 px-3 rounded-lg hover:bg-white/10 transition-colors"
                  onClick={(e) => {
                    setOpen(false);
                    handleNavClick(e, link.href);
                  }}
                >
                  {link.label}
                </a>
              ))}

              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  navigate("/account");
                }}
                className="w-full text-left font-open-sans text-[15px] font-semibold text-white/90 hover:text-white py-2.5 px-3 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              >
                My Account
              </button>

              {onInquireNow && (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onInquireNow();
                  }}
                  className="w-full text-left font-open-sans text-[15px] font-semibold text-white/90 hover:text-white py-2.5 px-3 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Inquire Now
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onBuyNow();
                }}
                className="mt-3 w-full inline-flex items-center justify-center gap-2 bg-[#0066CC] hover:bg-[#0055AD] text-white font-montserrat text-[12px] font-bold tracking-wider uppercase h-[46px] rounded-[6px] cursor-pointer transition-colors"
              >
                <span>BUY NOW</span>
                <ArrowRight className="w-4 h-4 text-white shrink-0" />
              </button>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
