"use client";

import { useEffect, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const isTouch = useMediaQuery("(pointer: coarse)");

  useEffect(() => {
    if (isTouch) return;

    const move = (e: MouseEvent) => setPosition({ x: e.clientX, y: e.clientY });

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setHovering(!!target.closest("a, button, [role='button']"));
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", handleOver);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", handleOver);
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <>
      <div
        className="pointer-events-none fixed z-[9999] mix-blend-difference"
        style={{ left: position.x - 4, top: position.y - 4 }}
        aria-hidden="true"
      >
        <div className="h-2 w-2 rounded-full bg-cream" />
      </div>
      <div
        className="pointer-events-none fixed z-[9998] transition-all duration-200 ease-out"
        style={{
          left: position.x - (hovering ? 20 : 16),
          top: position.y - (hovering ? 20 : 16),
          width: hovering ? 40 : 32,
          height: hovering ? 40 : 32,
        }}
        aria-hidden="true"
      >
        <div className="h-full w-full rounded-full border border-latte/50" />
      </div>
    </>
  );
}
