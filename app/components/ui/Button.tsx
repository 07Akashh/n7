"use client";

import type React from "react";
import Link from "next/link";
import { cn } from "@/app/lib/utils";

type ButtonVariant = "filled" | "outlined" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  className?: string;
  id?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function Button({
  children,
  variant = "filled",
  size = "md",
  href,
  onClick,
  className,
  id,
  type = "button",
  disabled = false,
}: ButtonProps) {
  const sizeStyles = {
    sm: "w-auto h-auto py-[8px] px-[20px] text-[13px] rounded-[6px]",
    md: "w-[210px] py-[15px] px-[51px] text-[15px] rounded-[10px]",
    lg: "w-[210px] py-[15px] px-[51px] text-[15px] rounded-[10px]",
  };

  const baseStyles = cn(
    "group relative overflow-hidden inline-flex items-center justify-center select-none whitespace-nowrap active:scale-[0.97] active:translate-y-[1px]",
    "gap-[8px] uppercase font-display leading-[1.3] font-normal transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
    sizeStyles[size]
  );

  const variantStyles = {
    filled: cn(
      "btn-gradient text-[#E9F4F9] border border-white/5 shadow-button",
      "hover:!bg-none hover:!bg-white hover:!text-[#0d0d0f] hover:!border-white hover:shadow-[0_12px_35px_rgba(0,58,206,0.35)]"
    ),
    outlined: cn(
      "border border-[#E9F4F9]/70 text-[#E9F4F9] bg-transparent",
      "hover:!bg-white hover:!text-[#0d0d0f] hover:!border-white hover:shadow-[0_12px_35px_rgba(233,244,249,0.12)]"
    ),
    ghost: cn(
      "text-[#E9F4F9]/70 bg-transparent",
      "hover:!bg-white hover:!text-[#0d0d0f] hover:shadow-[0_12px_30px_rgba(255,255,255,0.08)]"
    ),
  };

  const content = (
    <span className="relative z-10 flex items-center justify-center gap-2">
      {children}
    </span>
  );

  const shimmerSheen = (
    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent -translate-x-[150%] group-hover:animate-shimmer pointer-events-none z-20 transition-opacity duration-300 group-hover:opacity-0" />
  );

  if (href) {
    return (
      <Link
        href={href}
        id={id}
        onClick={onClick}
        className={cn(
          baseStyles,
          variantStyles[variant],
          disabled && "opacity-50 pointer-events-none",
          className
        )}
      >
        {shimmerSheen}
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      id={id}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        baseStyles,
        variantStyles[variant],
        disabled && "opacity-50 pointer-events-none",
        className
      )}
    >
      {shimmerSheen}
      {content}
    </button>
  );
}
