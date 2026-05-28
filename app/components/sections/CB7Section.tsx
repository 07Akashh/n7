"use client";

import Button from "@/app/components/ui/Button";
import FintechCard from "@/app/components/ui/FintechCard";
import GradientCheckIcon from "@/app/components/ui/GradientCheckIcon";
import LearnMoreLink from "@/app/components/ui/LearnMoreLink";
import { CB7_FEATURES, CB7_SECTION_DATA } from "@/app/lib/constants";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export default function CB7Section() {
  const partARef = useRef<HTMLDivElement>(null);
  const partBRef = useRef<HTMLDivElement>(null);

  const isPartAInView = useInView(partARef, { once: true, margin: "-100px" });
  const isPartBInView = useInView(partBRef, { once: true, margin: "-100px" });

  const leftFeatures = [
    CB7_FEATURES[0],
    CB7_FEATURES[2],
    CB7_FEATURES[4],
    CB7_FEATURES[6],
    CB7_FEATURES[8],
  ];

  const rightFeatures = [
    CB7_FEATURES[1],
    CB7_FEATURES[3],
    CB7_FEATURES[5],
    CB7_FEATURES[7],
  ];

  return (
    <section
      id="cb7"
      className="w-full px-6 md:px-0 relative overflow-hidden select-none"
    >
      <div
        ref={partARef}
        className="w-full mx-auto md:pl-12 lg:pl-20 relative z-10 flex items-center min-h-[500px] py-16 md:py-24 lg:py-32"
      >
        <div
          className="absolute left-[5%] top-[10%] text-[24vw] font-black text-transparent select-none pointer-events-none font-display uppercase tracking-tighter leading-none z-0"
          style={{ WebkitTextStroke: "1px rgba(0, 180, 253, 0.08)" }}
        >
          CB7
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isPartAInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col gap-6 order-2 lg:order-1"
          >
            <h2 className="cb7-hero-title font-sans text-[36px] md:text-[46px] lg:text-[53px] font-normal leading-[1.2] tracking-[-0.01em] text-white">
                {CB7_SECTION_DATA.heroTitle}
            </h2>
            <p className="cb7-hero-desc font-sans text-[16px] leading-[1.3] tracking-normal text-[#E9F4F9]/40 max-w-lg">
                {CB7_SECTION_DATA.heroDescription}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button
                href="#contact"
                id="cb7-hero-cta-request"
                variant="filled"
                size="lg"
              >
                {CB7_SECTION_DATA.heroPrimaryCta}
              </Button>
              <div className="flex items-center">
                <LearnMoreLink href="#contact" theme="dark" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isPartAInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="lg:col-span-5 order-1 lg:order-2 lg:translate-x-[28%] xl:translate-x-[38%] flex justify-center lg:block"
          >
            <Image
              src={CB7_SECTION_DATA.heroImage}
              alt={CB7_SECTION_DATA.heroImageAlt}
              width={580}
              height={435}
              priority
              className="w-full h-auto object-contain select-none"
            />
          </motion.div>
        </div>
      </div>

      <div
        ref={partBRef}
        className="w-full mx-auto md:pl-12 lg:pr-20 relative z-10 py-16 "
      >
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isPartBInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:-translate-x-[28%] xl:-translate-x-[38%] flex justify-center lg:block"
          >
            <Image
              src={CB7_SECTION_DATA.featureImage}
              alt={CB7_SECTION_DATA.featureImageAlt}
              width={580}
              height={435}
              priority
              className="w-full h-auto select-none"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isPartBInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <h3 className="cb7-features-title font-sans text-[22px] md:text-[25px] lg:text-[27px] font-normal leading-[1.3] tracking-normal text-white">
              {CB7_SECTION_DATA.featureTitle}
            </h3>

            <div className="flex flex-col gap-4">
              <span className="cb7-features-subtitle font-sans text-[16px] font-semibold tracking-normal text-[#E9F4F9]/50">
                {CB7_SECTION_DATA.featureSubtitle}
              </span>

              <div className="grid md:grid-cols-2 gap-x-12 gap-y-6 mt-2">
                <div className="flex flex-col gap-5">
                  {leftFeatures.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-3.5">
                      <div className="flex-shrink-0 w-[24px] h-[24px] flex items-center justify-center mt-0.5 select-none">
                        <GradientCheckIcon
                          uniqueId={`paint0_linear_72_276_left_${idx}`}
                        />
                      </div>
                      <span className="cb7-feature-item font-sans text-[16px] leading-[1.3] tracking-normal text-white/80">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-5">
                  {rightFeatures.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-3.5">
                      <div className="flex-shrink-0 w-[24px] h-[24px] flex items-center justify-center mt-0.5 select-none">
                        <GradientCheckIcon
                          uniqueId={`paint0_linear_72_276_right_${idx}`}
                        />
                      </div>
                      <span className="cb7-feature-item font-sans text-[16px] leading-[1.3] tracking-normal text-white/80">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="w-full md:px-12 lg:px-20 py-16 relative z-10">
        <FintechCard
          title={CB7_SECTION_DATA.fintechCard.title}
          description={CB7_SECTION_DATA.fintechCard.description}
          bgText={CB7_SECTION_DATA.bgText}
        />
      </div>
    </section>
  );
}
