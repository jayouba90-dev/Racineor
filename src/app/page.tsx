import { Advantages } from "@/components/marketing/advantages";
import { Hero } from "@/components/marketing/hero";
import { ProductCard } from "@/components/products/product-card";
import { getProducts } from "@/lib/products";

export const instant = false;

export default async function Home() {
  const products = await getProducts();

  return (
    <>
      <Hero />
      <Advantages />
      <section className="bg-cream px-4 py-16 sm:px-6 lg:px-8 lg:py-24" aria-labelledby="produits-title">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-nature">Notre sélection</p>
            <h2 id="produits-title" className="mt-3 font-display text-3xl font-extrabold text-forest sm:text-4xl">
              Des produits naturels pour toute la famille
            </h2>
            <p className="mt-4 text-base leading-7 text-ink/75">
              Architecture prête pour ajouter facilement de nouveaux produits, catégories et fonctionnalités.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
