"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";

type CartItem = {
  id?: string;
  quantity?: number;
  qty?: number;
};

const CART_KEY = "racine-dor-cart";

function readCartCount(): number {
  try {
    const raw = window.localStorage.getItem(CART_KEY);
    if (!raw) return 0;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return 0;
    return parsed.reduce((total, item: CartItem) => {
      const quantity = Number(item?.quantity ?? item?.qty ?? 1);
      return total + (Number.isFinite(quantity) ? quantity : 1);
    }, 0);
  } catch {
    return 0;
  }
}

export function CartButton() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const update = () => setCount(readCartCount());
    update();
    window.addEventListener("storage", update);
    window.addEventListener("racine-dor:cart-updated", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("racine-dor:cart-updated", update);
    };
  }, []);

  return (
    <Link href="/panier" className="relative rounded-full p-2 text-forest transition hover:bg-beige" aria-label={`Panier, ${count} article${count > 1 ? "s" : ""}`}>
      <ShoppingCart className="h-5 w-5" aria-hidden="true" />
      <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-xs font-extrabold text-forest">
        {count}
      </span>
    </Link>
  );
}
