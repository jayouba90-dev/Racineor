import type { Metadata } from "next";
import { Leaf, ShieldCheck, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "À propos",
  description: "Racine D'or est une marque africaine moderne de produits naturels et nutritifs pour toute la famille.",
};

const values = [
  { icon: Leaf, title: "Naturalité", text: "Ingrédients simples, qualité et bien-être." },
  { icon: ShieldCheck, title: "Confiance", text: "Professionnalisme, transparence et qualité garantie." },
  { icon: Sparkles, title: "Authenticité africaine", text: "Une marque moderne ancrée dans ses racines." },
];

export default function AProposPage() {
  return (
    <section className="bg-cream px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-nature">Notre histoire</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-forest">{siteConfig.name}</h1>
        <p className="mt-5 text-lg leading-8 text-ink/75">
          {siteConfig.name} est une marque africaine moderne, professionnelle et ambitieuse, spécialisée dans la commercialisation
          de produits alimentaires naturels et transformés. Notre slogan : {siteConfig.slogan}.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl border border-forest/10 bg-white p-5">
              <Icon className="h-7 w-7 text-nature" aria-hidden="true" />
              <h2 className="mt-4 font-display font-extrabold text-forest">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-ink/70">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
