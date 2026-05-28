"use client";

import { N7_SECTION_DATA } from "@/app/lib/constants";
import FintechCard from "../ui/FintechCard";
import N7ScrollShowcase from "../ui/N7ScrollShowcase";

export default function N7Section() {
  return (
    <section id="n7-section" className="relative bg-[#E9F4F9] overflow-clip">
      {/* 3D Sticky Scroll showcase (self-contained, 300vh) */}
      <N7ScrollShowcase />

      {/* Bottom CTA card */}
      <div className="px-6 md:px-12 lg:px-20 pb-24">
        <FintechCard
          title={N7_SECTION_DATA.fintechCard.title}
          description={N7_SECTION_DATA.fintechCard.description}
          bgText={N7_SECTION_DATA.fintechCard.bgText}
        />
      </div>
    </section>
  );
}
