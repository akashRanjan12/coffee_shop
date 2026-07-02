"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { galleryImages } from "@/data/gallery";
import { cn } from "@/lib/utils";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, X, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const [hearts, setHearts] = useState<{ id: string; x: number; y: number }[]>([]);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const navigate = useCallback(
    (dir: 1 | -1) => {
      if (lightboxIndex === null) return;
      setLightboxIndex((lightboxIndex + dir + galleryImages.length) % galleryImages.length);
    },
    [lightboxIndex]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") navigate(1);
      if (e.key === "ArrowLeft") navigate(-1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, navigate]);

  const handleDoubleClick = (id: string, e: React.MouseEvent) => {
    setLiked((prev) => new Set(prev).add(id));
    const heart = { id: `${id}-${Date.now()}`, x: e.clientX, y: e.clientY };
    setHearts((prev) => [...prev, heart]);
    setTimeout(() => setHearts((prev) => prev.filter((h) => h.id !== heart.id)), 1000);
  };

  const spanClasses = {
    tall: "row-span-2",
    wide: "col-span-2",
    normal: "",
  };

  return (
    <section id="gallery" className="section-padding bg-cream dark:bg-dark-espresso">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="mb-12 text-center">
          <p className="mb-2 font-accent text-lg italic text-latte">Gallery</p>
          <h2 className="heading-lg text-espresso dark:text-cream">Moments at Brew & Story</h2>
          <p className="text-body mx-auto mt-4 max-w-2xl">
            Double-click any photo to show some love. Explore our space, our craft, and our community.
          </p>
        </FadeIn>

        <div className="grid auto-rows-[200px] grid-cols-2 gap-4 md:grid-cols-4">
          {galleryImages.map((image, index) => (
            <FadeIn
              key={image.id}
              delay={index * 0.08}
              className={cn("group relative cursor-pointer overflow-hidden rounded-card", spanClasses[image.span ?? "normal"])}
            >
              <button
                className="relative h-full w-full"
                onClick={() => openLightbox(index)}
                onDoubleClick={(e) => handleDoubleClick(image.id, e)}
                aria-label={`View ${image.alt}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-espresso/70 to-transparent p-4 opacity-0 transition group-hover:opacity-100">
                  <p className="text-sm font-medium text-cream">{image.caption}</p>
                </div>
                {liked.has(image.id) && (
                  <Heart className="absolute right-3 top-3 h-6 w-6 fill-red-500 text-red-500" />
                )}
              </button>
            </FadeIn>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 1.5, opacity: 0, y: -50 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed z-50"
            style={{ left: heart.x - 12, top: heart.y - 12 }}
          >
            <Heart className="h-6 w-6 fill-red-500 text-red-500" />
          </motion.div>
        ))}
      </AnimatePresence>

      <Dialog.Root open={lightboxIndex !== null} onOpenChange={(open) => !open && closeLightbox()}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-espresso/90 backdrop-blur-sm" />
          <Dialog.Content className="fixed inset-4 z-50 flex items-center justify-center md:inset-10">
            {lightboxIndex !== null && (
              <div className="relative max-h-full max-w-4xl">
                <Image
                  src={galleryImages[lightboxIndex].src}
                  alt={galleryImages[lightboxIndex].alt}
                  width={1200}
                  height={800}
                  className="max-h-[80vh] w-auto rounded-card object-contain"
                />
                <p className="mt-4 text-center text-cream">
                  {galleryImages[lightboxIndex].caption}
                </p>
                <button
                  onClick={() => navigate(-1)}
                  className="absolute left-0 top-1/2 -translate-x-full -translate-y-1/2 p-2 text-cream hover:text-latte md:-left-12"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-8 w-8" />
                </button>
                <button
                  onClick={() => navigate(1)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full p-2 text-cream hover:text-latte md:-right-12"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-8 w-8" />
                </button>
                <Dialog.Close asChild>
                  <button
                    className="absolute -right-2 -top-2 rounded-full bg-cream p-2 text-espresso md:-right-4 md:-top-4"
                    aria-label="Close lightbox"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </Dialog.Close>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
