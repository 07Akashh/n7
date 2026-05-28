"use client";

import { N7_SECTION_DATA } from "@/app/lib/constants";
import Image from "next/image";
import Button from "./Button";
import LearnMoreLink from "./LearnMoreLink";

function IntroBlock() {
  return (
    <div className="max-w-88 md:max-w-[24rem] text-left">
      <h2 className="font-sans text-[32px] md:text-[44px] lg:text-[54px] font-normal leading-[1.05] tracking-[-0.04em] text-[#031E2A]">
        {N7_SECTION_DATA.showcase.introTitle}
      </h2>
      <p className="mt-4 font-sans text-[14px] md:text-[15px] text-[#031E2A]/64 leading-[1.45]">
        {N7_SECTION_DATA.showcase.introDescription}
      </p>

      <div className="mt-7 flex flex-col sm:flex-row gap-4 sm:items-center">
        <Button href="#contact" id="n7-demo-cta" variant="filled" size="lg">
          {N7_SECTION_DATA.showcase.introPrimaryCta}
        </Button>
        <LearnMoreLink href="#contact" theme="light" />
      </div>
    </div>
  );
}

function BulletList({ bullets }: { bullets: readonly string[] }) {
  return (
    <ul className="mt-4 lg:mt-6 flex flex-col gap-2.5 lg:gap-3.5 text-left">
      {bullets.map((bullet) => (
        <li key={bullet} className="flex items-start gap-3">
          <span
            className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
            style={{
              background: "linear-gradient(135deg, #00B4FD 0%, #003ACE 100%)",
              boxShadow: "0 4px 12px rgba(0,180,253,0.28)",
            }}
          >
            <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
              <path
                d="M1 3L2.8 5L7 1"
                stroke="white"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="font-sans text-[13px] leading-[1.45] text-[#031E2A]/72 md:text-[14px]">
            {bullet}
          </span>
        </li>
      ))}
    </ul>
  );
}

function CopyBlock({
  title,
  description,
  bullets,
}: {
  title: string;
  description: string;
  bullets: readonly string[];
}) {
  return (
    <div className="flex flex-col gap-3 max-w-md text-left">
      <h3 className="font-sans text-[20px] sm:text-[24px] md:text-[25px] lg:text-[28px] font-normal leading-[1.12] tracking-[-0.03em] text-[#031E2A]">
        {title}
      </h3>
      <p className="font-sans text-[13px] sm:text-[14px] text-[#031E2A]/64 leading-[1.5]">
        {description}
      </p>
      <BulletList bullets={bullets} />
    </div>
  );
}

function PhoneVisual({ phone, alt }: { phone: string; alt: string }) {
  return (
    <div className="relative mx-auto w-full max-w-[180px] sm:max-w-[200px] md:max-w-[230px] lg:max-w-[250px] flex-shrink-0">
      <div className="absolute inset-x-6 bottom-2 h-12 rounded-full bg-[#00B4FD]/15 blur-2xl pointer-events-none" />
      <Image
        src={phone}
        alt={alt}
        width={250}
        height={470}
        className="relative z-10 h-auto w-full select-none object-contain drop-shadow-[0_20px_40px_rgba(0,20,60,0.14)]"
      />
    </div>
  );
}

export default function N7ScrollShowcase() {
  return (
    <section className="relative isolate overflow-hidden bg-[#E9F4F9] py-16 md:py-24 w-full px-6 md:px-12 lg:px-20">
      
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden overflow-visible lg:block lg:w-full z-0">

        {/* Left vector asset from public/assets/graphic.svg */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2  pointer-events-none opacity-80">
          <Image src="/assets/graphic.svg" alt="decorative graphic" width={480} height={1246} className="w-full h-auto" priority={false} />
        </div>

        {/* concentric arcs (subtle) */}
        <svg
          className="absolute inset-0 w-full h-full opacity-16 pointer-events-none"
          viewBox="0 0 1000 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="g1" x1="0" x2="1">
              <stop offset="0%" stopColor="#DFF4FB" />
              <stop offset="100%" stopColor="#E9F4F9" />
            </linearGradient>
          </defs>
          <circle cx="700" cy="300" r="280" stroke="url(#g1)" strokeWidth="2" />
          <circle cx="700" cy="300" r="210" stroke="url(#g1)" strokeWidth="1.6" />
          <circle cx="700" cy="300" r="140" stroke="url(#g1)" strokeWidth="1.2" />
        </svg>

        {/* Center top N7 outlined SVG — thin gradient outline, subtle like Figma */}
        <div className="absolute inset-x-0 top-6 flex justify-center pointer-events-none z-0">
          <svg viewBox="0 0 1200 800" width="980" height="420" className="opacity-100" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <defs>
              <linearGradient id="gradN7" gradientTransform="rotate(106.53)">
                <stop offset="0%" stopColor="#00B4FD" stopOpacity="1" />
                <stop offset="86.98%" stopColor="#003ACE" stopOpacity="1" />
              </linearGradient>
            </defs>
            <text x="600" y="540" textAnchor="middle" fontFamily="Archivo, Arial, sans-serif" fontSize="720" fontWeight="500" fill="none" stroke="url(#gradN7)" strokeWidth="1.4" strokeLinecap="butt" strokeLinejoin="round" opacity="0.14">N7</text>
          </svg>
        </div>

        {/* Large outlined '7' at bottom-right — reduced size, faint outline */}
        <div className="absolute right-0 bottom-0 pointer-events-none z-0 opacity-30 transform-gpu translate-x-12 translate-y-12">
          <svg viewBox="0 0 1200 1200" width="680" height="680" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <defs>
              <linearGradient id="grad7" gradientTransform="rotate(106.53)">
                <stop offset="0%" stopColor="#00B4FD" stopOpacity="1" />
                <stop offset="86.98%" stopColor="#003ACE" stopOpacity="1" />
              </linearGradient>
            </defs>
            <text x="600" y="820" textAnchor="middle" fontFamily="Archivo, Arial, sans-serif" fontSize="1100" fontWeight="500" fill="none" stroke="url(#grad7)" strokeWidth="1" strokeLinecap="butt" strokeLinejoin="round" opacity="0.08">7</text>
          </svg>
        </div>
      </div>

      <div className="mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-16 md:items-start relative z-10">
        
        {/* Left Sticky Column */}
        <aside className="md:col-span-5 md:sticky md:self-start z-10 flex items-start justify-center md:justify-start">
          <IntroBlock />
        </aside>

        {/* Right Content Column */}
        <div className="md:col-span-7 flex flex-col gap-20 md:gap-28 z-10">
          {N7_SECTION_DATA.showcase.panels.map((p, idx) => {
            const isEven = idx % 2 === 1;

            return (
              <div 
                key={idx}
                className="w-full flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12"
              >
                {!isEven ? (
                  <>
                    <PhoneVisual phone={p.phone} alt={p.title} />
                    <CopyBlock title={p.title} description={p.description} bullets={p.bullets} />
                  </>
                ) : (
                  <>
                    <div className="order-1 lg:order-2 w-full lg:w-auto">
                      <PhoneVisual phone={p.phone} alt={p.title} />
                    </div>
                    <div className="order-2 lg:order-1 w-full lg:flex-grow">
                      <CopyBlock title={p.title} description={p.description} bullets={p.bullets} />
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
