"use client";

import { useMemo, useState } from "react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { SlidersHorizontal } from "lucide-react";

const TITLES = {
  new: { title: "New Featured", desc: "Fresh off the line. Updated every Friday." },
  men: { title: "Men's Edit", desc: "Everything for the everyday rotation." },
  bestseller: { title: "Best Sellers", desc: "The pairs and pieces people keep coming back for." },
};

const TYPES = [
  { key: "all", label: "All" },
  { key: "sneakers", label: "Sneakers" },
  { key: "formal", label: "Formal & Loafers" },
  { key: "tshirts", label: "T-Shirts" },
  { key: "pants", label: "Pants" },
];

const SORTS = [
  { key: "featured", label: "Featured" },
  { key: "price-low", label: "Price: Low to High" },
  { key: "price-high", label: "Price: High to Low" },
  { key: "rating", label: "Top Rated" },
];

export default function Category({ params }) {
  const { key } = params;
  const [type, setType] = useState("all");
  const [sort, setSort] = useState("featured");
  const meta = TITLES[key] || TITLES.men;

  const list = useMemo(() => {
    let items = products.filter((p) =>
      key === "bestseller" ? p.tab === "bestseller" : key === "new" ? p.tab === "new" : true
    );
    if (type !== "all") items = items.filter((p) => p.category === type);

    items = [...items];
    if (sort === "price-low") items.sort((a, b) => a.price - b.price);
    if (sort === "price-high") items.sort((a, b) => b.price - a.price);
    if (sort === "rating") items.sort((a, b) => b.rating - a.rating);
    return items;
  }, [key, type, sort]);

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <div className="mb-8">
        <p className="tag-label text-[11px] text-brick">Collection</p>
        <h1 className="font-display text-3xl tracking-tightest text-ink sm:text-4xl">{meta.title}</h1>
        <p className="mt-2 text-sm text-ink/50">{meta.desc}</p>
      </div>

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <button
              key={t.key}
              onClick={() => setType(t.key)}
              className={`tag-label rounded-full border px-4 py-2 text-[11px] transition-colors ${
                type === t.key
                  ? "border-ink bg-ink text-volt"
                  : "border-ink/15 text-ink/60 hover:border-ink/40"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={15} className="text-ink/40" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="tag-label rounded-full border border-ink/15 bg-transparent px-3 py-2 text-[11px] text-ink/70 outline-none"
          >
            {SORTS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {list.length === 0 ? (
        <p className="py-20 text-center text-ink/40">No products match these filters yet.</p>
      ) : (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {list.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
