"use client";

import dynamic from "next/dynamic";
import { Button } from "@/components/ui/Button";
import { WeatherGreeting } from "@/components/widgets/WeatherGreeting";
import { useMouseParallax } from "@/hooks/useMouseParallax";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const CoffeeCupScene = dynamic(
  () => import("@/components/three/CoffeeCupScene").then((m) => m.CoffeeCupScene),
  { ssr: false, loading: () => <div className="h-full w-full animate-pulse bg-latte/10" /> }
);

function TypewriterText({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState("");
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) {
      setDisplayed(text);
      return;
    }
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, 60);
    return () => clearInterval(interval);
  }, [text, reduced]);

  return (
    <span>
      {displayed}
      {!reduced && displayed.length < text.length && (
        <span className="animate-pulse">|</span>
      )}
    </span>
  );
}

function FloatingBeans() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute h-3 w-5 animate-beanFloat rounded-full bg-espresso/20"
          style={{
            left: `${(i * 17 + 5) % 95}%`,
            top: `${(i * 23 + 10) % 80}%`,
            animationDelay: `${i * 0.5}s`,
            transform: `rotate(${i * 30}deg)`,
          }}
        />
      ))}
    </div>
  );
}

export function Hero() {
  const parallax = useMouseParallax(15);
  const isMobile = useMediaQuery("(max-width: 768px)");
  const reduced = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-espresso via-golden-brown to-cream"
    >
      <FloatingBeans />

      {!isMobile && !reduced && (
        <div
          className="absolute right-0 top-0 h-full w-1/2 opacity-80"
          style={{ transform: `translate(${parallax.x}px, ${parallax.y}px)` }}
        >
          <CoffeeCupScene mouseX={parallax.x / 15} mouseY={parallax.y / 15} />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-32">
        <motion.div style={{ transform: `translate(${parallax.x * 0.3}px, ${parallax.y * 0.3}px)` }}>
          <WeatherGreeting />

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-heading text-5xl font-bold leading-tight text-cream md:text-6xl lg:text-7xl"
          >
            <TypewriterText text="Where Every Cup Tells a Story" />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-6 max-w-xl text-lg text-cream/85 md:text-xl"
          >
            Artisan coffee crafted with passion, served with love. Experience the warmth of our
            premium brews before you even walk through our door.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button asChild size="lg">
              <Link href="#menu">Explore Menu</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-cream text-cream hover:bg-cream/10"
            >
              <Link href="#about">Our Story</Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream/70 transition hover:text-cream"
        aria-label="Scroll to about section"
      >
        <ChevronDown className="h-8 w-8 animate-bounceSlow" />
      </motion.a>

      {(isMobile || reduced) && (
        <div className="absolute bottom-20 right-6 opacity-30" aria-hidden="true">
          <div className="h-24 w-16 animate-float rounded-b-3xl rounded-t-lg bg-latte/40" />
        </div>
      )}
    </section>
  );
}
