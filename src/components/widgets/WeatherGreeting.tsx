"use client";

import { useEffect, useState } from "react";
import { Cloud, CloudRain, Sun } from "lucide-react";

export function WeatherGreeting() {
  const [greeting, setGreeting] = useState<string | null>(null);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting("Good morning! Start with our signature espresso.");
    } else if (hour < 17) {
      setGreeting("Good afternoon! How about a refreshing cold brew?");
    } else {
      setGreeting("Good evening! A warm caramel latte sounds perfect.");
    }
  }, []);

  if (!greeting) return null;

  const Icon = greeting.includes("cold") ? CloudRain : greeting.includes("morning") ? Sun : Cloud;

  return (
    <div className="mb-6 inline-flex items-center gap-2 rounded-pill glass px-4 py-2 text-sm text-cream/90">
      <Icon className="h-4 w-4 text-latte" />
      {greeting}
    </div>
  );
}
