"use client";

import Button from "@/app/components/ui/Button";
import { HERO_DATA } from "@/app/lib/constants";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  Variants,
} from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const spring = useSpring(yParallax, { stiffness: 60, damping: 25 });

  const mouseXValue = useMotionValue(0);
  const mouseYValue = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseYValue, [-0.5, 0.5], [12, -12]), { stiffness: 150, damping: 25 });
  const rotateY = useSpring(useTransform(mouseXValue, [-0.5, 0.5], [-12, 12]), { stiffness: 150, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    mouseXValue.set(mouseX / width);
    mouseYValue.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    mouseXValue.set(0);
    mouseYValue.set(0);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center bg-background overflow-hidden select-none px-6 md:px-12 lg:px-20 py-26 lg:py-44 w-full"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        // style={{ y: spring, opacity: opacityOut }}
        className="mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full"
      >
        <motion.div className="flex flex-col gap-6 lg:col-span-6 text-center lg:text-left items-center lg:items-start order-2 lg:order-1 relative z-10">

          <motion.h1
            variants={itemVariants}
            className="hero-headline text-4xl md:text-[54px] lg:text-[62px] font-medium leading-[1.2] tracking-[-0.01em] text-white max-w-[650px] !font-sans"
          >
            {HERO_DATA.headline}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="hero-subtext text-[16px] font-normal leading-[1.3] tracking-normal text-[#E9F4F9]/40 max-w-[500px] !font-sans"
          >
            {HERO_DATA.subtext}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 pt-2 justify-center lg:justify-start"
          >
            <Button
              href="#contact"
              id="hero-cta-primary"
              variant="filled"
              size="lg"
            >
              {HERO_DATA.primaryCta}
            </Button>
            <Button
              href="#contact"
              id="hero-cta-secondary"
              variant="outlined"
              size="lg"
            >
              {HERO_DATA.secondaryCta}
            </Button>
          </motion.div>

          <motion.div variants={itemVariants} className="pt-8 flex flex-col items-center lg:items-start w-full">
            <p className="hero-subtext text-xs font-semibold uppercase tracking-[2px] text-white/20 mb-5 !font-sans text-center lg:text-left">
              {HERO_DATA.trustedByLabel}
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-4">
              {HERO_DATA.brandLogos.map((logo) => (
                <Image
                  key={logo.name}
                  src={logo.src}
                  alt={logo.name}
                  width={120}
                  height={24}
                  priority
                  className="h-4.5 w-auto object-contain grayscale brightness-0 invert opacity-20 hover:opacity-50 transition-all duration-300 cursor-pointer"
                />
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative flex justify-center items-center w-full max-w-[560px] mx-auto lg:max-w-none lg:col-span-6 order-1 lg:order-2 z-10"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ y: spring, perspective: 1200 }}
        >
          <div 
            className="absolute w-[100%] h-[100%] rounded-full opacity-70 z-0 pointer-events-none"
            style={{
              background: "linear-gradient(103.43deg, #00B4FD -1.02%, #003ACE 83.53%)",
              filter: "blur(100px)",
            }}
          />

          <motion.div
            style={{ 
              rotateX, 
              rotateY, 
              transformStyle: "preserve-3d",
              scale: 1.13,
            }}
            whileHover={{ scale: 1.16, translateZ: 30 }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            className="relative z-10 w-full aspect-[1197/639] drop-shadow-[0_30px_60px_rgba(0,0,0,0.65)] cursor-pointer"
          >
            <Image
              src={HERO_DATA.appImage}
              alt={HERO_DATA.appImageAlt}
              fill
              className="object-contain select-none pointer-events-none"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
