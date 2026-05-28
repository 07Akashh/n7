"use client";

import { FOOTER_LINKS, FOOTER_SECTION_DATA, OFFICES } from "@/app/lib/constants";
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative border-t border-white/[0.04] bg-[#00080B] py-16 md:py-24 w-full px-6 md:px-12 lg:px-20 overflow-clip select-none"
    >
      <div className=" mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
        {/* Left Column: Giant Typographic Logo */}
        <div className="md:col-span-4 flex items-start justify-start">
          <div
            style={{ opacity: 1 }}
            className="w-full h-25 sm:h-32.5 md:h-40 lg:h-50 xl:h-58 flex items-start justify-start relative select-none pointer-events-none overflow-hidden"
          >
            <h3 className="font-sans text-[160px] lg:text-[205px] xl:text-[325px] font-medium leading-[0.72] bg-clip-text text-transparent bg-linear-to-br from-[#00B4FD] to-[#003ACE] tracking-[0em]">
              {FOOTER_SECTION_DATA.brandLabel}
            </h3>
          </div>
        </div>

        {/* Right Columns: Offices & Links */}
        <div className="md:col-span-8 flex flex-col gap-16 md:gap-20">
          {/* Top Row: Offices */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-left">
            {OFFICES.map((o, idx) => (
              <div key={idx} className="flex flex-col gap-3">
                <h4 className="font-sans text-[16px] font-medium leading-[1.3] tracking-[0em] text-[#E9F4F9]">
                  {o.city}
                </h4>
                <p className="font-sans text-[16px] font-normal leading-[1.3] tracking-[0em] text-[#E9F4F9]/40 max-w-[260px]">
                  {o.address}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Row: Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-left">
            {Object.entries(FOOTER_LINKS).map(([category, links]) => (
              <div key={category} className="flex flex-col gap-5">
                <h5 className="font-sans text-[16px] font-medium leading-[1.3] tracking-[0em] text-[#E9F4F9]">
                  {category}
                </h5>
                <ul className="flex flex-col gap-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        id={`footer-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                        className="group/link flex items-center justify-between w-full max-w-[240px] md:max-w-[260px] py-1 border-b border-white/[0.015] hover:border-white/[0.06] transition-all duration-300"
                      >
                        <span className="font-sans text-[16px] font-normal leading-[1.3] tracking-[0em] text-white/50 group-hover/link:text-white transition-colors">
                          {link.label}
                        </span>
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className="text-[#00B4FD] opacity-70 group-hover/link:opacity-100 group-hover/link:translate-x-1 transition-all duration-300 flex-shrink-0"
                        >
                          <path
                            d="M3 8H13M13 8L9 4M13 8L9 12"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="w-full font-sans text-[14px] font-normal leading-[1.3] tracking-[0em] text-white/20 text-center md:text-left">
            {FOOTER_SECTION_DATA.copyright}
          </div>
        </div>
      </div>
    </footer>
  );
}
