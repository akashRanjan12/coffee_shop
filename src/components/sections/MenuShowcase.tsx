"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { menuCategories, menuItems } from "@/data/menu";
import { formatPrice, cn } from "@/lib/utils";
import type { MenuCategory } from "@/types";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Star, Wheat } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";

const MenuCarousel3D = dynamic(
  () => import("@/components/three/MenuCarousel3D").then((m) => m.MenuCarousel3D),
  { ssr: false, loading: () => <div className="h-64 animate-pulse rounded-card bg-latte/10" /> }
);

const dietaryIcons = {
  vegan: Leaf,
  "gluten-free": Wheat,
  "dairy-free": Leaf,
  vegetarian: Leaf,
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={cn(
            "h-4 w-4",
            star <= Math.round(rating)
              ? "fill-latte text-latte"
              : "fill-none text-espresso/20 dark:text-cream/20"
          )}
        />
      ))}
    </div>
  );
}

export function MenuShowcase() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("all");

  const filtered =
    activeCategory === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  const featured3D = menuItems
    .filter((i) => i.featured)
    .slice(0, 4)
    .map((i) => ({ name: i.name.split(" ")[0] ?? i.name, color: "#8B6B4D" }));

  const handleOrder = (name: string) => {
    toast.success(`${name} added to your order!`);
  };

  return (
    <section id="menu" className="section-padding bg-espresso/5 dark:bg-dark-surface/30">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="mb-12 text-center">
          <p className="mb-2 font-accent text-lg italic text-latte">Our Menu</p>
          <h2 className="heading-lg text-espresso dark:text-cream">Crafted to Perfection</h2>
          <p className="text-body mx-auto mt-4 max-w-2xl">
            From bold espressos to delicate pastries, every item is made with premium ingredients
            and artisan techniques.
          </p>
        </FadeIn>

        <FadeIn className="mb-8 hidden h-64 lg:block">
          <MenuCarousel3D items={featured3D} />
        </FadeIn>

        <FadeIn className="mb-10 flex flex-wrap justify-center gap-2">
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "rounded-pill px-5 py-2 text-sm font-medium transition-all duration-300",
                activeCategory === cat.id
                  ? "bg-latte text-espresso shadow-md"
                  : "bg-white/50 text-espresso hover:bg-latte/50 dark:bg-dark-surface dark:text-cream"
              )}
            >
              {cat.label}
            </button>
          ))}
        </FadeIn>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Card
                  hover
                  className={cn(
                    "group overflow-hidden p-0",
                    item.drinkOfDay && "ring-2 ring-latte shadow-latte/20 shadow-xl"
                  )}
                >
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    {item.drinkOfDay && (
                      <span className="absolute left-3 top-3 rounded-pill bg-latte px-3 py-1 text-xs font-bold text-espresso shadow animate-pulseSoft">
                        Drink of the Day
                      </span>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 to-transparent opacity-0 transition group-hover:opacity-100" />
                  </div>

                  <div className="p-5">
                    <div className="mb-2 flex items-start justify-between">
                      <h3 className="font-heading text-lg font-semibold text-espresso dark:text-cream">
                        {item.name}
                      </h3>
                      <span className="font-heading text-lg font-bold text-latte">
                        {formatPrice(item.price)}
                      </span>
                    </div>
                    <p className="mb-3 text-sm text-espresso/60 dark:text-cream/60 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="mb-4 flex items-center justify-between">
                      <StarRating rating={item.rating} />
                      <div className="flex gap-1">
                        {item.dietary.map((d) => {
                          const Icon = dietaryIcons[d];
                          return (
                            <span
                              key={d}
                              title={d}
                              className="rounded-full bg-fresh-green/10 p-1 text-fresh-green"
                            >
                              <Icon className="h-3 w-3" />
                            </span>
                          );
                        })}
                      </div>
                    </div>
                    <span className="rounded-pill bg-latte px-3 py-1 text-sm font-medium text-espresso">Available in Store</span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
