import { Leaf, ShieldCheck, Truck } from "lucide-react";

const advantages = [
  { icon: Leaf, title: "100% Naturel", description: "Produits naturels et nutritifs." },
  { icon: ShieldCheck, title: "Qualité Garantie", description: "Standards professionnels et confiance." },
  { icon: Truck, title: "Livraison Partout au Bénin", description: "Service pensé pour tout le pays." },
];

export function Advantages() {
  return (
    <section className="border-y border-forest/10 bg-beige px-4 py-8 sm:px-6 lg:px-8" aria-label="Avantages Racine D'or">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
        {advantages.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex items-center gap-4 rounded-3xl bg-cream/80 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forest text-gold">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-base font-extrabold text-forest">{title}</h2>
              <p className="text-sm leading-5 text-ink/70">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
