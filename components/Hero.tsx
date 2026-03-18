"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-muted/50 to-background">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/leistungen-aussen/fassaden-640x360.jpg"
          alt="Fassadenmalerarbeiten – Malergeschäft De Biasi"
          fill
          className="object-cover opacity-60"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </div>
      <div className="container relative z-10 mx-auto px-4 py-10 sm:py-14 md:py-20 lg:py-24">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-primary font-medium mb-4"
          >
            Seit 1998 · Handwerk aus Ebikon
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-4 sm:mb-6"
          >
            Malerarbeiten mit Präzision und Leidenschaft – seit 1998
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl"
          >
            Wir bringen Farbe in Ihr Leben. Unsere langjährige Erfahrung mit allen Arbeiten rund um Farben garantiert Ihnen Zufriedenheit – innen und aussen, mit genormten Farben oder Ihrer individuellen Wunschfarbe.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4"
          >
            <Link
              href="/dienstleistungen"
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3.5 text-base font-medium text-primary-foreground hover:bg-primary/90 transition-colors min-h-[44px]"
            >
              Unsere Dienstleistungen
            </Link>
            <Link
              href="/kontakt"
              className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3.5 text-base font-medium hover:bg-accent hover:text-accent-foreground transition-colors min-h-[44px]"
            >
              Kostenlose Offerte
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
