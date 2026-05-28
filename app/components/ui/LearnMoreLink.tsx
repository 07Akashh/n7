"use client";

import Link from "next/link";

interface LearnMoreLinkProps {
  href: string;
  theme?: "light" | "dark";
  text?: string;
  className?: string;
}

export default function LearnMoreLink({
  href,
  theme = "dark",
  text = "LEARN MORE",
  className = "",
}: LearnMoreLinkProps) {
  const isLight = theme === "light";

  // Base typography styles customized for light (Chivo Mono) vs dark (Solutions Archivo style)
  const lightStyles = {
    fontFamily: '"Chivo Mono Medium", "Chivo Mono", monospace',
    fontWeight: 400,
    fontSize: "14px",
    lineHeight: "130%",
    letterSpacing: "0%",
  };

  const darkStyles = {
    fontSize: "12px",
    fontWeight: 700,
    letterSpacing: "2px",
  };

  return (
    <Link
      href={href}
      className={`group/link inline-flex items-center gap-1.5 uppercase transition-colors duration-300 relative pb-0.5 select-none ${
        isLight
          ? "text-[#00B4FD] hover:text-[#031E2A]"
          : "text-[#00B4FD] hover:text-white"
      } ${className}`}
      style={isLight ? lightStyles : darkStyles}
    >
      <span className="relative">
        {text}
        
        {/* Animated completing gradient underline */}
        <span
          className={`absolute -bottom-0.5 left-0 h-[1.5px] w-full origin-left scale-x-0 group-hover/link:scale-x-100 transition-transform duration-300 ease-out rounded-full ${
            isLight
              ? ""
              : "bg-[linear-gradient(90deg,#00B4FD,#ffffff,#00B4FD)] bg-[length:200%_auto] animate-gradient-shift"
          }`}
          style={
            isLight
              ? { background: "linear-gradient(95.48deg, #00B4FD -79.76%, #003ACE 91.37%)" }
              : {}
          }
        />
      </span>
      
      {/* Arrow with translate-x animation */}
      <span className="transition-transform duration-300 ease-out group-hover/link:translate-x-1 select-none">
        ➔
      </span>
    </Link>
  );
}
