import type { Metadata } from "next";
import { ProductCard } from "@/components/products/product-card";
import { getProducts } from "@/lib/products";

export const instant = false;

export const metadata: Metadata = {
  title: "Boutique",
  description: "Découvrez les produits naturels Racine D'or : farines, produits pour enfants et flocons d'avoine.",
};

export default async function BoutiquePage() {
  const products = await getProducts();

  return (
    <section className="min-h-[60vh] bg-cream px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-nature">Boutique</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-forest">Nos produits naturels</h1>
        <p className="mt-4 max-w-2xl text-ink/75">
          Produits lus depuis Supabase quand les clés sont configurées, avec fallback local si Supabase n’est pas disponible.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
