import Link from "next/link";
import { Leaf } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-forest/10 bg-forest text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <Leaf className="h-6 w-6 text-gold" aria-hidden="true" />
            <div>
              <p className="font-display text-xl font-extrabold">{siteConfig.name}</p>
              <p className="text-sm text-cream/75">{siteConfig.slogan}</p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-cream/75">
            Marque africaine moderne de produits naturels et nutritifs pour toute la famille.
          </p>
        </div>
        <nav aria-label="Navigation footer" className="grid gap-2 text-sm">
          <p className="font-extrabold text-gold">Navigation</p>
          <Link href="/" className="text-cream/80 hover:text-cream">Accueil</Link>
          <Link href="/boutique" className="text-cream/80 hover:text-cream">Boutique</Link>
          <Link href="/a-propos" className="text-cream/80 hover:text-cream">À propos</Link>
          <Link href="/blog" className="text-cream/80 hover:text-cream">Blog</Link>
          <Link href="/contact" className="text-cream/80 hover:text-cream">Contact</Link>
        </nav>
        <div className="text-sm">
          <p className="font-extrabold text-gold">Contact</p>
          <p className="mt-2 text-cream/80">{siteConfig.location}</p>
          <a href={`mailto:${siteConfig.email}`} className="mt-2 block text-cream/80 hover:text-cream">{siteConfig.email}</a>
          <a href={`tel:${siteConfig.phone.replaceAll(" ", "")}`} className="mt-2 block text-cream/80 hover:text-cream">{siteConfig.phone}</a>
        </div>
      </div>
      <div className="border-t border-cream/10 px-4 py-4 text-center text-xs text-cream/60">
        © {siteConfig.name}. Tous droits réservés.
      </div>
    </footer>
  );
}
