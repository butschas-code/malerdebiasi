"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { services } from "@/data/business";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.12 } },
  hidden: {},
};

export function DienstleistungenContent() {
  return (
    <div className="min-h-screen">
      {/* Hero header with image */}
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative mb-12 md:mb-20 lg:mb-28 overflow-hidden"
      >
        <div className="relative aspect-[3/1] min-h-[200px] w-full sm:min-h-[240px] md:min-h-[320px]">
          <Image
            src="/images/dienstleistungen-header.jpg"
            alt="Dienstleistungen – Malergeschäft De Biasi"
            fill
            className="object-cover"
            priority
            sizes="100vw"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6 md:p-12 lg:p-16">
            <div className="container mx-auto px-4 sm:px-6">
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl"
              >
                Dienstleistungen
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.6 }}
                className="mt-2 sm:mt-3 max-w-2xl text-base text-muted-foreground sm:text-lg md:text-xl"
              >
                Präzision und Können in jeder Schicht. Von Innen- und
                Aussenarbeiten bis zu ökologischen Lösungen – Malerarbeiten aus
                einer Hand.
              </motion.p>
            </div>
          </div>
        </div>
      </motion.header>

      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="space-y-16 sm:space-y-20 md:space-y-24 lg:space-y-32"
        >
          {services.map((service, i) => (
            <motion.section
              key={service.id}
              id={service.id}
              variants={fadeUp}
              className="scroll-mt-28"
            >
              <div
                className={`flex flex-col gap-8 sm:gap-12 md:gap-16 lg:flex-row lg:items-center lg:gap-24 ${
                  i % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Service image */}
                <div className="lg:w-1/2 shrink-0">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl"
                  >
                    <Image
                      src={service.headerImage}
                      alt={service.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </motion.div>
                </div>

                {/* Service content */}
                <div className="lg:w-1/2 lg:py-8">
                  <h2 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 sm:mt-6 text-muted-foreground text-sm sm:text-base leading-relaxed md:text-lg">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Service items grid with images */}
              <div className="mt-12 sm:mt-16 md:mt-20 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10 items-stretch">
                {service.items.map((item) => (
                  <motion.div
                    key={item.title}
                    variants={fadeUp}
                    className="group h-full"
                  >
                    <div className="flex h-full flex-col overflow-hidden rounded-xl border bg-card">
                      <div className="relative aspect-[4/3] shrink-0 overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        />
                      </div>
                      <div className="p-4 sm:p-6">
                        <h3 className="font-semibold text-sm sm:text-base">{item.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-16 sm:mt-20 md:mt-24 py-12 sm:py-16 text-center"
        >
          <p className="text-muted-foreground text-sm sm:text-base mb-6 sm:mb-8">
            Haben Sie ein Projekt? Wir beraten Sie gerne.
          </p>
          <Link
            href="/kontakt"
            className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-primary px-6 py-3.5 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90 sm:px-8 sm:py-4"
          >
            Offerte anfragen
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
