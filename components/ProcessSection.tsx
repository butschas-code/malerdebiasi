"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/data/business";
import { Phone, FileSearch, Brush, CheckCircle } from "lucide-react";

const stepIcons = [Phone, FileSearch, Brush, CheckCircle];

export function ProcessSection() {
  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <p className="text-primary font-medium mb-2">Ablauf</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            So arbeiten wir
          </h2>
          <p className="text-lg text-muted-foreground">
            Vom ersten Kontakt bis zur Übergabe – klar strukturiert, persönlich und zuverlässig.
          </p>
        </motion.div>

        <div className="grid gap-6 md:gap-8 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => {
            const Icon = stepIcons[i];
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="group"
              >
                <div className="rounded-xl border bg-card p-5 md:p-6 h-full transition-shadow hover:shadow-md">
                  <motion.div
                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                  >
                    <Icon className="h-6 w-6 group-hover:scale-110 transition-transform" />
                  </motion.div>
                  <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
