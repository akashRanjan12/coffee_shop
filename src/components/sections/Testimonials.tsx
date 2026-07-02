"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Star } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setFlipped(false);
      setTimeout(() => setActive((a) => (a + 1) % testimonials.length), 300);
    }, 5000);
    return () => clearInterval(interval);
  }, [paused]);

  const current = testimonials[active];

  return (
    <section
      id="reviews"
      className="section-padding relative overflow-hidden bg-gradient-to-b from-espresso/5 to-cream dark:from-dark-surface/50 dark:to-dark-espresso"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute h-2 w-4 animate-beanFloat rounded-full bg-latte/20"
            style={{ left: `${i * 12}%`, top: `${(i * 17) % 90}%`, animationDelay: `${i * 0.7}s` }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-4xl">
        <FadeIn className="mb-12 text-center">
          <p className="mb-2 font-accent text-lg italic text-latte">Testimonials</p>
          <h2 className="heading-lg text-espresso dark:text-cream">What Our Guests Say</h2>
        </FadeIn>

        <div
          className="perspective-1000 mx-auto max-w-lg"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, rotateY: 90 }}
              animate={{ opacity: 1, rotateY: flipped ? 180 : 0 }}
              exit={{ opacity: 0, rotateY: -90 }}
              transition={{ duration: 0.5 }}
              onClick={() => setFlipped(!flipped)}
              className="cursor-pointer"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="rounded-hero bg-white p-8 shadow-2xl dark:bg-dark-surface md:p-12">
                {!flipped ? (
                  <>
                    <div className="mb-4 flex gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={cn(
                            "h-5 w-5",
                            s <= current.rating ? "fill-latte text-latte" : "text-espresso/20"
                          )}
                        />
                      ))}
                    </div>
                    <blockquote className="font-accent text-xl italic leading-relaxed text-espresso dark:text-cream md:text-2xl">
                      &ldquo;{current.quote}&rdquo;
                    </blockquote>
                    <p className="mt-6 text-sm text-espresso/50 dark:text-cream/50">
                      Tap to see photo
                    </p>
                  </>
                ) : (
                  <div className="flex flex-col items-center">
                    <div className="relative mb-4 h-24 w-24 overflow-hidden rounded-full">
                      <Image src={current.image} alt={current.name} fill className="object-cover" />
                    </div>
                    <p className="font-heading text-xl font-semibold text-espresso dark:text-cream">
                      {current.name}
                    </p>
                    <p className="text-latte">{current.location}</p>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setFlipped(false);
                setActive(i);
              }}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === active ? "w-8 bg-latte" : "w-2 bg-espresso/20 dark:bg-cream/20"
              )}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
