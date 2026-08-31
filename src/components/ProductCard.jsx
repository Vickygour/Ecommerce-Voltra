"use client";

import Link from "next/link";
import { Heart, Star } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { formatINR } from "@/lib/format";

export default function ProductCard({ product, index = 0 }) {
  const { isSaved, toggle } = useWishlist();
  const saved = isSaved(product.id);
  const discount = product.mrp > product.price
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
    : 0;

  return (
    <div
      className="group relative animate-fadeUp opacity-0"
      style={{ animationDelay: `${(index % 8) * 70}ms` }}
    >
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative overflow-hidden rounded-2xl bg-bone-dim">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt=""
              loading="lazy"
              className="absolute inset-0 aspect-[4/5] w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
          {product.badge && (
            <span className="tag-label absolute left-3 top-3 rounded-full bg-ink px-2.5 py-1 text-[9px] text-volt">
              {product.badge}
            </span>
          )}
          <button
            onClick={(e) => {
              e.preventDefault();
              toggle(product.id);
            }}
            aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-bone/90 text-ink transition-transform hover:scale-110"
          >
            <Heart size={15} className={saved ? "fill-brick text-brick" : ""} />
          </button>
        </div>
        <div className="mt-3 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="tag-label text-[10px] text-ink/40">{product.brand}</p>
            <h3 className="truncate font-semibold text-ink">{product.name}</h3>
            <div className="mt-1 flex items-center gap-1 text-xs text-ink/50">
              <Star size={12} className="fill-volt-dim text-volt-dim" />
              {product.rating} · {product.reviews}
            </div>
          </div>
          <div className="shrink-0 text-right">
            <p className="font-mono font-bold text-ink">{formatINR(product.price)}</p>
            {discount > 0 && (
              <p className="text-[11px]">
                <span className="text-ink/30 line-through">{formatINR(product.mrp)}</span>{" "}
                <span className="text-brick">-{discount}%</span>
              </p>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
