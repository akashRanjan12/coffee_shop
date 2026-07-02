"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { Button } from "@/components/ui/Button";


import { Clock, Mail, MapPin, Phone } from "lucide-react";


import { motion } from "framer-motion";

export function Contact() {




  return (
    <section id="contact" className="section-padding bg-espresso text-cream dark:bg-dark-espresso">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="mb-12 text-center">
          <p className="mb-2 font-accent text-lg italic text-latte">Contact</p>
          <h2 className="heading-lg">Reserve Your Table</h2>
          <p className="mx-auto mt-4 max-w-2xl text-cream/70">
            Join us for an unforgettable coffee experience. Book a table or reach out — we&apos;d
            love to hear from you.
          </p>
        </FadeIn>

        <div className="grid gap-12 lg:grid-cols-2">
          <FadeIn direction="left">
            <div className="space-y-4">
            <p className="text-cream/70">
              Want to get in touch? Email us at <a href="mailto:hello@brewandstory.com" className="underline">hello@brewandstory.com</a>
              or call <a href="tel:+1503555BREW" className="underline">(503) 555‑BREW</a>.
            </p>
            <Button asChild>
              <a href="mailto:hello@brewandstory.com">Contact Me</a>
            </Button>
          </div>    </FadeIn>

          <FadeIn direction="right">
            <div className="space-y-8">
              <div className="overflow-hidden rounded-hero shadow-2xl">
                <iframe
                  title="Brew and Story location on Google Maps"
                  src="https://maps.google.com/maps?q=Portland+OR+coffee+shop&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="h-64 w-full border-0 md:h-80"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <ul className="space-y-4">
                {[
                  { icon: MapPin, text: "123 Artisan Lane, Coffee District, Portland OR 97201" },
                  { icon: Phone, text: "(503) 555-BREW" },
                  { icon: Mail, text: "hello@brewandstory.com" },
                  { icon: Clock, text: "Mon-Fri: 6AM-9PM | Sat-Sun: 7AM-10PM" },
                ].map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-start gap-4">
                    <span className="rounded-full bg-latte/20 p-2">
                      <Icon className="h-5 w-5 text-latte" />
                    </span>
                    <span className="text-cream/80">{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
