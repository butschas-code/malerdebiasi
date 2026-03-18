"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { services } from "@/data/business";
import { unsplashImages } from "@/data/images";
import { Brush, TreePine, Leaf } from "lucide-react";

const icons: Record<string, typeof Brush> = {
  innen: Brush,
  aussen: TreePine,
  oekologie: Leaf,
};

const serviceImages: Record<string, string> = {
  innen: unsplashImages.serviceInnen,
  aussen: "/images/projekte/615378284_1451575933636301_7794259182340587959_n.jpg",
  oekologie: unsplashImages.serviceOekologie,
};

export function ServicesSection() {
  return (
    <section id="dienstleistungen" className="py-10 md:py-16 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-8 md:mb-12"
        >
          <h2 className="text-2xl md:text-4xl font-bold tracking-tight mb-3 md:mb-4">
            Dienstleistungen
          </h2>
          <p className="text-lg text-muted-foreground">
            Präzision und Können in jeder Schicht. Von Innen- und Aussenarbeiten bis zu ökologischen Lösungen – Malerarbeiten aus einer Hand.
          </p>
        </motion.div>

        <div className="grid gap-4 md:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = icons[service.id] ?? Brush;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-xl border bg-card hover:shadow-md transition-shadow"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={serviceImages[service.id]}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="p-4 md:p-6">
                  <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-2">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.shortDescription}</p>
                  <Link
                    href={`/dienstleistungen#${service.id}`}
                    className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1"
                  >
                    Mehr erfahren
                    <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-8 md:mt-12 text-center"
        >
          <Link
            href="/dienstleistungen"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-base font-medium hover:bg-accent transition-colors"
          >
            Alle Dienstleistungen im Detail
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
