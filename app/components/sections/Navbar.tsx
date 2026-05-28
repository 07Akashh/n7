"use client";

import Button from "@/app/components/ui/Button";
import { NAVBAR_DATA } from "@/app/lib/constants";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const waitFor = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));

  const scrollToSection = async (value: string) => {
    if (value.startsWith("/")) {
      router.push(value);
      return;
    }

    const id = value.startsWith("#") ? value.slice(1) : value;

    if (pathname !== "/") {
      router.push("/");
      await waitFor(300);
    }

    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    tryScroll();

    setTimeout(tryScroll, 200);
  };

  const navItems = NAVBAR_DATA.navItems;

  return (
    <header
      className={`fixed top-3.5 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 rounded-lg ${
        isScrolled
          ? "h-14 bg-[#2F2F2FB2]/70 backdrop-blur-xl scale-95 w-[90%] max-w-2xl"
          : "h-14 bg-[#2F2F2FB2] w-[95%] max-w-3xl"
      }`}
    >
      <div className="mx-auto h-full px-6 relative">
        <nav className="flex items-center justify-between h-full">
          <Link href={"/"} className="flex items-center gap-2">
            {/* <Command className="w-5 h-5 text-primary" /> */}
            <span className="font-bold text-base">{NAVBAR_DATA.brandLabel}</span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="text-sm text-white/85 hover:text-white transition-all duration-300"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop Action Button */}
          <div className="hidden md:flex items-center gap-6">
            <Button
              onClick={() => scrollToSection("#contact")}
              size="sm"
              variant="outlined"
              className="h-auto py-1.5"
            >
              {NAVBAR_DATA.ctaLabel}
            </Button>
          </div>

          {/* Mobile Toggle Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-11 h-11 flex items-center justify-center rounded-lg border border-white/10 bg-white/4 text-white hover:bg-white/8 transition-all"
              aria-label="Toggle Menu"
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <X size={18} />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Menu size={18} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </div>

      {/* Premium Mobile Dropdown Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "top center" }}
            className="absolute left-0 right-0 top-16 bg-background-3/98 backdrop-blur-3xl border border-white/10 rounded-2xl p-5 shadow-[0_30px_60px_rgba(0,0,0,0.6)] flex flex-col gap-4 mx-3"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setIsMobileMenuOpen(false);
                      scrollToSection(item.href);
                    }}
                    className="block py-3 px-4 text-base font-medium text-white/85 hover:text-white hover:bg-white/4 rounded-lg transition-all"
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="h-px bg-white/5 w-full my-1" />

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="flex justify-center"
            >
              <Button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  scrollToSection("#contact");
                }}
                variant="filled"
                className="w-full"
              >
                {NAVBAR_DATA.ctaLabel}
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
