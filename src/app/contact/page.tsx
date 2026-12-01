import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contacter Racine D'or pour une question, une commande ou un partenariat.",
};

export default function ContactPage() {
  return (
    <section className="bg-cream px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl rounded-3xl border border-forest/10 bg-white p-6 sm:p-8">
        <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-nature">Contact</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-forest">Parlons de votre projet</h1>
        <p className="mt-4 text-ink/75">Formulaire prêt à brancher à Supabase, Vercel ou un service email. En attendant, utilisez l’email.</p>
        <a href={`mailto:${siteConfig.email}`} className="mt-6 inline-flex rounded-full bg-forest px-5 py-3 font-extrabold text-cream">
          {siteConfig.email}
        </a>
      </div>
    </section>
  );
}
