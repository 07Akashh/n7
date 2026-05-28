"use client";

import React, { useRef, useId } from "react";
import { motion, useInView } from "framer-motion";
import Button from "./Button";

interface FintechCardProps {
  title: React.ReactNode;
  description: React.ReactNode;
  bgText: string;
  ctaText1?: string;
  ctaHref1?: string;
  ctaText2?: string;
  ctaHref2?: string;
  className?: string;
  noLens?: boolean;
  noRounded?: boolean;
}

export default function FintechCard({
  title,
  description,
  bgText,
  ctaText1 = "REQUEST DEMO",
  ctaHref1 = "#contact",
  ctaText2 = "LEARN MORE",
  ctaHref2 = "#contact",
  className = "",
  noLens = false,
  noRounded = false,
}: FintechCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });
  const uniqueId = useId().replace(/:/g, "_");
  const gradientId = `paint_outline_${bgText.toLowerCase()}_${uniqueId}`;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: noLens ? "transparent" : `linear-gradient(99.21deg, #031E2A -12.22%, #000D12 59.26%)`,
        borderRadius: noRounded ? "0px" : "27px",
        boxShadow: noLens ? "none" : undefined,
      }}
      className={`fintech-card w-full mx-auto relative overflow-hidden flex items-center py-10 md:py-[80px] lg:py-[110px] px-5 md:px-12 lg:px-16 shadow-[0_24px_48px_rgba(0,13,18,0.6)] ${className}`}
    >
      {/* Giant Outlined Background Dynamic Text */}
      <div className="absolute inset-0 select-none pointer-events-none z-0 flex items-center justify-end overflow-hidden opacity-[0.15]">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1200 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute right-[-8%] top-[-60%] w-auto h-[120%] lg:h-[160%]"
        >
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00B4FD" />
              <stop offset="100%" stopColor="#003ACE" />
            </linearGradient>
          </defs>
          <text
            x="1150"
            y="380"
            textAnchor="end"
            fontFamily="Archivo, sans-serif"
            fontWeight="500"
            fontSize="280px"
            stroke={`url(#${gradientId})`}
            strokeWidth="1.59"
            fill="none"
          >
            {bgText}
          </text>
        </svg>
      </div>

      {/* Card Content Layout */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between w-full gap-8 relative z-10">
        {/* Left Section: Heading and Description (65% width) */}
        <div className="w-full lg:w-[60%] flex flex-col items-center lg:items-start text-center lg:text-left gap-5">
          <h2 
            className="fintech-card-title font-sans text-[24px] sm:text-[32px] md:text-[46px] lg:text-[43px] font-normal leading-[1.2] lg:leading-[1.1] text-white tracking-[-0.31px]"
          >
            {title}
          </h2>
          <div className="fintech-card-desc font-sans text-[16px] leading-[1.3] tracking-normal text-[#E9F4F9]/60 max-w-xl mx-auto lg:mx-0">
            {description}
          </div>
        </div>

        {/* Right Section: 2 Buttons (35% width) */}
        <div className="w-full lg:w-[40%] flex flex-row flex-wrap lg:flex-nowrap gap-4 justify-center lg:justify-end items-center">
          {ctaText1 && (
            <Button
              href={ctaHref1}
              variant="filled"
              size="lg"
            
            >
              {ctaText1}
            </Button>
          )}
          {ctaText2 && (
            <Button
              href={ctaHref2}
              variant="outlined"
              size="lg"
            >
              {ctaText2}
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
