import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Impressum", robots: { index: false } };

// A German Impressum is required for most business-related sites. Fill in your real details.
export default function Impressum() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Impressum & Datenschutz" />
      <section className="mx-auto max-w-3xl space-y-4 px-5 py-16 text-muted">
        <p>Angaben gemäß § 5 DDG</p>
        <p>[Vollständiger Name]<br />[Straße, Hausnummer]<br />[PLZ] Berlin</p>
        <p>E-Mail: [E-Mail]</p>
        <p>
          Datenschutz: Diese Website setzt keine Tracking-Cookies. Eingaben im KI-Werbetext-Generator
          werden zur Erzeugung des Textes an einen KI-Anbieter übermittelt und nicht gespeichert.
          Angaben im Kontaktformular (Name, E-Mail, Firma, Nachricht) werden ausschließlich zur
          Beantwortung Ihrer Anfrage auf dem Server in Deutschland gespeichert und auf Wunsch gelöscht
          (Art. 6 Abs. 1 lit. b DSGVO).
        </p>
      </section>
    </>
  );
}
