import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "Conseils, recettes et actualités Racine D'or.",
};

export default function BlogPage() {
  return (
    <section className="min-h-[60vh] bg-cream px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-nature">Blog</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-forest">Conseils, recettes et actualités</h1>
        <p className="mt-4 text-ink/75">Structure prête pour publier des articles. Aucun article n’est encore publié.</p>
      </div>
    </section>
  );
}
