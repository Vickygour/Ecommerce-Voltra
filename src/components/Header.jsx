"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Heart, ShoppingBag, User, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";

const NAV_LINKS = [
  { to: "/category/new", label: "New Featured" },
  { to: "/category/men", label: "Men" },
  { to: "/category/bestseller", label: "Best Seller" },
  { to: "/about", label: "About" },
];

export default function Header({ onOpenCart }) {
  const { count } = useCart();
  const { ids } = useWishlist();
  const { user } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${scrolled
          ? "border-b border-slate-200/80 bg-white/80 backdrop-blur-md shadow-sm"
          : "border-b border-slate-100 bg-white/90 backdrop-blur-sm"
        }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        {/* Left: Navigation Links */}
        <nav className="hidden flex-1 items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.to;
            return (
              <Link
                key={link.to}
                href={link.to}
                className={`tag-label text-[11px] font-bold tracking-wider transition-colors hover:text-slate-950 ${isActive ? "text-slate-950" : "text-slate-500"
                  }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Toggle Button */}
        <button
          className="lg:hidden text-slate-800 hover:text-slate-950"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Center: Brand Logo */}
        <Link
          href="/"
          className="flex flex-1 items-center justify-center gap-2 lg:flex-none"
          aria-label="Voltra home"
        >
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
            <path d="M15 1L4 15h7l-2 10 11-14h-7l2-10z" fill="#0F172A" />
          </svg>
          <span className="font-display text-xl tracking-tightest text-slate-950">VOLTRA</span>
        </Link>

        {/* Right: Actions & User Icons */}
        <div className="flex flex-1 items-center justify-end gap-5">
          <Link
            href="/wishlist"
            className="relative text-slate-600 transition-colors hover:text-slate-950"
            aria-label="Wishlist"
          >
            <Heart size={21} strokeWidth={1.75} />
            {ids.length > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-slate-950 text-[10px] font-bold text-white">
                {ids.length}
              </span>
            )}
          </Link>

          <button
            onClick={onOpenCart}
            className="relative text-slate-600 transition-colors hover:text-slate-950"
            aria-label="Cart"
          >
            <ShoppingBag size={21} strokeWidth={1.75} />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-slate-950 text-[10px] font-bold text-white">
                {count}
              </span>
            )}
          </button>

          <button
            onClick={() => router.push(user ? "/account" : "/login")}
            className="flex items-center gap-1.5 text-slate-600 transition-colors hover:text-slate-950"
            aria-label={user ? "Account" : "Login"}
          >
            <User size={21} strokeWidth={1.75} />
            <span className="tag-label hidden text-[11px] font-bold tracking-wider text-slate-700 sm:inline">
              {user ? user.name.split(" ")[0] : "Login"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <nav className="flex flex-col gap-1 border-t border-slate-100 bg-white/95 px-5 py-4 backdrop-blur-md lg:hidden">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.to;
            return (
              <Link
                key={link.to}
                href={link.to}
                onClick={() => setMobileOpen(false)}
                className={`tag-label py-2 text-xs font-bold ${isActive ? "text-slate-950" : "text-slate-500"}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
