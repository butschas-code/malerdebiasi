"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { business } from "@/data/business";
import { unsplashImages } from "@/data/images";

export function CtaSection() {
  return (
    <section className="relative py-12 md:py-16 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={unsplashImages.cta}
          alt=""
          fill
          className="object-cover opacity-30"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-primary/85" />
      </div>
      <div className="container relative z-10 mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-primary-foreground mb-4">
            Wir freuen uns, Ihr Projekt kennenzulernen
          </h2>
          <p className="text-base md:text-lg text-primary-foreground/90 mb-6 md:mb-8 max-w-2xl mx-auto">
            Ob Wohnung, Geschäftshaus oder Renovation – gerne beraten wir Sie persönlich und erstellen eine unverbindliche Offerte.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
            <Link
              href="/kontakt"
              className="inline-flex items-center justify-center rounded-md bg-primary-foreground px-6 py-4 min-h-[48px] text-base font-medium text-primary hover:bg-primary-foreground/90 transition-colors touch-manipulation"
            >
              Kostenlose Offerte anfragen
            </Link>
            <a
              href={`tel:${business.contact.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center justify-center rounded-md border-2 border-primary-foreground px-6 py-4 min-h-[48px] text-base font-medium text-primary-foreground hover:bg-primary-foreground/10 transition-colors touch-manipulation"
            >
              {business.contact.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
