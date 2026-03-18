import type { Metadata } from "next";
import { ProjekteContent } from "@/components/ProjekteContent";

export const metadata: Metadata = {
  title: "Projekte",
  description:
    "Beispiele ausgeführter Projekte: Garage, Geräteraum, Kindergarten, Radiatorschwärzung, Fensterkasten, Türzargen, Wohnung, Schimmelpilzbehandlung.",
};

export default function ProjektePage() {
  return <ProjekteContent />;
}
