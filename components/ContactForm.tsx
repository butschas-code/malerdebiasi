"use client";

import Link from "next/link";
import { useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("idle");
    // Form is structured for future integration with Formspree, Resend, etc.
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    try {
      // Placeholder: Replace with actual form handler (email API, Formspree, etc.)
      console.log("Form submitted:", data);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="rounded-xl border bg-card p-4 sm:p-6 md:p-8">
      <h3 className="text-xl font-semibold mb-2">Kontaktformular</h3>
      <p className="text-muted-foreground text-sm mb-6">
        Senden Sie uns Ihre Anfrage – wir melden uns zeitnah bei Ihnen.
      </p>

      {status === "success" && (
        <p className="mb-4 rounded-md bg-green-50 border border-green-200 p-3 text-sm text-green-800">
          Vielen Dank für Ihre Nachricht – Sie hören bald von uns.
        </p>
      )}
      {status === "error" && (
        <p className="mb-4 rounded-md bg-red-50 border border-red-200 p-3 text-sm text-red-800">
          Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder kontaktieren Sie uns telefonisch.
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full rounded-md border border-input bg-background px-3 py-3 text-base min-h-[48px] sm:py-2 sm:text-sm sm:min-h-0"
            placeholder="Ihr Name"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            E-Mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded-md border border-input bg-background px-3 py-3 text-base min-h-[48px] sm:py-2 sm:text-sm sm:min-h-0"
            placeholder="ihre@email.ch"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium mb-1">
            Telefon
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="w-full rounded-md border border-input bg-background px-3 py-3 text-base min-h-[48px] sm:py-2 sm:text-sm sm:min-h-0"
            placeholder="+41 79 123 45 67"
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium mb-1">
            Nachricht
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            className="w-full rounded-md border border-input bg-background px-3 py-3 text-base sm:py-2 sm:text-sm resize-none min-h-[120px]"
            placeholder="Beschreiben Sie Ihr Projekt..."
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Es gilt unsere{" "}
          <Link href="/datenschutz" className="underline hover:text-foreground">
            Datenschutzerklärung
          </Link>
          .
        </p>
        <button
          type="submit"
          className="w-full rounded-md bg-primary px-4 py-4 min-h-[48px] text-base font-medium text-primary-foreground hover:bg-primary/90 transition-colors touch-manipulation"
        >
          Absenden
        </button>
      </form>
    </div>
  );
}
