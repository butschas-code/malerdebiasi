import type { Metadata } from "next";
import { DienstleistungenContent } from "@/components/DienstleistungenContent";

export const metadata: Metadata = {
  title: "Dienstleistungen",
  description:
    "Malerarbeiten innen und aussen: Innenarbeiten, Fassaden, Schimmelsanierung, Tapeten, dekorative Techniken, Betonsanierung, ökologische Lösungen.",
};

export default function DienstleistungenPage() {
  return <DienstleistungenContent />;
}
