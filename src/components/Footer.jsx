import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-900">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <svg width="22" height="22" viewBox="0 0 26 26" fill="none" aria-hidden="true">
                <path d="M15 1L4 15h7l-2 10 11-14h-7l2-10z" fill="#0F172A" />
              </svg>
              <span className="font-display text-lg tracking-tightest text-slate-950">VOLTRA</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
              Footwear and everyday layers, built for the miles between where you are
              and wherever you&apos;re headed next.
            </p>
          </div>
          <div>
            <h4 className="tag-label mb-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">Shop</h4>
            <ul className="space-y-2.5 text-sm font-medium text-slate-600">
              <li><Link href="/category/new" className="transition-colors hover:text-slate-950">New Featured</Link></li>
              <li><Link href="/category/men" className="transition-colors hover:text-slate-950">Men</Link></li>
              <li><Link href="/category/bestseller" className="transition-colors hover:text-slate-950">Best Seller</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="tag-label mb-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">Company</h4>
            <ul className="space-y-2.5 text-sm font-medium text-slate-600">
              <li><Link href="/about" className="transition-colors hover:text-slate-950">About</Link></li>
              <li><a href="#" className="transition-colors hover:text-slate-950">Careers</a></li>
              <li><a href="#" className="transition-colors hover:text-slate-950">Press</a></li>
            </ul>
          </div>
          <div>
            <h4 className="tag-label mb-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">Help</h4>
            <ul className="space-y-2.5 text-sm font-medium text-slate-600">
              <li><a href="#" className="transition-colors hover:text-slate-950">Shipping & Returns</a></li>
              <li><a href="#" className="transition-colors hover:text-slate-950">Size Guide</a></li>
              <li><a href="#" className="transition-colors hover:text-slate-950">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Voltra Goods Co. All rights reserved.</p>
          <p className="tag-label font-medium">Demo store · Images via Unsplash</p>
        </div>
      </div>
    </footer>
  );
}
