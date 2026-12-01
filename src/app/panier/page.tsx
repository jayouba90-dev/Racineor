import type { Metadata } from "next";
import { ShoppingCart } from "lucide-react";

export const metadata: Metadata = {
  title: "Panier",
  description: "Votre panier Racine D'or.",
};

export default function PanierPage() {
  return (
    <section className="min-h-[60vh] bg-cream px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl rounded-3xl border border-forest/10 bg-white p-6 text-center sm:p-8">
        <ShoppingCart className="mx-auto h-10 w-10 text-nature" aria-hidden="true" />
        <h1 className="mt-4 font-display text-3xl font-extrabold text-forest">Panier</h1>
        <p className="mt-3 text-ink/75">
          Le compteur du header lit `racine-dor-cart` dans le localStorage et écoute `racine-dor:cart-updated`.
          La page de panier est prête à être connectée au panier e-commerce et à Supabase.
        </p>
      </div>
    </section>
  );
}
