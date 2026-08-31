"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Star, Minus, Plus, Check, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { getProductById, getRelated } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import ProductCard from "@/components/ProductCard";
import { formatINR } from "@/lib/format";

export default function ProductDetail({ params }) {
  const { id } = params;
  const router = useRouter();
  const product = getProductById(id);
  const { addItem } = useCart();
  const { isSaved, toggle } = useWishlist();

  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [added, setAdded] = useState(false);
  const [tab, setTab] = useState("description");
  const [isHovered, setIsHovered] = useState(false); // HOVER STATE

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setColorIdx(0);
    setSize(null);
    setQty(1);
    setActiveImg(0);
    setAdded(false);
    setIsHovered(false);
  }, [id]);

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-5 py-24 text-center">
        <p className="text-ink/60">Product not found.</p>
        <Link href="/" className="tag-label mt-4 inline-block text-brick">Back home</Link>
      </div>
    );
  }

  const color = product.colors[colorIdx];
  const gallery = [color.image, ...product.images.filter((i) => i !== color.image)];
  const saved = isSaved(product.id);
  const discount = product.mrp > product.price
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
    : 0;
  const related = getRelated(product);

  // HOVER IMAGE LOGIC: If hovered, pick the next available gallery image (model image)
  const displayImgIndex = isHovered && gallery.length > 1
    ? (activeImg === 0 ? 1 : 0)
    : activeImg;

  const handleAdd = () => {
    if (!size) return;
    addItem(product, color.name, size, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleBuyNow = () => {
    if (!size) return;
    addItem(product, color.name, size, qty);
    router.push("/checkout");
  };

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-18">
      {/* Breadcrumb */}
      <nav className="tag-label mb-8 flex items-center gap-2 text-[11px] text-ink/40">
        <Link href="/" className="hover:text-ink">Home</Link>
        <span>/</span>
        <Link href={`/category/men`} className="capitalize hover:text-ink">{product.category}</Link>
        <span>/</span>
        <span className="text-ink/70">{product.name}</span>
      </nav>

      {/* Main Grid */}
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">

        {/* LEFT: Image Gallery Section */}
        <div className="sticky top-24 flex flex-col-reverse gap-4 sm:flex-row lg:self-start">

          {/* Thumbnail List */}
          <div className="flex shrink-0 gap-3 sm:flex-col">
            {gallery.map((img, i) => (
              <button
                key={img + i}
                onClick={() => setActiveImg(i)}
                className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all sm:h-20 sm:w-20 ${activeImg === i ? "border-ink scale-105" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
              >
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>

          {/* Main Display Image Container with Hover Events */}
          <div
            className="relative flex-1 cursor-pointer overflow-hidden rounded-2xl bg-bone-dim h-fit"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={gallery[displayImgIndex]}
                src={gallery[displayImgIndex]}
                alt={product.name}
                initial={{ opacity: 0.8, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.8 }}
                transition={{ duration: 0.25 }}
                className="w-full h-auto max-h-[500px] object-contain block mx-auto transition-transform duration-300 hover:scale-105"
              />
            </AnimatePresence>

            {product.badge && (
              <span className="tag-label absolute left-4 top-4 rounded-full bg-ink px-3 py-1.5 text-[10px] text-volt">
                {product.badge}
              </span>
            )}

            <button
              onClick={() => toggle(product.id)}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-bone shadow-md transition-transform hover:scale-110 z-10"
              aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart size={18} className={saved ? "fill-brick text-brick" : "text-ink"} />
            </button>
          </div>
        </div>

        {/* RIGHT: Product Details & Actions */}
        <div>
          <p className="tag-label text-[11px] text-ink/40">{product.brand}</p>
          <h1 className="mt-1 font-display text-3xl tracking-tightest text-ink sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-3">
            <div className="flex items-center gap-1 text-sm text-ink/70">
              <Star size={15} className="fill-volt-dim text-volt-dim" />
              <span className="font-semibold">{product.rating}</span>
              <span className="text-ink/40">({product.reviews} reviews)</span>
            </div>
            <span className="font-mono text-[11px] text-ink/30">SKU {product.sku}</span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-mono text-3xl font-bold text-ink">{formatINR(product.price)}</span>
            {discount > 0 && (
              <>
                <span className="font-mono text-lg text-ink/30 line-through">
                  {formatINR(product.mrp)}
                </span>
                <span className="tag-label rounded-full bg-brick/10 px-2.5 py-1 text-[11px] text-brick">
                  -{discount}%
                </span>
              </>
            )}
          </div>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/60">{product.description}</p>

          {/* Color Selection */}
          <div className="mt-7">
            <p className="tag-label mb-3 text-[11px] text-ink/50">
              Colour — <span className="text-ink">{color.name}</span>
            </p>
            <div className="flex gap-3">
              {product.colors.map((c, i) => (
                <button
                  key={c.name}
                  onClick={() => {
                    setColorIdx(i);
                    setActiveImg(0);
                  }}
                  aria-label={c.name}
                  className={`h-9 w-9 rounded-full border-2 transition-transform hover:scale-110 ${colorIdx === i ? "border-ink" : "border-transparent"
                    }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className="mt-7">
            <div className="mb-3 flex items-center justify-between">
              <p className="tag-label text-[11px] text-ink/50">Size</p>
              <button className="text-[11px] text-ink/40 underline hover:text-ink">Size guide</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`flex h-11 min-w-[44px] items-center justify-center rounded-xl border px-3 font-mono text-sm transition-colors ${size === s
                      ? "border-ink bg-ink text-volt"
                      : "border-ink/15 text-ink/70 hover:border-ink/50"
                    }`}
                >
                  {s}
                </button>
              ))}
            </div>
            {!size && <p className="mt-2 text-[11px] text-brick">Please select a size</p>}
          </div>

          {/* Quantity & CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-4 rounded-full border border-ink/15 px-4 py-3">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                <Minus size={14} />
              </button>
              <span className="w-4 text-center font-mono text-sm">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">
                <Plus size={14} />
              </button>
            </div>
            <button
              onClick={handleAdd}
              disabled={!size}
              className="tag-label flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[11px] text-bone transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <AnimatePresence mode="wait" initial={false}>
                {added ? (
                  <motion.span
                    key="added"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="flex items-center gap-1.5"
                  >
                    <Check size={14} /> ADDED TO BAG
                  </motion.span>
                ) : (
                  <motion.span
                    key="add"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                  >
                    ADD TO BAG
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <button
              onClick={handleBuyNow}
              disabled={!size}
              className="tag-label flex-1 rounded-full border border-ink px-6 py-3.5 text-center text-[11px] text-ink transition-colors hover:bg-ink hover:text-volt disabled:cursor-not-allowed disabled:opacity-40"
            >
              BUY NOW
            </button>
          </div>

          {/* Trust Badges */}
          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-ink/10 pt-6">
            <div className="flex flex-col items-center gap-1.5 text-center">
              <Truck size={18} className="text-ink/60" />
              <p className="text-[11px] text-ink/50">Free shipping over ₹2999</p>
            </div>
            <div className="flex flex-col items-center gap-1.5 text-center">
              <RotateCcw size={18} className="text-ink/60" />
              <p className="text-[11px] text-ink/50">30-day easy returns</p>
            </div>
            <div className="flex flex-col items-center gap-1.5 text-center">
              <ShieldCheck size={18} className="text-ink/60" />
              <p className="text-[11px] text-ink/50">Secure checkout</p>
            </div>
          </div>

          {/* Description / Features Tabs */}
          <div className="mt-9">
            <div className="flex gap-6 border-b border-ink/10">
              {["description", "features"].map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`tag-label -mb-px border-b-2 pb-3 text-[11px] capitalize transition-colors ${tab === t ? "border-ink text-ink" : "border-transparent text-ink/40"
                    }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="py-5 text-sm leading-relaxed text-ink/60">
              {tab === "description" ? (
                <p>{product.description}</p>
              ) : (
                <ul className="space-y-2">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check size={14} className="mt-0.5 shrink-0 text-brick" /> {f}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="mt-20">
          <h2 className="mb-8 font-display text-2xl tracking-tightest text-ink">You might also like</h2>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
