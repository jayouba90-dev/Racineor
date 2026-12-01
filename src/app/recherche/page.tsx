import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recherche",
  description: "Rechercher dans les produits Racine D'or.",
};

export default function RecherchePage() {
  return (
    <section className="min-h-[60vh] bg-cream px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-extrabold text-forest">Recherche</h1>
        <p className="mt-3 text-ink/75">Route prête. La recherche produit sera branchée aux données et à Supabase.</p>
      </div>
    </section>
  );
}
