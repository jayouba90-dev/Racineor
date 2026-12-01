import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Leaf, ShoppingCart } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-cream px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16" aria-labelledby="hero-title">
      <Image
        src="/images/family-background.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none -z-20 object-cover"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-cream/95 via-cream/85 to-cream/55" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-gold/15 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-nature/15 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="hero-reveal max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-nature/20 bg-white/70 px-4 py-2 text-sm font-extrabold uppercase tracking-[0.16em] text-forest">
            <Leaf className="h-4 w-4 text-nature" aria-hidden="true" />
            Produits naturels & nutritifs
          </p>

          <h1 id="hero-title" className="mt-6 font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-forest sm:text-6xl lg:text-7xl">
            {siteConfig.name}
            <span className="mt-3 block text-4xl leading-tight text-ink sm:text-5xl lg:text-6xl">
              Bien manger,
              <span className="relative ml-3 inline-block font-script text-nature">
                mieux vivre
                <span className="absolute -bottom-3 left-0 right-0 h-1 rounded-full bg-gold" aria-hidden="true" />
              </span>
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-ink/75">
            Des produits naturels et nutritifs pour toute la famille.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/boutique"
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-forest px-7 py-4 text-base font-extrabold text-cream shadow-lg shadow-forest/20 transition duration-300 hover:-translate-y-0.5 hover:bg-[#0f3f22] hover:shadow-xl focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-gold"
            >
              <ShoppingCart className="h-5 w-5" aria-hidden="true" />
              Commander maintenant
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="hero-visual relative" aria-label="Visuel principal Racine D'or">
          <div className="hero-orb absolute -right-4 -top-4 h-32 w-32 rounded-full bg-gold/20 blur-2xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] border border-gold/30 bg-gradient-to-br from-white via-beige to-[#e9f3df] p-5 shadow-2xl shadow-forest/15 sm:p-8">
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-nature/15 to-transparent" aria-hidden="true" />
            <div className="relative grid gap-4">
              <div className="rounded-3xl bg-white/80 p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <Image src="/images/logo-racine-dor.png" alt="Logo Racine D'or" width={798} height={367} className="h-14 w-auto max-w-[150px] object-contain" />
                  <div>
                    <p className="font-display text-lg font-extrabold text-forest">{siteConfig.name}</p>
                    <p className="text-sm font-semibold text-ink/70">{siteConfig.slogan}</p>
                  </div>
                </div>
                <p className="mt-4 rounded-2xl bg-cream p-4 text-sm leading-6 text-ink/75">
                  Famille africaine, repas sain, produits au premier plan.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <ProductTile label="Farine de cossette d'igname" />
                <ProductTile label="Farine pour enfant" />
                <ProductTile label="Flocons d'avoine" />
              </div>
              <div className="flex flex-wrap gap-2">
                <NatureChip label="Ignames" />
                <NatureChip label="Bol de farine" />
                <NatureChip label="Flocons d'avoine" />
                <NatureChip label="Feuilles vertes" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductTile({ label }: { label: string }) {
  return (
    <div className="rounded-2xl border border-nature/15 bg-white p-3 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="mx-auto mb-2 h-12 w-12 rounded-xl bg-beige" aria-hidden="true" />
      <p className="text-xs font-extrabold leading-4 text-forest">{label}</p>
    </div>
  );
}

function NatureChip({ label }: { label: string }) {
  return (
    <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-forest shadow-sm">{label}</span>
  );
}
