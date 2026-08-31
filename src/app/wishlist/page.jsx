"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { products } from "@/data/products";
import { useWishlist } from "@/context/WishlistContext";
import ProductCard from "@/components/ProductCard";

export default function Wishlist() {
  const { ids } = useWishlist();
  const items = products.filter((p) => ids.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <p className="tag-label text-[11px] text-brick">Saved</p>
      <h1 className="font-display text-3xl tracking-tightest text-ink sm:text-4xl">YOUR WISHLIST</h1>

      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-24 text-center">
          <Heart size={40} className="text-ink/15" />
          <p className="text-ink/50">Nothing saved yet. Tap the heart on anything you love.</p>
          <Link href="/category/new" className="tag-label rounded-full bg-ink px-6 py-3 text-[11px] text-bone">
            Browse New Arrivals
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
