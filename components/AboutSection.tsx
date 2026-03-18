"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { business } from "@/data/business";

export function AboutSection() {
  return (
    <section id="ueber-uns" className="py-12 md:py-16 bg-background scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 md:gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-primary font-medium mb-2">Unsere Geschichte</p>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight mb-4 md:mb-6">
              Über uns
            </h2>
            <p className="text-base md:text-lg text-muted-foreground mb-4">
              Das Malergeschäft De Biasi wurde im Jahre {business.founded} gegründet und ist seitdem in {business.location.city} ansässig.
            </p>
            <p className="text-muted-foreground mb-6">
              Unser wichtigstes Ziel ist eine zufriedene Kundschaft. Jahrzehntelange Erfahrung, die termingerechte, einwandfreie und saubere Ausführung bilden die Basis dafür.
            </p>
            <p className="text-muted-foreground mb-8">
              Qualität, Verlässlichkeit und Respekt – wir setzen auf Fachwissen und beraten Sie gerne zu allen Fragen rund um Farbe und Oberflächen.
            </p>
            <Link
              href="/kontakt"
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-base font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Kontakt aufnehmen
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="rounded-xl border p-6 md:p-8 bg-muted/50"
          >
            <h3 className="text-xl font-semibold mb-6">{business.location.region}</h3>
            <p className="text-muted-foreground mb-4">
              Das Malergeschäft De Biasi ist in Ebikon verwurzelt. Seit {business.founded} arbeiten wir für Privatkunden, Eigentümer und Verwaltungen in Ebikon, Luzern und Umgebung – mit kurzen Wegen und persönlichem Service.
            </p>
            <div className="space-y-2 text-sm">
              <p className="font-medium">{business.name}</p>
              <p className="text-muted-foreground">
                {business.location.street}, {business.location.postalCode} {business.location.city}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
