import { connection } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase";

export type Product = {
  id: string;
  name: string;
  slug: string;
  category: string;
  shortDescription: string;
  pricePerKg: number;
  currency: "F";
  unit: string;
  imageSrc: string;
  imageAlt: string;
  badge?: string;
};

export const fallbackProducts: Product[] = [
  {
    id: "farine-cossette-igname",
    name: "Farine de cossette d'igname",
    slug: "farine-cossette-igname",
    category: "Farines",
    shortDescription: "Farine naturelle transformée à partir d'igname, pour une alimentation saine et nutritive.",
    pricePerKg: 1500,
    currency: "F",
    unit: "kg",
    imageSrc: "/images/products/example-1.jpeg",
    imageAlt: "Farine de cossette d'igname Racine D'or",
    badge: "Produit phares",
  },
  {
    id: "farine-pour-enfant",
    name: "Farine pour enfant",
    slug: "farine-pour-enfant",
    category: "Enfant",
    shortDescription: "Recette douce adaptée aux premiers repas, sans additifs inutiles.",
    pricePerKg: 1300,
    currency: "F",
    unit: "kg",
    imageSrc: "/images/products/example-2.jpeg",
    imageAlt: "Farine pour enfant Racine D'or",
    badge: "Enfants",
  },
  {
    id: "flocons-avoine",
    name: "Flocons d'avoine",
    slug: "flocons-avoine",
    category: "Flocons",
    shortDescription: "Flocons croquants pour petits-déjeuners, collations et préparations nutritives.",
    pricePerKg: 1800,
    currency: "F",
    unit: "kg",
    imageSrc: "/images/products/example-3.jpeg",
    imageAlt: "Flocons d'avoine Racine D'or",
    badge: "Naturel",
  },
];

export const products = fallbackProducts;

type SupabaseProductRow = {
  id: string | number;
  name: string;
  description?: string | null;
  price: number | string | null;
  category?: string | null;
  image_url?: string | null;
  featured?: boolean | null;
  created_at?: string | null;

  // Colonnes optionnelles si tu les ajoutes plus tard.
  slug?: string | null;
  short_description?: string | null;
  price_per_kg?: number | string | null;
  currency?: string | null;
  unit?: string | null;
  sale_unit?: string | null;
  weight?: number | string | null;
  image_src?: string | null;
  image_alt?: string | null;
  badge?: string | null;
  is_active?: boolean | null;
  sort_order?: number | null;
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function findFallback(row: SupabaseProductRow): Product {
  const id = String(row.id ?? "");
  const name = row.name ?? "";
  const slug = slugify(name);
  return (
    fallbackProducts.find(
      (product) => product.id === id || product.name === name || product.slug === slug,
    ) ?? fallbackProducts[0]
  );
}

function mapSupabaseProduct(row: SupabaseProductRow): Product {
  const base = findFallback(row);
  const name = row.name || base.name;
  const priceValue = row.price_per_kg ?? row.price ?? base.pricePerKg;

  return {
    id: String(row.id ?? base.id),
    name,
    slug: row.slug || slugify(name) || base.slug,
    category: row.category || base.category,
    shortDescription: row.description || row.short_description || base.shortDescription,
    pricePerKg: Number.isFinite(Number(priceValue)) ? Number(priceValue) : base.pricePerKg,
    currency: "F",
    unit: row.sale_unit || row.unit || base.unit || "kg",
    imageSrc: row.image_url || row.image_src || base.imageSrc,
    imageAlt: row.image_alt || name,
    badge: row.badge ?? (row.featured ? "Produit phare" : undefined) ?? base.badge,
  };
}

export async function getProducts(): Promise<Product[]> {
  await connection();
  const supabase = createSupabaseServerClient();
  if (!supabase) return fallbackProducts;

  const { data, error } = await supabase
    .from("products")
    .select("*");

  if (error) {
    console.warn("Supabase products unavailable, using fallback products.", error.message);
    return fallbackProducts;
  }

  const rows = (data ?? []) as SupabaseProductRow[];
  const visibleRows = rows.filter((row) => row.is_active !== false);
  if (!visibleRows.length) return fallbackProducts;

  return visibleRows.map(mapSupabaseProduct);
}
