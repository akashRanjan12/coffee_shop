"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { newsletterSchema, type NewsletterFormData } from "@/lib/validations/contact";
import { Logo } from "@/components/layout/Logo";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
  ArrowUp,
} from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#menu", label: "Menu" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

const hours = [
  { day: "Monday - Friday", time: "6:00 AM - 9:00 PM" },
  { day: "Saturday", time: "7:00 AM - 10:00 PM" },
  { day: "Sunday", time: "7:00 AM - 8:00 PM" },
];

export function Footer() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterFormData>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = async (data: NewsletterFormData) => {
    await new Promise((r) => setTimeout(r, 800));
    toast.success(`Welcome aboard, ${data.email}!`);
    reset();
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

  return (
    <footer className="bg-espresso text-cream dark:bg-dark-espresso">
      <div className="section-padding mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo className="mb-4 [&_span]:text-cream" />
            <p className="mb-6 text-cream/70">
              Where every cup tells a story. Artisan coffee crafted with passion since 2014.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Instagram, label: "Instagram", href: "#" },
                { icon: Facebook, label: "Facebook", href: "#" },
                { icon: Twitter, label: "Twitter", href: "#" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="rounded-full bg-cream/10 p-2 transition hover:scale-110 hover:bg-latte hover:text-espresso"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-heading text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group text-cream/70 transition hover:text-latte"
                  >
                    <span className="relative">
                      {link.label}
                      <span className="absolute -bottom-0.5 left-1/2 h-px w-0 bg-latte transition-all group-hover:left-0 group-hover:w-full" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-heading text-lg font-semibold">Contact</h3>
            <ul className="space-y-3 text-cream/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-latte" />
                123 Café Street, Connaught Place, New Delhi, 110001, India
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-latte" />
                (503) 555-BREW
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-latte" />
                hello@brewandstory.com
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-heading text-lg font-semibold">Opening Hours</h3>
            <ul className="mb-6 space-y-2">
              {hours.map(({ day, time }) => (
                <li
                  key={day}
                  className={`flex items-center gap-2 text-sm ${
                    day.includes(today.split(",")[0] ?? "") || day.includes(today)
                      ? "font-semibold text-latte"
                      : "text-cream/70"
                  }`}
                >
                  <Clock className="h-4 w-4 shrink-0" />
                  <span>
                    {day}: {time}
                  </span>
                </li>
              ))}
            </ul>

            <h3 className="mb-3 font-heading text-lg font-semibold">Newsletter</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
              <Input
                label="Your email"
                type="email"
                error={errors.email?.message}
                {...register("email")}
                className="dark:bg-dark-surface/50"
              />
              <Button type="submit" disabled={isSubmitting} size="sm" className="w-full">
                {isSubmitting ? "Subscribing..." : "Subscribe"}
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 md:flex-row">
          <p className="text-sm text-cream/50">
            &copy; {new Date().getFullYear()} Brew & Story. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-cream/50">
            <Link href="#" className="hover:text-latte">
              Terms
            </Link>
            <Link href="#" className="hover:text-latte">
              Privacy
            </Link>
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 rounded-pill bg-latte px-4 py-2 text-sm font-semibold text-espresso transition hover:scale-105"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
            Top
          </button>
        </div>
      </div>
    </footer>
  );
}
