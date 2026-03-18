"use client";

import { motion } from "framer-motion";
import { business } from "@/data/business";
import { Mail, Phone } from "lucide-react";
import { ContactForm } from "./ContactForm";

export function ContactSection() {
  return (
    <section id="kontakt" className="py-12 md:py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Kontakt
          </h2>
          <p className="text-lg text-muted-foreground">
            Wir freuen uns auf Ihre Nachricht. Gerne beraten wir Sie zu Ihrem Malerprojekt.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="font-semibold text-lg mb-4">{business.name}</h3>
              <p className="text-muted-foreground mb-4">
                {business.location.street}
                <br />
                {business.location.postalCode} {business.location.city}, {business.location.country}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <p className="text-sm font-medium">Telefon</p>
                  <a
                    href={`tel:${business.contact.phone.replace(/\s/g, "")}`}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {business.contact.phone}
                  </a>
                  <br />
                  <a
                    href={`tel:${business.contact.mobile.replace(/\s/g, "")}`}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {business.contact.mobile}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <p className="text-sm font-medium">E-Mail</p>
                  <a
                    href={`mailto:${business.contact.email}`}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {business.contact.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
