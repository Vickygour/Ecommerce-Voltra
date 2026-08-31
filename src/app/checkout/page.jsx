"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CreditCard, Truck, CheckCircle2, MapPin, Lock } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/format";

const STEPS = ["Shipping", "Payment", "Done"];

export default function Checkout() {
  const { items, subtotal, clear } = useCart();
  const [step, setStep] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [form, setForm] = useState({
    name: "", address: "", city: "", pin: "",
    card: "", expiry: "", cvv: "",
  });

  const shipping = subtotal > 2999 || subtotal === 0 ? 0 : 149;
  const total = subtotal + shipping;

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handlePay = (e) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setStep(2);
      clear();
    }, 1600);
  };

  if (items.length === 0 && step !== 2) {
    return (
      <div className="mx-auto max-w-xl px-5 py-24 text-center">
        <p className="text-ink/50">Your bag is empty — nothing to check out yet.</p>
        <Link href="/category/new" className="tag-label mt-4 inline-block rounded-full bg-ink px-6 py-3 text-[11px] text-bone">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 lg:px-8">
      {/* Stepper */}
      <div className="mb-10 flex items-center justify-center gap-3">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-3">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs ${
                i <= step ? "bg-ink text-volt" : "bg-ink/10 text-ink/40"
              }`}
            >
              {i + 1}
            </div>
            <span className={`tag-label text-[11px] ${i <= step ? "text-ink" : "text-ink/30"}`}>{s}</span>
            {i < STEPS.length - 1 && <div className="h-px w-8 bg-ink/15 sm:w-16" />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 2 ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-4 py-16 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
            >
              <CheckCircle2 size={64} className="text-volt-dim" />
            </motion.div>
            <h1 className="font-display text-3xl tracking-tightest text-ink">ORDER CONFIRMED</h1>
            <p className="max-w-sm text-sm text-ink/50">
              This is a demo checkout, so no real payment was made — but if it had been,
              your order would be on its way. Confirmation SKU:{" "}
              <span className="font-mono text-ink">VLT-{Date.now().toString().slice(-6)}</span>
            </p>
            <Link
              href="/"
              className="tag-label mt-2 rounded-full bg-ink px-7 py-3.5 text-[11px] text-bone transition-transform hover:scale-105"
            >
              CONTINUE SHOPPING
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              {step === 0 && (
                <motion.form
                  key="shipping"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  onSubmit={(e) => { e.preventDefault(); setStep(1); }}
                  className="space-y-4"
                >
                  <div className="mb-2 flex items-center gap-2 text-ink">
                    <MapPin size={18} /> <h2 className="font-display text-lg tracking-tightest">SHIPPING ADDRESS</h2>
                  </div>
                  <input required value={form.name} onChange={update("name")} placeholder="Full name"
                    className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm outline-none focus:border-ink" />
                  <input required value={form.address} onChange={update("address")} placeholder="Address"
                    className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm outline-none focus:border-ink" />
                  <div className="grid grid-cols-2 gap-4">
                    <input required value={form.city} onChange={update("city")} placeholder="City"
                      className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm outline-none focus:border-ink" />
                    <input required value={form.pin} onChange={update("pin")} placeholder="PIN code"
                      className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm outline-none focus:border-ink" />
                  </div>
                  <button type="submit" className="tag-label w-full rounded-full bg-ink py-3.5 text-[11px] text-bone transition-transform hover:scale-[1.02]">
                    CONTINUE TO PAYMENT
                  </button>
                </motion.form>
              )}

              {step === 1 && (
                <motion.form
                  key="payment"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  onSubmit={handlePay}
                  className="space-y-4"
                >
                  <div className="mb-2 flex items-center gap-2 text-ink">
                    <CreditCard size={18} /> <h2 className="font-display text-lg tracking-tightest">PAYMENT</h2>
                  </div>
                  <input required value={form.card} onChange={update("card")} maxLength={19} placeholder="Card number"
                    className="w-full rounded-xl border border-ink/15 px-4 py-3 font-mono text-sm outline-none focus:border-ink" />
                  <div className="grid grid-cols-2 gap-4">
                    <input required value={form.expiry} onChange={update("expiry")} placeholder="MM/YY"
                      className="w-full rounded-xl border border-ink/15 px-4 py-3 font-mono text-sm outline-none focus:border-ink" />
                    <input required value={form.cvv} onChange={update("cvv")} maxLength={3} placeholder="CVV"
                      className="w-full rounded-xl border border-ink/15 px-4 py-3 font-mono text-sm outline-none focus:border-ink" />
                  </div>
                  <p className="flex items-center gap-1.5 text-[11px] text-ink/40">
                    <Lock size={12} /> This is a demo — no real card is charged.
                  </p>
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setStep(0)} className="tag-label rounded-full border border-ink/15 px-6 py-3.5 text-[11px] text-ink">
                      BACK
                    </button>
                    <button
                      type="submit"
                      disabled={processing}
                      className="tag-label flex flex-1 items-center justify-center gap-2 rounded-full bg-volt py-3.5 text-[11px] text-ink transition-transform hover:scale-[1.02] disabled:opacity-60"
                    >
                      {processing ? "PROCESSING…" : `PAY ${formatINR(total)}`}
                    </button>
                  </div>
                </motion.form>
              )}
            </div>

            {/* Order summary */}
            <div className="h-fit rounded-2xl bg-bone-dim p-6">
              <h3 className="tag-label mb-4 text-[11px] text-ink/50">Order Summary</h3>
              <div className="max-h-64 space-y-3 overflow-y-auto pr-1">
                {items.map((i) => (
                  <div key={i.lineId} className="flex items-center gap-3">
                    <img src={i.image} alt={i.name} className="h-12 w-12 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink">{i.name}</p>
                      <p className="text-[11px] text-ink/40">{i.color} · {i.size} · x{i.qty}</p>
                    </div>
                    <span className="font-mono text-xs text-ink">{formatINR(i.price * i.qty)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 space-y-2 border-t border-ink/10 pt-4 text-sm">
                <div className="flex justify-between text-ink/60">
                  <span>Subtotal</span><span className="font-mono">{formatINR(subtotal)}</span>
                </div>
                <div className="flex items-center justify-between text-ink/60">
                  <span className="flex items-center gap-1"><Truck size={13} /> Shipping</span>
                  <span className="font-mono">{shipping === 0 ? "Free" : formatINR(shipping)}</span>
                </div>
                <div className="flex justify-between border-t border-ink/10 pt-2 font-semibold text-ink">
                  <span>Total</span><span className="font-mono">{formatINR(total)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
