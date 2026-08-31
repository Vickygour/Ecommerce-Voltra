"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { User, Mail, Lock, Eye, EyeOff, Check } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const rules = [
  { key: "len", label: "At least 8 characters", test: (p) => p.length >= 8 },
  { key: "num", label: "Contains a number", test: (p) => /\d/.test(p) },
];

export default function Signup() {
  const { signup } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    if (!rules.every((r) => r.test(password))) {
      setError("Password doesn't meet the requirements yet.");
      return;
    }
    signup(name, email);
    router.push("/");
  };

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-5 py-16">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <p className="tag-label text-[11px] text-brick">Join Voltra</p>
        <h1 className="mt-1 font-display text-3xl tracking-tightest text-ink">CREATE ACCOUNT</h1>
        <p className="mt-2 text-sm text-ink/50">
          Already a member? <Link href="/login" className="text-ink underline">Sign in</Link>
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label className="tag-label mb-1.5 block text-[10px] text-ink/50">Full name</label>
            <div className="flex items-center gap-2 rounded-xl border border-ink/15 px-4 py-3 focus-within:border-ink">
              <User size={16} className="text-ink/40" />
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                className="w-full bg-transparent text-sm outline-none placeholder:text-ink/30"
              />
            </div>
          </div>
          <div>
            <label className="tag-label mb-1.5 block text-[10px] text-ink/50">Email</label>
            <div className="flex items-center gap-2 rounded-xl border border-ink/15 px-4 py-3 focus-within:border-ink">
              <Mail size={16} className="text-ink/40" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-transparent text-sm outline-none placeholder:text-ink/30"
              />
            </div>
          </div>
          <div>
            <label className="tag-label mb-1.5 block text-[10px] text-ink/50">Password</label>
            <div className="flex items-center gap-2 rounded-xl border border-ink/15 px-4 py-3 focus-within:border-ink">
              <Lock size={16} className="text-ink/40" />
              <input
                type={showPw ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-transparent text-sm outline-none placeholder:text-ink/30"
              />
              <button type="button" onClick={() => setShowPw((v) => !v)} aria-label="Toggle password visibility">
                {showPw ? <EyeOff size={16} className="text-ink/40" /> : <Eye size={16} className="text-ink/40" />}
              </button>
            </div>
            <div className="mt-2 space-y-1">
              {rules.map((r) => {
                const ok = r.test(password);
                return (
                  <p key={r.key} className={`flex items-center gap-1.5 text-[11px] ${ok ? "text-ink" : "text-ink/35"}`}>
                    <Check size={12} className={ok ? "text-brick" : ""} /> {r.label}
                  </p>
                );
              })}
            </div>
          </div>

          {error && <p className="text-xs text-brick">{error}</p>}

          <label className="flex items-start gap-2 text-xs text-ink/50">
            <input type="checkbox" required className="mt-0.5 accent-ink" />
            I agree to the Terms of Service and Privacy Policy
          </label>

          <button
            type="submit"
            className="tag-label w-full rounded-full bg-ink py-3.5 text-[11px] text-bone transition-transform hover:scale-[1.02]"
          >
            CREATE ACCOUNT
          </button>
        </form>
      </motion.div>
    </div>
  );
}
