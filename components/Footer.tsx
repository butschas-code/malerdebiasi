import Link from "next/link";
import { Facebook } from "lucide-react";
import { business } from "@/data/business";

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-10 sm:py-12">
        <div className="grid gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-semibold text-lg mb-4">{business.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">{business.tagline}</p>
            <p className="text-sm text-muted-foreground">
              {business.location.street}
              <br />
              {business.location.postalCode} {business.location.city}
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Kontakt</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href={`tel:${business.contact.phone.replace(/\s/g, "")}`} className="hover:text-foreground transition-colors py-1 inline-block">
                  {business.contact.phone}
                </a>
              </li>
              <li>
                <a href={`tel:${business.contact.mobile.replace(/\s/g, "")}`} className="hover:text-foreground transition-colors py-1 inline-block">
                  {business.contact.mobile}
                </a>
              </li>
              <li>
                <a href={`mailto:${business.contact.email}`} className="hover:text-foreground transition-colors py-1 inline-block break-all">
                  {business.contact.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/dienstleistungen" className="hover:text-foreground transition-colors py-2 inline-block">
                  Dienstleistungen
                </Link>
              </li>
              <li>
                <Link href="/projekte" className="hover:text-foreground transition-colors py-2 inline-block">
                  Projekte
                </Link>
              </li>
              <li>
                <Link href="/kontakt" className="hover:text-foreground transition-colors py-2 inline-block">
                  Kontakt
                </Link>
              </li>
              <li>
                <Link href="/impressum" className="hover:text-foreground transition-colors py-2 inline-block">
                  Impressum
                </Link>
              </li>
              <li>
                <Link href="/datenschutz" className="hover:text-foreground transition-colors py-2 inline-block">
                  Datenschutz
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Werte</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {business.values.join(" · ")}
            </p>
            {business.social?.facebook && (
              <a
                href={business.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
                Facebook
              </a>
            )}
          </div>
        </div>

        <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t text-center text-sm text-muted-foreground px-2">
          © {new Date().getFullYear()} Malergeschäft De Biasi. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  );
}
