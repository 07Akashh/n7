"use client";

import Button from "@/app/components/ui/Button";
import { INSIGHTS_SECTION_DATA } from "@/app/lib/constants";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

export default function Insights() {
  const ref = useRef<HTMLDivElement>(null);

  const leftVariants: Variants = {
    offscreen: {
      opacity: 0,
      x: -45,
      scale: 0.96,
    },
    onscreen: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        type: "spring",
        bounce: 0.1,
        duration: 1.1,
      },
    },
  };

  const cardVariants: Variants = {
    offscreen: {
      opacity: 0,
      y: 50,
      scale: 0.95,
    },
    onscreen: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        bounce: 0.12,
        duration: 1.25,
      },
    },
  };

  return (
    <section
      id="insights"
      className="relative py-14 lg:py-20 overflow-clip select-none px-6 md:px-12 lg:px-20 w-full"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="blob absolute top-1/4 left-1/3 w-150 h-150 bg-primary opacity-[0.035] blur-[120px]" />
        <div className="blob absolute bottom-1/4 right-1/4 w-125 h-125 bg-[#00B4FD] opacity-[0.015] blur-[100px]" />
      </div>

      <div className=" mx-auto w-full" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch gap-12 lg:gap-16">
          
          <motion.div
            variants={leftVariants}
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: false, amount: 0.2 }}
              className="flex flex-col gap-8 lg:col-span-5 lg:sticky lg:top-28 lg:self-start items-start"
          >
            <h2 className="insights-sticky-title font-sans text-[37px] font-normal leading-[1.2] tracking-[-0.01em] text-white">
              {INSIGHTS_SECTION_DATA.sectionTitle}
            </h2>

            <Button
              href="#contact"
              id="insights-left-badge"
              variant="outlined"
              size="sm"
              className="w-auto! h-auto! py-2! px-5! rounded-md! text-[11px]! font-mono! tracking-[0.2em]! border-white/10! hover:border-white/30! text-[#00B4FD]"
            >
              {INSIGHTS_SECTION_DATA.badgeLabel}
            </Button>
          </motion.div>

          <div className="lg:col-span-7 flex flex-col gap-8 mr-0">
            
            <motion.div
              variants={cardVariants}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: false, amount: 0.15 }}
              className="group relative rounded-[18px] bg-card-bg p-6 flex flex-col xl:flex-row xl:items-stretch gap-8 overflow-hidden transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,180,253,0.08)] xl:h-79.5 w-full"
            >
              <div className="absolute -inset-px bg-linear-to-r from-[#00B4FD]/0 via-[#00B4FD]/8 to-[#003ACE]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-[18px]" />
              
              <div className="bg-[#001220] w-full aspect-video xl:aspect-square xl:h-full xl:w-71.5 rounded-xl border border-[#002540]/30 shadow-inner relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500 shrink-0">
                <Image
                  src={INSIGHTS_SECTION_DATA.featured.image}
                  alt={INSIGHTS_SECTION_DATA.featured.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 300px"
                  priority
                />
              </div>

              <div className="flex min-w-0 flex-col justify-between py-1.5 grow relative z-10">
                <div>
                  <span className="font-mono text-[10px] font-bold tracking-[2px] uppercase text-[#64A8C4]">
                    {INSIGHTS_SECTION_DATA.featured.tag}
                  </span>
                  <h3 className="insights-featured-title font-sans text-[27px] font-normal leading-[1.3] text-white mt-3 hover:text-[#00B4FD] transition-colors duration-300 cursor-pointer">
                    {INSIGHTS_SECTION_DATA.featured.title}
                  </h3>
                    <p className="insights-featured-meta mb-5 font-sans text-[14px] font-normal text-white/85 mt-3">
                    {INSIGHTS_SECTION_DATA.featured.author} &nbsp;•&nbsp; {INSIGHTS_SECTION_DATA.featured.date}
                  </p>
                </div>

                <Button
                  href="#contact"
                  variant="outlined"
                  size="sm"
                  className="w-full py-2.5! rounded-lg! text-[11px]! font-mono! tracking-[1.5px]! border-white/10! hover:border-white/35! text-white/85 hover:text-white bg-transparent"
                >
                  {INSIGHTS_SECTION_DATA.readMoreLabel}
                </Button>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2  w-full">
              {INSIGHTS_SECTION_DATA.cards.map((card) => (
                <motion.div
                  key={card.id}
                  variants={cardVariants}
                  initial="offscreen"
                  whileInView="onscreen"
                  viewport={{ once: false, amount: 0.15 }}
                  className="group relative rounded-[18px] bg-card-bg p-6 flex flex-col justify-between gap-6 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,180,253,0.06)] md:w-full xl:w-[320.5px] md:h-auto xl:h-79.5 w-full"
                >
                  <div className="absolute -inset-px bg-linear-to-r from-[#00B4FD]/0 via-[#00B4FD]/6 to-[#003ACE]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-[18px]" />

                  <div className="relative z-10">
                    <span className="font-mono text-[10px] font-bold tracking-[2px] uppercase text-[#64A8C4]">
                      {card.tag}
                    </span>
                    <h3 className="insights-card-title font-sans text-[27px] font-normal leading-[1.3] text-white mt-3 hover:text-[#00B4FD] transition-colors duration-300 cursor-pointer line-clamp-2">
                      {card.title}
                    </h3>
                    <p className="insights-card-meta font-sans text-[14px] font-normal text-white/85 mt-3">
                      {card.author} &nbsp;•&nbsp; {card.date}
                    </p>
                  </div>

                  <Button
                    href="#contact"
                    variant="outlined"
                    size="sm"
                    className="w-full py-2.5! rounded-lg! text-[11px]! font-mono! tracking-[1.5px]! border-white/10! hover:border-white/35! text-white/85 hover:text-white bg-transparent relative z-10"
                  >
                    {INSIGHTS_SECTION_DATA.readMoreLabel}
                  </Button>
                </motion.div>
              ))}
            </div>

            <div className="flex justify-end mt-4 w-full">
              <Link
                href="#contact"
                className="font-mono text-[12px] font-semibold text-[#00B4FD] hover:text-[#00B4FD]/80 uppercase tracking-[1.5px] border-b border-[#00B4FD] pb-1 transition-all flex items-center gap-2 group/link"
              >
                {INSIGHTS_SECTION_DATA.readAllLabel}
                <ArrowRight size={14} className="group-hover/link:translate-x-1.5 transition-transform duration-300" />
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
