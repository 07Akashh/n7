"use client";

import { CASE_STUDIES_SECTION_DATA } from "@/app/lib/constants";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import CaseStudyCard from "../ui/CaseStudyCard";

export default function CaseStudies() {
  const ref = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const totalSlides = CASE_STUDIES_SECTION_DATA.items.length;

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const getCardStyle = (index: number) => {
    let offset = index - activeIndex;
    if (offset < -1) offset += totalSlides;
    if (offset > 1) offset -= totalSlides;

    const isActive = offset === 0;
    const isNext = offset === 1;
    const isPrev = offset === -1;

    return {
      isActive,
      isNext,
      isPrev,
      zIndex: isActive ? 30 : isNext ? 20 : 10,
      x: isActive ? 0 : isNext ? "18%" : "-18%",
      scale: isActive ? 1 : 0.9,
      opacity: isActive ? 1 : 0.24,
      rotateY: isActive ? 0 : isNext ? -14 : 14,
    };
  };

  return (
    <section
      id="case-studies"
      className="relative overflow-clip select-none px-6 md:px-12 lg:px-20 pt-24 lg:pt-28 pb-14 lg:pb-20 w-full"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="blob absolute top-1/4 right-1/3 w-150 bg-[#00B4FD] opacity-[0.02] blur-[120px]" />
        <div className="blob absolute bottom-1/4 left-1/4 w-125 bg-[#003ACE] opacity-[0.01] blur-[100px]" />
      </div>

      <div className="mx-auto w-full relative z-10" ref={ref}>
        <h2 className="font-sans text-[32px] sm:text-[36px] lg:text-[43px] font-normal leading-[1.2] tracking-normal text-white text-center mb-6">
          {CASE_STUDIES_SECTION_DATA.sectionTitle}
        </h2>

        <div className="relative mt-12 md:mt-14 min-h-160 lg:min-h-135 perspective-[1400px]">
          {CASE_STUDIES_SECTION_DATA.items.map((c, index) => {
            const { isActive, isNext, isPrev, zIndex, x, scale, opacity, rotateY } = getCardStyle(index);

            return (
              <motion.article
                key={c.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ type: "spring", stiffness: 110, damping: 18 }}
                animate={{ x, scale, opacity, rotateY }}
                style={{ zIndex, originX: 0.5, originY: 0.5, transformStyle: "preserve-3d", willChange: "transform, opacity" }}
                onClick={() => {
                  if (isNext) handleNext();
                  if (isPrev) handlePrev();
                }}
                className={`absolute left-1/2 top-0 mx-auto flex w-[min(100%,1080px)] lg:w-253.75 lg:h-109.5 -translate-x-1/2 rounded-[18px] bg-card-bg p-6 lg:p-8 flex-col lg:flex-row lg:items-stretch gap-6 lg:gap-10 overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.65)] hover:shadow-[0_25px_60px_rgba(0,180,253,0.08)] ${isActive ? "cursor-default" : "cursor-pointer"}`}
              >
                <CaseStudyCard
                  tag={c.tag}
                  brand={c.brand}
                  title={c.title}
                  image={c.image}
                  logo={c.logo}
                  readMoreLabel={CASE_STUDIES_SECTION_DATA.readMoreLabel}
                />
              </motion.article>
            );
          })}
        </div>

        <div className="relative -mt-30 sm:mt-18 lg:mt-0 z-30 mx-auto grid  grid-cols-1 items-center gap-6 px-4 md:grid-cols-3 md:px-0">
          <div className="hidden md:block w-full" />
          <div className="flex items-center justify-center gap-6">
            <button
              onClick={handlePrev}
              aria-label="Previous case study"
              className="w-11 h-11 rounded-full border border-[#00B4FD]/30 flex items-center justify-center text-[#00B4FD] hover:bg-[#00B4FD]/10 transition-all duration-300 active:scale-95 group/btn cursor-pointer"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="group-hover/btn:-translate-x-0.5 transition-transform"
              >
                <path
                  d="M10 12L6 8L10 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div className="flex items-center gap-2.5">
              {CASE_STUDIES_SECTION_DATA.items.map((_, index) => {
                const isActive = index === activeIndex;
                return (
                  <motion.div
                    key={index}
                    role="button"
                    tabIndex={0}
                    aria-label={`Go to case study ${index + 1}`}
                    aria-pressed={isActive}
                    onClick={() => setActiveIndex(index)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveIndex(index);
                      }
                    }}
                    animate={{
                      width: isActive ? 24 : 12,
                      height: 12,
                      backgroundColor: isActive ? "#00B4FD" : "rgba(255, 255, 255, 0.18)",
                    }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="inline-flex items-center justify-center rounded-full cursor-pointer p-1"
                  />
                );
              })}
            </div>

            <button
              onClick={handleNext}
              aria-label="Next case study"
              className="w-11 h-11 rounded-full border border-[#00B4FD]/30 flex items-center justify-center text-[#00B4FD] hover:bg-[#00B4FD]/10 transition-all duration-300 active:scale-95 group/btn cursor-pointer"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="group-hover/btn:translate-x-0.5 transition-transform"
              >
                <path
                  d="M6 4L10 8L6 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <div className="flex justify-center md:justify-end">
            <Link
              href="#contact"
              className="font-mono text-[12px] font-semibold text-[#00B4FD] hover:text-[#00B4FD]/80 uppercase tracking-[1.5px] border-b border-[#00B4FD] pb-1 transition-all flex items-center gap-2 group/link select-none"
            >
              {CASE_STUDIES_SECTION_DATA.viewAllLabel}
              <ArrowRight size={14} className="group-hover/link:translate-x-1.5 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
