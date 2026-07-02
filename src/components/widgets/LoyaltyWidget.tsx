"use client";

import { useUIStore } from "@/store/uiStore";
import { Gift } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

export function LoyaltyWidget() {
  const loyaltyPoints = useUIStore((s) => s.loyaltyPoints);
  const addLoyaltyPoints = useUIStore((s) => s.addLoyaltyPoints);
  const progress = Math.min((loyaltyPoints % 500) / 500 * 100, 100);

  const handleCheckIn = () => {
    addLoyaltyPoints(25);
    toast.success("Checked in! +25 loyalty points");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="fixed bottom-6 right-6 z-40 hidden w-56 rounded-card glass p-4 shadow-lg md:block"
    >
      <div className="mb-2 flex items-center gap-2">
        <Gift className="h-5 w-5 text-latte" />
        <span className="font-heading font-semibold text-espresso dark:text-cream">Loyalty</span>
      </div>
      <p className="mb-2 text-sm text-espresso/70 dark:text-cream/70">{loyaltyPoints} points</p>
      <div className="mb-3 h-2 overflow-hidden rounded-full bg-espresso/10 dark:bg-cream/10">
        <motion.div
          className="h-full rounded-full bg-latte"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
      <button
        onClick={handleCheckIn}
        className="w-full rounded-pill bg-latte py-2 text-sm font-semibold text-espresso transition hover:scale-105"
      >
        Check In
      </button>
    </motion.div>
  );
}
