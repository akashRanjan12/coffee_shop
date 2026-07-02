"use client";

import { Counter } from "@/components/animations/Counter";
import { FadeIn } from "@/components/animations/FadeIn";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { Card } from "@/components/ui/Card";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import Image from "next/image";
import { useRef } from "react";

const stats = [
  { value: 10, suffix: "+", label: "Years of Excellence" },
  { value: 50, suffix: "+", label: "Coffee Varieties" },
  { value: 1000, suffix: "+", label: "Happy Customers" },
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !imageRef.current) return;

      gsap.to(imageRef.current, {
        yPercent: -15,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  return (
    <section id="about" ref={sectionRef} className="section-padding relative overflow-hidden bg-cream dark:bg-dark-espresso">
      <span
        className="absolute left-4 top-1/2 hidden -translate-y-1/2 font-heading text-8xl font-bold text-espresso/5 dark:text-cream/5 lg:block"
        aria-hidden="true"
      >
        01
      </span>

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <FadeIn direction="left">
          <div ref={imageRef} className="group relative overflow-hidden rounded-hero shadow-2xl">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80"
                alt="Cozy coffee shop interior with warm lighting"
                fill
                className="object-cover transition duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 to-transparent" />
            </div>
          </div>
        </FadeIn>

        <div>
          <FadeIn>
            <p className="mb-2 font-accent text-lg italic text-latte">Our Story</p>
            <h2 className="heading-lg mb-6 text-espresso dark:text-cream">
              <Stagger className="inline">
                {"Crafted with Passion, Served with Love".split(" ").map((word, i) => (
                  <StaggerItem key={i} className="mr-[0.3em] inline-block">
                    {word}
                  </StaggerItem>
                ))}
              </Stagger>
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-body mb-6">
              Since 2014, Brew & Story has been more than a coffee shop — it&apos;s a sanctuary for
              coffee lovers. We source the finest beans from sustainable farms around the world,
              roast them in small batches, and craft each cup with meticulous care.
            </p>
            <p className="text-body mb-8">
              Every visit is an experience. From the aroma that greets you at the door to the last
              sip of your perfectly balanced brew, we pour our heart into every detail.
            </p>
          </FadeIn>

          <Stagger className="mb-10 grid grid-cols-3 gap-4">
            {stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="text-center">
                  <p className="font-heading text-3xl font-bold text-latte md:text-4xl">
                    <Counter target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-xs text-espresso/60 dark:text-cream/60 md:text-sm">
                    {stat.label}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <FadeIn delay={0.4}>
            <Card hover className="group max-w-sm cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-card">
                  <Image
                    src="https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=200&q=80"
                    alt="Signature caramel latte"
                    fill
                    className="object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-latte">
                    Signature Drink
                  </p>
                  <p className="font-heading text-lg font-semibold text-espresso dark:text-cream">
                    Caramel Latte
                  </p>
                  <p className="text-sm text-espresso/60 dark:text-cream/60">
                    Our most beloved creation
                  </p>
                </div>
              </div>
            </Card>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
