import type { Metadata } from "next";
import { unsplashImages } from "@/data/images";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: "Datenschutzerklärung von Malergeschäft De Biasi.",
};

export default function DatenschutzPage() {
  return (
    <div>
      <PageHeader
        title="Datenschutzerklärung"
        imageSrc={unsplashImages.pageDatenschutz}
        imageAlt="Datenschutz"
      />
      <div className="container mx-auto px-4 py-12 md:py-16 max-w-3xl">
        <div className="prose prose-neutral dark:prose-invert text-muted-foreground">
          {/* PLACEHOLDER: Replace with actual privacy policy - original at debiasi.ch/assets/files/Datenschutzerklrung-DeBiasi.pdf */}
          <p>
            Bitte ersetzen Sie diesen Platzhalter mit dem vollständigen Inhalt Ihrer Datenschutzerklärung. Die Original-Datenschutzerklärung finden Sie unter{" "}
            <a
              href="https://www.debiasi.ch/assets/files/Datenschutzerklrung-DeBiasi.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              debiasi.ch
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
