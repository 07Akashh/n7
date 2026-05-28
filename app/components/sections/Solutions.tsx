"use client";

import Button from "@/app/components/ui/Button";
import { SOLUTIONS_SECTION_DATA } from "@/app/lib/constants";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import LearnMoreLink from "../ui/LearnMoreLink";

export default function Solutions() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="solutions" className="relative py-14 lg:py-20 overflow-clip px-6 md:px-12 lg:px-20 w-full">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="blob absolute top-1/3 -right-64 w-150 h-150 bg-primary opacity-[0.03] blur-[120px]" />
        <div className="blob absolute bottom-10 left-10 w-100 h-100 bg-accent opacity-[0.02] blur-[100px]" />
      </div>

      <div className="mx-auto w-full" ref={ref}>
        <div className="grid lg:grid-cols-12 lg:items-stretch gap-8 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-8 lg:col-span-6 lg:sticky lg:top-28 lg:self-start"
          >
            <div className="flex flex-col gap-4">
              <h2 className="solutions-headline text-3xl lg:text-[37px] font-normal leading-[1.2] tracking-[-0.01em] text-white">
                {SOLUTIONS_SECTION_DATA.title}
              </h2>
            </div>
            
            <div className="pt-2">
              <Button href="#contact" id="solutions-demo-cta" variant="outlined" size="lg">
                {SOLUTIONS_SECTION_DATA.ctaLabel}
              </Button>
            </div>
          </motion.div>

          <div className="lg:col-span-6 grid md:grid-cols-2 gap-x-16 gap-y-16">
            {SOLUTIONS_SECTION_DATA.items.map((sol) => {
              const renderIcon = () => {
                return (
                  <Image
                    src={sol.src}
                    key={sol.id}
                    alt={sol.title}
                    width={36}
                    height={36}
                    priority
                    className="w-9 h-9 object-contain filter brightness-100 opacity-90 group-hover:scale-110 transition-transform duration-500"
                  />
                );
              };

              return (
                <motion.div
                  key={sol.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.85, delay: sol.id * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex flex-col gap-4 h-full relative"
                >
                  <div className="flex items-center justify-between w-full h-10">
                    <div className="flex items-center justify-center transform group-hover:scale-105 transition-transform duration-500">
                      {renderIcon()}
                    </div>
                    {sol.nbfc && (
                      <span className="font-mono font-normal not-italic text-[14px] leading-[1.3] tracking-normal uppercase text-white/60 select-none">
                        NBFC
                      </span>
                    )}
                  </div>

                  <h3 className="solutions-headline text-xl lg:text-[21px] font-medium leading-[1.3] text-white tracking-[-0.015em] mt-2 group-hover:text-[#00B4FD] transition-colors duration-300">
                    {sol.title}
                  </h3>

                  <p className="solutions-text text-[14px] font-normal leading-[1.6] text-[#E9F4F9]/40 pr-2">
                    {sol.desc}
                  </p>

                  <div className="mt-auto pt-3">
                    <LearnMoreLink href="#contact" theme="dark" />
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
