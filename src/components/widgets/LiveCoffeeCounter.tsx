"use client";

import { useEffect } from "react";
import { useUIStore } from "@/store/uiStore";
import { Coffee } from "lucide-react";
import { motion } from "framer-motion";

export function LiveCoffeeCounter() {
  const cupsBrewed = useUIStore((s) => s.cupsBrewed);
  const incrementCups = useUIStore((s) => s.incrementCups);

  useEffect(() => {
    const interval = setInterval(incrementCups, 5000);
    return () => clearInterval(interval);
  }, [incrementCups]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-6 left-6 z-40 hidden rounded-card glass px-4 py-3 shadow-lg md:flex md:items-center md:gap-3"
    >
      <Coffee className="h-5 w-5 text-latte" />
      <div>
        <p className="text-xs text-espresso/60 dark:text-cream/60">Cups brewed today</p>
        <p className="font-heading text-xl font-bold text-espresso dark:text-cream">{cupsBrewed}</p>
      </div>
    </motion.div>
  );
}
