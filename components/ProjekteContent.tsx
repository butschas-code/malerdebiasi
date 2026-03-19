"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { projectGalleryImages } from "@/data/business";

export function ProjekteContent() {
  const [index, setIndex] = useState(0);
  const total = projectGalleryImages.length;

  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + total) % total),
    [total]
  );

  useEffect(() => {
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [next]);

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header – local image */}
      <header className="relative overflow-hidden">
        <div className="relative aspect-[21/9] min-h-[160px] sm:min-h-[200px] w-full md:min-h-[300px]">
          <Image
            src="/images/projekte/projekte-header.jpg"
            alt="Projekte – Malergeschäft De Biasi"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6 md:p-16">
            <div className="container mx-auto px-4">
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl"
              >
                Projekte
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.6 }}
                className="mt-3 max-w-2xl text-lg text-muted-foreground md:text-xl"
              >
                Beispiele ausgeführter Arbeiten.
              </motion.p>
            </div>
          </div>
        </div>
      </header>

      {/* Carousel – Apple-inspired */}
      <section className="px-4 py-10 sm:py-14 md:py-24">
        <div className="container mx-auto max-w-4xl">
          <p className="text-center text-muted-foreground text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 sm:mb-12 md:mb-16">
            Hier sehen Sie eine Auswahl unserer realisierten Projekte – von Wohnungen und Gewerberäumen bis zu Fassaden und Sonderaufträgen. Jedes Projekt wird von uns mit derselben Sorgfalt und Qualität umgesetzt.
          </p>
          <div className="relative group">
            {/* Soft, elevated card */}
            <div className="relative overflow-hidden rounded-2xl sm:rounded-[28px] bg-white shadow-[0_4px_24px_-4px_rgba(0,0,0,0.08),0_8px_48px_-8px_rgba(0,0,0,0.12)] ring-1 ring-black/[0.04]">
              <div className="relative aspect-[4/3] md:aspect-[16/10] bg-neutral-100">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: 0.5,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={projectGalleryImages[index]}
                      alt={`Projekt ${index + 1}`}
                      fill
                      className="object-contain"
                      sizes="(max-width: 1024px) 100vw, 896px"
                      priority={index < 3}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Minimal nav – glass style */}
            <button
              type="button"
              onClick={prev}
              aria-label="Vorheriges Bild"
              className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-neutral-700 shadow-[0_2px_12px_rgba(0,0,0,0.08)] backdrop-blur-xl transition-all hover:bg-white hover:shadow-[0_4px_20px_rgba(0,0,0,0.12)] active:scale-95 md:left-6 md:h-12 md:w-12"
            >
              <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Nächstes Bild"
              className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-neutral-700 shadow-[0_2px_12px_rgba(0,0,0,0.08)] backdrop-blur-xl transition-all hover:bg-white hover:shadow-[0_4px_20px_rgba(0,0,0,0.12)] active:scale-95 md:right-6 md:h-12 md:w-12"
            >
              <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
            </button>
          </div>

          {/* Pill-style pagination - scrollable on mobile when many dots */}
          <div className="mt-6 sm:mt-8 flex justify-center overflow-x-auto pb-2 -mx-4 px-4">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-neutral-200/80 px-3 py-2 backdrop-blur-sm shrink-0">
              {projectGalleryImages.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Bild ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ease-out ${
                    i === index
                      ? "h-2 w-2 bg-neutral-600"
                      : "h-1.5 w-1.5 bg-neutral-400/60 hover:bg-neutral-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="border-t border-neutral-200/80 bg-white px-4 py-12 sm:py-16 text-center">
        <p className="text-muted-foreground text-sm sm:text-base mb-6 sm:mb-8 max-w-xl mx-auto">
          Haben Sie ein ähnliches Projekt vor oder möchten Sie etwas Besonderes realisieren? Gerne besprechen wir Ihre Ideen und erstellen eine unverbindliche Offerte – kontaktieren Sie uns.
        </p>
        <Link
          href="/kontakt"
          className="inline-flex items-center rounded-full bg-primary px-8 py-4 text-base font-medium text-primary-foreground shadow-[0_4px_14px_rgba(0,0,0,0.12)] transition-all hover:bg-primary/90 active:scale-[0.98]"
        >
          Jetzt Kontakt aufnehmen
        </Link>
      </div>
    </div>
  );
}
