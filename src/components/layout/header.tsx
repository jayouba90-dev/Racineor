"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Leaf, Menu, Search, User, X } from "lucide-react";
import { useState } from "react";
import { CartButton } from "@/components/layout/cart-button";
import { siteConfig } from "@/lib/site";

const navItems = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const boutiqueItems = [
  { label: "Toutes les produits", href: "/boutique" },
  { label: "Farines", href: "/boutique" },
  { label: "Produits pour enfants", href: "/boutique" },
  { label: "Flocons d'avoine", href: "/boutique" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [boutiqueOpen, setBoutiqueOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3" aria-label={`${siteConfig.name} accueil`}>
          <span className="flex shrink-0 flex-col items-center gap-1">
            <Leaf className="h-5 w-5 text-nature" aria-hidden="true" />
            <span className="sr-only">Feuille verte</span>
            {/* Nouveau logo fourni dans public/images/logo-racine-dor.png */}
            <Image
              src="/images/logo-racine-dor.png"
              alt=""
              width={798}
              height={367}
              className="h-9 w-auto max-w-[150px] object-contain sm:h-11"
              priority
            />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-lg font-extrabold leading-tight text-forest">
              {siteConfig.name}
            </span>
            <span className="block truncate text-xs font-medium text-ink/70">{siteConfig.slogan}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
          <Link href="/" className="rounded-full px-4 py-2 text-sm font-semibold text-ink transition hover:bg-beige hover:text-forest">
            Accueil
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => setBoutiqueOpen((value) => !value)}
              className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold text-ink transition hover:bg-beige hover:text-forest"
              aria-expanded={boutiqueOpen}
              aria-haspopup="menu"
            >
              Boutique
              <ChevronDown className={`h-4 w-4 transition ${boutiqueOpen ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            {boutiqueOpen ? (
              <div className="absolute left-0 top-full mt-2 w-64 rounded-2xl border border-forest/10 bg-cream p-2 shadow-xl" role="menu">
                {boutiqueItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    role="menuitem"
                    className="block rounded-xl px-4 py-3 text-sm font-semibold text-ink transition hover:bg-beige hover:text-forest"
                    onClick={() => setBoutiqueOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          {navItems.slice(1).map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full px-4 py-2 text-sm font-semibold text-ink transition hover:bg-beige hover:text-forest">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/recherche" className="rounded-full p-2 text-forest transition hover:bg-beige" aria-label="Recherche">
            <Search className="h-5 w-5" aria-hidden="true" />
          </Link>
          <Link href="/compte" className="rounded-full p-2 text-forest transition hover:bg-beige" aria-label="Compte utilisateur">
            <User className="h-5 w-5" aria-hidden="true" />
          </Link>
          <CartButton />
          <button
            type="button"
            className="rounded-full p-2 text-forest transition hover:bg-beige lg:hidden"
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((value) => !value)}
          >
            {mobileOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-forest/10 bg-cream px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navigation mobile">
            <Link href="/" className="rounded-xl px-4 py-3 font-semibold hover:bg-beige" onClick={() => setMobileOpen(false)}>
              Accueil
            </Link>
            <details className="rounded-xl px-4 py-2">
              <summary className="cursor-pointer py-1 font-semibold">Boutique</summary>
              <div className="mt-2 flex flex-col gap-1">
                {boutiqueItems.map((item) => (
                  <Link key={item.label} href={item.href} className="rounded-lg px-3 py-2 text-sm font-semibold text-ink/80 hover:bg-beige" onClick={() => setMobileOpen(false)}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </details>
            {navItems.slice(1).map((item) => (
              <Link key={item.href} href={item.href} className="rounded-xl px-4 py-3 font-semibold hover:bg-beige" onClick={() => setMobileOpen(false)}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
