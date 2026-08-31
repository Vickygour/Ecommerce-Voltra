"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/format";

export default function CartDrawer({ open, onClose }) {
  const { items, subtotal, removeItem, updateQty } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-bone shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 300 }}
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
              <h2 className="font-display text-sm tracking-tightest text-ink">
                YOUR BAG ({items.length})
              </h2>
              <button onClick={onClose} aria-label="Close cart" className="text-ink/60 hover:text-ink">
                <X size={22} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                <ShoppingBag size={40} className="text-ink/20" />
                <p className="text-sm text-ink/50">Your bag is empty. Time to fix that.</p>
                <Link
                  href="/category/new"
                  onClick={onClose}
                  className="tag-label mt-2 rounded-full bg-ink px-5 py-2 text-[11px] text-bone"
                >
                  Shop New Arrivals
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-4">
                  {items.map((item) => (
                    <div key={item.lineId} className="flex gap-4 border-b border-ink/10 py-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-24 w-20 rounded-lg object-cover"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <p className="tag-label text-[10px] text-ink/40">{item.brand}</p>
                          <p className="font-semibold leading-tight text-ink">{item.name}</p>
                          <p className="mt-0.5 text-xs text-ink/50">
                            {item.color} · Size {item.size}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 rounded-full border border-ink/15 px-2 py-1">
                            <button
                              onClick={() => updateQty(item.lineId, item.qty - 1)}
                              className="text-ink/60 hover:text-ink"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="w-4 text-center text-xs font-medium">{item.qty}</span>
                            <button
                              onClick={() => updateQty(item.lineId, item.qty + 1)}
                              className="text-ink/60 hover:text-ink"
                              aria-label="Increase quantity"
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                          <span className="font-mono text-sm font-semibold text-ink">
                            {formatINR(item.price * item.qty)}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(item.lineId)}
                        className="self-start text-ink/30 hover:text-brick"
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="border-t border-ink/10 px-6 py-5">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="tag-label text-xs text-ink/50">Subtotal</span>
                    <span className="font-mono text-lg font-bold text-ink">{formatINR(subtotal)}</span>
                  </div>
                  <Link
                    href="/checkout"
                    onClick={onClose}
                    className="group flex w-full items-center justify-center gap-2 rounded-full bg-volt py-3.5 font-display text-xs tracking-tightest text-ink transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    CHECKOUT
                  </Link>
                  <p className="mt-3 text-center text-[11px] text-ink/40">
                    Shipping & taxes calculated at checkout
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
