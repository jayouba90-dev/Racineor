import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compte",
  description: "Votre compte Racine D'or.",
};

export default function ComptePage() {
  return (
    <section className="min-h-[60vh] bg-cream px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-extrabold text-forest">Compte utilisateur</h1>
        <p className="mt-3 text-ink/75">Route prête. Supabase Auth pourra être ajouté ici.</p>
      </div>
    </section>
  );
}
