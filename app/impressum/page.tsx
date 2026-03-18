import type { Metadata } from "next";
import { business } from "@/data/business";
import { unsplashImages } from "@/data/images";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum und Angaben gemäss Art. 2 ff. ZGB für Malergeschäft De Biasi.",
};

export default function ImpressumPage() {
  return (
    <div>
      <PageHeader
        title="Impressum"
        imageSrc={unsplashImages.pageImpressum}
        imageAlt="Malergeschäft De Biasi"
      />
      <div className="container mx-auto px-4 py-12 md:py-16 max-w-3xl">
        <div className="prose prose-neutral dark:prose-invert">
          <p className="text-muted-foreground">
            {/* PLACEHOLDER: Replace with actual legal content from debiasi.ch/impressum.html */}
            Angaben gemäss Art. 2 ff. ZGB
          </p>
          <p className="mt-4">
            <strong>{business.name}</strong>
            <br />
            {business.location.street}
            <br />
            {business.location.postalCode} {business.location.city}
            <br />
            {business.location.country}
          </p>
          <p className="mt-4">
            E-Mail: {business.contact.email}
            <br />
            Telefon: {business.contact.phone}
          </p>
        </div>
      </div>
    </div>
  );
}
