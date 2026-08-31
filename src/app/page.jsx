import Link from "next/link";
import { ArrowUpRight, Star, Sparkles, ShieldCheck, Zap } from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const sneakers = products.filter((p) => p.category === "sneakers");
const formal = products.filter((p) => p.category === "formal");
const tshirts = products.filter((p) => p.category === "tshirts");
const pants = products.filter((p) => p.category === "pants");
const heroShoe = sneakers[0];
const heroShoe2 = formal[2];

const brandStrip = ["VOLTRA", "NIKE", "ADIDAS", "MARCHETTI", "VOLT DENIM CO.", "VOLT ATHLETICS"];

function SectionHeading({ eyebrow, title, to }) {
  return (
    <div className="mb-10 flex items-end justify-between border-b border-slate-100 pb-5">
      <div>
        <p className="tag-label text-[11px] font-bold uppercase tracking-widest text-brick">{eyebrow}</p>
        <h2 className="font-display text-3xl tracking-tightest text-slate-900 sm:text-4xl">{title}</h2>
      </div>
      <Link
        href={to}
        className="tag-label group hidden items-center gap-1.5 text-[11px] font-semibold text-slate-500 transition-colors hover:text-slate-900 sm:flex"
      >
        View all collection
        <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}

export default function Home() {
  return (
    <div className="bg-white text-slate-900">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50/80 via-white to-white pb-20 pt-12">
        {/* Subtle background glow */}
        <div className="absolute -left-20 -top-20 -z-10 h-96 w-96 rounded-full bg-volt/10 blur-3xl" />
        <div className="absolute right-0 top-1/3 -z-10 h-96 w-96 rounded-full bg-slate-200/40 blur-3xl" />

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1 shadow-sm backdrop-blur-md">
              <Sparkles size={12} className="text-brick" />
              <p className="tag-label text-[11px] font-bold tracking-wider text-slate-700">SS26 Collection · Drop 02</p>
            </div>

            <h1 className="mt-6 font-display text-5xl leading-[0.95] tracking-tightest text-slate-950 sm:text-6xl lg:text-7xl">
              WALK IT
              <br />
              <span className="text-slate-400">LIKE YOU</span>
              <br />
              MEAN IT
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-slate-600">
              Sneakers, formals, and everyday layers built on one idea: nothing you
              own should hold you back. Shop the new drop before sizes run out.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={`/product/${heroShoe?.id}`}
                className="rounded-full bg-slate-950 px-8 py-4 font-display text-xs tracking-wider text-white shadow-lg shadow-slate-950/10 transition-all hover:bg-slate-800 hover:shadow-xl active:scale-95"
              >
                SHOP THE DROP
              </Link>
              <Link
                href="/category/men"
                className="tag-label flex items-center gap-2 rounded-full border border-slate-200 px-6 py-3.5 text-[11px] font-bold tracking-wider text-slate-800 transition-colors hover:bg-slate-50 hover:text-slate-950"
              >
                Explore Men&apos;s <ArrowUpRight size={14} />
              </Link>
            </div>

            {/* Social Proof Badges */}
            <div className="mt-12 flex items-center gap-8 border-t border-slate-100 pt-8">
              <div>
                <p className="font-display text-3xl text-slate-950">40K+</p>
                <p className="tag-label text-[10px] font-medium text-slate-500">Pairs Sold</p>
              </div>
              <div className="h-8 w-px bg-slate-200" />
              <div>
                <p className="font-display text-3xl text-slate-950">4.7</p>
                <p className="tag-label flex items-center gap-1 text-[10px] font-medium text-slate-500">
                  <Star size={11} className="fill-amber-400 text-amber-400" /> Avg Rating
                </p>
              </div>
              <div className="h-8 w-px bg-slate-200" />
              <div>
                <p className="font-display text-3xl text-slate-950">120+</p>
                <p className="tag-label text-[10px] font-medium text-slate-500">Cities Shipped</p>
              </div>
            </div>
          </div>

          {/* Hero Floating Card Section - IMPROVED UI */}
          <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
            <div className="relative flex h-[400px] w-full max-w-md items-center justify-center sm:h-[500px]">
              {/* Large Abstract Decorative Shape */}
              <div className="absolute -bottom-10 -left-10 h-64 w-64 rounded-full bg-volt/20 blur-2xl lg:opacity-70" />
              <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-brick/10 blur-2xl lg:opacity-70" />

              {/* Main Shoe Card (Hero Shoe 1) */}
              <Link
                href={`/product/${heroShoe?.id}`}
                className="group relative z-10 w-[85%] animate-floatY transition-all duration-500 hover:rotate-1 hover:scale-105"
              >
                <div className="relative overflow-hidden rounded-[32px] border-4 border-white bg-white p-3 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] transition-shadow group-hover:shadow-[0_48px_80px_-20px_rgba(0,0,0,0.2)]">
                  {/* Product Image */}
                  <img
                    src={heroShoe?.images[0]}
                    alt={heroShoe?.name}
                    className="aspect-[4/5] w-full rounded-[24px] object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Subtle Content Overlay */}
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl bg-slate-950/80 p-4 text-white backdrop-blur-sm">
                    <div>
                      <p className="font-display text-sm tracking-tight">{heroShoe?.name}</p>
                      <p className="tag-label text-[10px] text-volt">New Arrival</p>
                    </div>
                    <div className="rounded-full bg-volt p-2 text-slate-950">
                      <Zap size={16} strokeWidth={3} />
                    </div>
                  </div>
                </div>
              </Link>

              {/* Secondary Shoe Card (Hero Shoe 2) */}
              <Link
                href={`/product/${heroShoe2?.id}`}
                className="absolute -bottom-6 right-0 z-0 hidden w-[55%] animate-floatY transition-all duration-500 hover:-rotate-1 hover:scale-105 sm:block"
                style={{ animationDelay: "1.5s" }}
              >
                <div className="overflow-hidden rounded-3xl border-4 border-slate-50 bg-white p-2 shadow-xl transition-shadow hover:shadow-2xl">
                  <img
                    src={heroShoe2?.images[0]}
                    alt={heroShoe2?.name}
                    className="aspect-square w-full rounded-2xl object-cover"
                  />
                </div>
              </Link>

              {/* Floating Badge */}
              <div className="absolute -left-4 top-10 z-20 hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-lg sm:flex">
                <ShieldCheck size={16} className="text-brick" />
                <span className="font-mono text-[10px] font-semibold tracking-wider text-slate-800">
                  AUTHENTICITY GUARANTEED
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Brand marquee */}
        <div className="mt-12 overflow-hidden border-y border-slate-100 bg-slate-50/50 py-5">
          <div className="flex w-max animate-marquee gap-16">
            {[...brandStrip, ...brandStrip].map((b, i) => (
              <span key={i} className="tag-label font-display text-sm tracking-widest text-slate-400 hover:text-slate-700">
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SNEAKERS */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeading eyebrow="01 — Footwear" title="Sneakers built for movement" to="/category/new" />
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {sneakers.slice(0, 8).map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* FORMAL */}
      <section className="border-y border-slate-100 bg-slate-50/60 py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="02 — Formal & Loafers" title="Sharp on any floor" to="/category/men" />
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
            {formal.slice(0, 4).map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* TSHIRTS */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeading eyebrow="03 — Layers" title="Tees that earn a second wear" to="/category/men" />
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {tshirts.slice(0, 4).map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* PANTS */}
      <section className="border-y border-slate-100 bg-slate-50/60 py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="04 — Bottoms" title="Denim and everyday pants" to="/category/men" />
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
            {pants.slice(0, 4).map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="mx-auto max-w-7xl px-5 pb-24 pt-10 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 px-8 py-16 text-center shadow-2xl shadow-slate-950/10">
          {/* Decorative background grid */}
          <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />

          <div className="relative z-10 flex flex-col items-center gap-6">
            <span className="rounded-full bg-white/10 px-4 py-1.5 font-mono text-xs font-semibold text-volt backdrop-blur-md">
              JOIN THE DROP LIST
            </span>
            <h3 className="max-w-2xl font-display text-3xl tracking-tightest text-white sm:text-5xl">
              NEW STOCK EVERY FRIDAY. FIRST DIBS FOR MEMBERS.
            </h3>
            <p className="max-w-md text-sm text-slate-400">
              Get early access to exclusive drops and special member pricing.
            </p>
            <Link
              href="/signup"
              className="mt-2 rounded-full bg-white px-9 py-4 font-display text-xs tracking-widest text-slate-950 transition-all hover:bg-slate-100 hover:shadow-lg hover:shadow-white/10 active:scale-95"
            >
              CREATE AN ACCOUNT
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
