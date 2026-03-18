import type { Metadata } from "next";
import { business } from "@/data/business";
import { ContactForm } from "@/components/ContactForm";
import { Mail, Phone, MapPin } from "lucide-react";
import { unsplashImages } from "@/data/images";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontaktieren Sie Malergeschäft De Biasi in Ebikon. Telefon, E-Mail oder Kontaktformular – wir melden uns zeitnah.",
};

export default function KontaktPage() {
  return (
    <div>
      <PageHeader
        title="Kontakt"
        description="Haben Sie Fragen oder wollen Sie uns etwas mitteilen? Wir melden uns rasch möglichst zurück."
        imageSrc={unsplashImages.pageKontakt}
        imageAlt="Persönliche Beratung"
      />
      <div className="container mx-auto px-4 py-10 md:py-16">

        <div className="grid gap-8 md:gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-semibold mb-4">{business.name}</h2>
              <div className="flex items-start gap-3 text-muted-foreground mb-4">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <p>
                  {business.location.street}
                  <br />
                  {business.location.postalCode} {business.location.city}
                  <br />
                  {business.location.country}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">Telefon</p>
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
                  <p className="text-sm font-medium text-foreground">E-Mail</p>
                  <a
                    href={`mailto:${business.contact.email}`}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {business.contact.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-xl border p-6 bg-muted/30">
              <h3 className="font-semibold mb-2">Schnelle Erreichbarkeit</h3>
              <p className="text-sm text-muted-foreground">
                Rufen Sie uns an oder schreiben Sie eine Nachricht – wir beraten Sie gerne zu Ihrem Malerprojekt und erstellen eine unverbindliche Offerte.
              </p>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </div>
  );
}
