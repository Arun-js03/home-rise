import { useState } from "react";
import {
  Building2,
  Phone,
  Mail,
  MapPin,
  Search,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
} from "lucide-react";

const navLinks = [
  { name: "HOME", href: "/", dropdown: true },
  { name: "ABOUT US", href: "/about" },
  { name: "SERVICES", href: "/services", dropdown: true },
  { name: "PAGES", href: "/pages", dropdown: true },
  { name: "BLOG", href: "/blog", dropdown: true },
  { name: "CONTACT", href: "/contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="relative z-50 w-full bg-white">
      <div className="mx-auto max-w-[1700px]">
        <div className="flex flex-col lg:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 bg-[#ff5717] px-3 py-2.5 text-xs text-white sm:justify-start sm:px-5 lg:min-h-[54px] lg:flex-1 lg:px-8">
            <a href="tel:+20866660112" className="flex items-center gap-2">
              <Phone size={15} className="shrink-0" />
              <span className="text-xs sm:text-sm lg:text-base">
                HELP LINE: +208-6666-0112
              </span>
            </a>

            <div className="flex items-center gap-2">
              <Mail size={15} className="shrink-0" />
              <span className="text-xs sm:text-sm lg:text-base">
                Open Hours: Mon - Fri 8.00 am - 6.00 pm
              </span>
            </div>
          </div>

          <div className="hidden items-center justify-end bg-[#10131e] px-6 py-3 text-xs text-white lg:flex lg:min-h-[54px] lg:min-w-[35%]">
            <div className="flex items-center gap-2">
              <MapPin size={16} className="shrink-0" />
              <span className="text-sm xl:text-base">
                612-7 Roanoke Rd, Toronto, ON M4D 23, UK
              </span>
            </div>
          </div>
        </div>

        <nav className="relative flex min-h-[64px] menu-font items-center bg-white sm:min-h-[88px] lg:min-h-[104px]">
          <a
            href="/"
            className="relative flex h-[64px] w-[160px] shrink-0 items-center gap-2 bg-[#10131e] pl-3 pr-7 text-white sm:h-[88px] sm:w-[225px] sm:pl-4 sm:pr-9 lg:h-[104px] lg:w-[305px] lg:gap-3 lg:pl-5"
            style={{
              clipPath: "polygon(0 0, 100% 0, 75% 100%, 0 100%)",
            }}
          >
            <Building2
              size={28}
              strokeWidth={2.5}
              className="shrink-0 text-[#ff5717] sm:h-9 sm:w-9 lg:h-11 lg:w-11"
            />
            <span className="whitespace-nowrap text-lg font-bold sm:text-2xl lg:text-[29px]">
              HomeRise
            </span>
          </a>

          <div className="hidden flex-1 items-center justify-center gap-4 xl:flex 2xl:gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#10131e] transition hover:text-[#ff5717] 2xl:text-base"
              >
                {link.name}
                {link.dropdown && <ChevronDown size={14} />}
              </a>
            ))}
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-1.5 px-2 sm:gap-3 sm:px-5 lg:px-6">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Toggle search"
              className="flex h-9 w-9 items-center justify-center bg-[#f5f5f5] text-[#10131e] transition hover:bg-[#ff5717] hover:text-white sm:h-12 sm:w-12 lg:h-[60px] lg:w-[60px]"
            >
              {searchOpen ? (
                <X size={20} />
              ) : (
                <Search size={20} className="sm:h-[23px] sm:w-[23px]" />
              )}
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle sidebar"
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center bg-[#f5f5f5] text-[#10131e] transition hover:bg-[#ff5717] hover:text-white sm:h-12 sm:w-12 lg:h-[60px] lg:w-[60px]"
            >
              {mobileOpen ? (
                <X size={20} />
              ) : (
                <Menu size={20} className="sm:h-[23px] sm:w-[23px]" />
              )}
            </button>

            <a
              href="/contact"
              className="group hidden h-10 items-center gap-1.5 bg-[#ff5717] px-3 text-xs font-bold text-white transition hover:bg-[#10131e] sm:flex sm:h-12 sm:px-4 xl:h-[60px] xl:px-6 xl:text-sm"
            >
              <span>LET’S TALK!</span>
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>

          {searchOpen && (
            <div className="absolute right-2 top-full z-50 w-[min(350px,calc(100vw-16px))] bg-white p-3 shadow-xl sm:right-3 sm:p-4">
              <input
                type="search"
                placeholder="Search here..."
                autoFocus
                className="w-full border border-gray-200 px-3 py-2 text-sm text-black outline-none focus:border-[#ff5717] sm:px-4 sm:py-3"
              />
            </div>
          )}
        </nav>
      </div>

      <div
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-[100] bg-black/50 backdrop-blur-xs transition-opacity duration-300 ${
          mobileOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />

      <div
        className={`fixed right-0 top-0 z-[101] h-screen w-[min(480px,88vw)] overflow-y-auto bg-[#080808] p-6 text-white shadow-2xl transition-transform duration-300 ease-in-out sm:px-10 sm:py-10 ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-5">
          <a href="/" className="flex items-center gap-2.5">
            <Building2 size={36} className="text-[#ff5717]" />
            <span className="text-2xl font-bold sm:text-3xl">HomeRise</span>
          </a>

          <button
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition hover:border-[#ff5717] hover:bg-[#ff5717]"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mb-8 border-b border-white/10 pb-6 xl:hidden">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#ff5717]">
            Navigation
          </p>
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-1 text-base font-semibold text-gray-200 transition hover:text-[#ff5717]"
              >
                <span>{link.name}</span>
                {link.dropdown && (
                  <ChevronDown size={14} className="text-gray-400" />
                )}
              </a>
            ))}
          </div>

          <a
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-5 flex w-full items-center justify-center gap-2 bg-[#ff5717] py-3 text-center text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#10131e]"
          >
            <span>LET’S TALK!</span>
            <ArrowRight size={16} />
          </a>
        </div>

        <h2 className="mb-5 text-xl font-bold sm:text-2xl">Contact US</h2>

        <div className="flex flex-col gap-4 text-sm sm:text-base">
          <a
            href="https://www.google.com/maps/search/?api=1&query=612-7+Roanoke+Rd+Toronto"
            target="_blank"
            rel="noreferrer"
            className="flex items-start gap-3.5 text-gray-300 transition hover:text-[#ff5717]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-[#ff5717]">
              <MapPin size={18} />
            </span>
            <span className="pt-1.5 leading-snug">
              612-7 Roanoke Rd, Toronto, ON M4D 23, UK
            </span>
          </a>

          <a
            href="mailto:hello@homerise.com"
            className="flex items-center gap-3.5 text-gray-300 transition hover:text-[#ff5717]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-[#ff5717]">
              <Mail size={18} />
            </span>
            <span>hello@homerise.com</span>
          </a>

          <a
            href="tel:+20866660112"
            className="flex items-center gap-3.5 text-gray-300 transition hover:text-[#ff5717]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-[#ff5717]">
              <Phone size={18} />
            </span>
            <span>+208-6666-0112</span>
          </a>
        </div>
      </div>
    </header>
  );
}
