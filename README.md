# Racine D'or

Site e-commerce **Next.js + TypeScript + Tailwind CSS** pour Racine D'or.

- Marque : **Racine D'or**
- Slogan : **Bien manger, mieux vivre**
- Secteur : agroalimentaire, produits naturels et nutritifs
- Livraison : Bénin
- Palette : `#14532D`, `#4D9B35`, `#E9A817`, `#FFFDF5`, `#F5EBDD`, `#172B20`
- Icônes : `lucide-react`
- Responsive : ordinateur, tablette, smartphone
- Animations discrètes + `prefers-reduced-motion`
- SEO : metadata, canonical, sitemap, robots
- Panier : compteur dynamique `localStorage` + événement `racine-dor:cart-updated`
- Architecture évolutive : `src/app`, `src/components`, `src/lib`

## Démarrer

```bash
npm install
npm run dev
```

Ouvrir `http://localhost:3000`.

## Build

```bash
npm run lint
npm run build
```

## Assets

- Logo fourni copié dans `public/images/logo-racine-dor.png`.
- Image famille en arrière-plan copiée dans `public/images/family-background.png`.
- Photos produits provisoires copiées dans `public/images/products/`, assignation à confirmer.
- Aucun ancien nom `BARKA`.
- Produits d’exemple dans `src/lib/products.ts`, à confirmer.
- Contact : `0148155345` + `alimentations229@gmail.com`.

## Supabase / Vercel

`.env.example` prépare `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`. Ne committez pas `.env`. La clé secrète Supabase reste serveur uniquement.

- SQL : `supabase/migrations/0001_create_products.sql`
- À appliquer dans **Supabase → SQL Editor**.
- Table `products`, RLS activé, lecture publique `is_active = true`, écriture anon/authenticated bloquée.
- Produits seedés : `1500 F/kg`, `1300 F/kg`, `1800 F/kg`.
- App : `@supabase/supabase-js`, client serveur `src/lib/supabase.ts`, lecture `getProducts()`.
- Si clés absentes ou Supabase indisponible : fallback `fallbackProducts`.
- Clés Vercel : `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, puis redéployer.
- `SUPABASE_SECRET_KEY` non utilisée pour la lecture produits ; jamais `NEXT_PUBLIC_*`.

## Note design

Le brief textuel a été appliqué. La reproduction pixel-perfect de l’image de référence n’a pas pu être vérifiée dans ce mode sans entrée image.
