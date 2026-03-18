"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { benefits } from "@/data/business";
import { unsplashImages } from "@/data/images";
import { CheckCircle, Brush, Calendar, Palette } from "lucide-react";

const iconMap = {
  CheckCircle,
  Brush,
  Calendar,
  Palette,
};

const benefitImages = [
  unsplashImages.benefit1,
  unsplashImages.benefit2,
  unsplashImages.benefit3,
  unsplashImages.benefit4,
];

export function BenefitsSection() {
  return (
    <section className="py-10 md:py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <p className="text-primary font-medium mb-2">Unser Versprechen</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Unsere Stärken
          </h2>
          <p className="text-lg text-muted-foreground">
            Als erfahrener Handwerksbetrieb begleiten wir jedes Projekt vom ersten Kontakt bis zur Übergabe – persönlich und mit höchster Sorgfalt.
          </p>
        </motion.div>

        <div className="grid gap-6 md:gap-8 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, i) => {
            const Icon = iconMap[benefit.icon as keyof typeof iconMap] ?? CheckCircle;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group overflow-hidden rounded-xl border bg-card"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={benefitImages[i]}
                    alt={benefit.title}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                </div>
                <div className="p-4 md:p-6">
                  <div className="mb-3 inline-flex rounded-lg bg-primary/10 p-2">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
