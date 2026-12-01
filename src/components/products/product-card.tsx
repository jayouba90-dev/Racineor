import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group rounded-3xl border border-forest/10 bg-cream p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-nature/30 hover:shadow-xl">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-beige px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-forest">
          {product.category}
        </span>
        {product.badge ? <span className="rounded-full bg-gold px-3 py-1 text-xs font-extrabold text-forest">{product.badge}</span> : null}
      </div>
      <div className="relative my-5 aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-beige to-white">
        <Image
          src={product.imageSrc}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <h3 className="font-display text-xl font-extrabold text-forest">{product.name}</h3>
      <p className="mt-2 min-h-12 text-sm leading-6 text-ink/70">{product.shortDescription}</p>
      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="text-sm font-extrabold text-nature">
          {product.pricePerKg} {product.currency} / {product.unit}
        </span>
        <Link href="/boutique" className="rounded-full bg-forest px-4 py-2 text-sm font-extrabold text-cream transition hover:bg-[#0f3f22]">
          Voir
        </Link>
      </div>
    </article>
  );
}
