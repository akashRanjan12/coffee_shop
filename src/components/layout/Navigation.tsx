"use client";

import { cn } from "@/lib/utils";
import { useUIStore, useThemeStore } from "@/store/uiStore";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";
import { ScrollProgress } from "./ScrollProgress";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const menuOpen = useUIStore((s) => s.menuOpen);
  const setMenuOpen = useUIStore((s) => s.setMenuOpen);
  const activeSection = useUIStore((s) => s.activeSection);
  const setActiveSection = useUIStore((s) => s.setActiveSection);
  const isDark = useThemeStore((s) => s.isDark);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);
  const progress = useScrollProgress();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks.map((l) => l.href.slice(1));
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.3 }
      );
      observer.observe(el);
      return observer;
    });

    return () => observers.forEach((o) => o?.disconnect());
  }, [setActiveSection]);

  return (
    <>
      <ScrollProgress />
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-50 transition-all duration-500",
          scrolled ? "glass py-3 shadow-lg" : "bg-transparent py-5"
        )}
      >
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-6"
          aria-label="Main navigation"
        >
          <Link href="#home" aria-label="Brew and Story home">
            <motion.div
              animate={{ scale: scrolled ? 0.9 : 1, opacity: scrolled ? 0.95 : 1 }}
              transition={{ duration: 0.3 }}
            >
              <Logo />
            </motion.div>
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "relative font-medium transition-colors hover:text-latte",
                    activeSection === link.href.slice(1)
                      ? "text-latte"
                      : "text-espresso dark:text-cream"
                  )}
                >
                  {link.label}
                  {activeSection === link.href.slice(1) && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 h-0.5 w-full bg-latte"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              onClick={toggleTheme}
              className="rounded-full p-2 text-espresso transition hover:bg-espresso/10 dark:text-cream dark:hover:bg-cream/10"
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <span className="rounded-pill bg-latte px-3 py-1 text-sm font-medium text-espresso">Available in Store</span>
          </div>

          <button
            className="rounded-soft p-2 lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <motion.div animate={{ rotate: menuOpen ? 90 : 0 }} transition={{ duration: 0.3 }}>
              {menuOpen ? (
                <X className="h-6 w-6 text-espresso dark:text-cream" />
              ) : (
                <Menu className="h-6 w-6 text-espresso dark:text-cream" />
              )}
            </motion.div>
          </button>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-0 top-[60px] z-40 glass lg:hidden"
            >
              <ul className="flex flex-col gap-6 p-8">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="text-2xl font-heading font-semibold text-espresso dark:text-cream"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
                <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                  <Button asChild className="w-full">
                    <Link href="#menu" onClick={() => setMenuOpen(false)}>
                      <span className="rounded-pill bg-latte px-3 py-1 text-sm font-medium text-espresso">Available in Store</span>
                    </Link>
                  </Button>
                </motion.li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <div
        className="pointer-events-none fixed left-0 top-0 z-[55] h-0.5 bg-gradient-to-r from-latte to-golden-brown opacity-50"
        style={{ width: `${progress}%`, maxWidth: '100%' }}
        aria-hidden="true"
      />
    </>
  );
}
