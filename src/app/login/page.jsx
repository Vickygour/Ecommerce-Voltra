"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in both fields.");
      return;
    }
    login(email.split("@")[0], email);
    router.push("/");
  };

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-5 py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <p className="tag-label text-[11px] text-brick">Welcome back</p>
        <h1 className="mt-1 font-display text-3xl tracking-tightest text-ink">SIGN IN</h1>
        <p className="mt-2 text-sm text-ink/50">
          New here? <Link href="/signup" className="text-ink underline">Create an account</Link>
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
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
          </div>

          {error && <p className="text-xs text-brick">{error}</p>}

          <div className="flex items-center justify-between text-xs text-ink/50">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-ink" /> Remember me
            </label>
            <a href="#" className="hover:text-ink">Forgot password?</a>
          </div>

          <button
            type="submit"
            className="tag-label w-full rounded-full bg-ink py-3.5 text-[11px] text-bone transition-transform hover:scale-[1.02]"
          >
            SIGN IN
          </button>
        </form>

        <div className="mt-6 flex items-center gap-3 text-xs text-ink/30">
          <div className="h-px flex-1 bg-ink/10" />
          OR
          <div className="h-px flex-1 bg-ink/10" />
        </div>
        <button className="tag-label mt-4 w-full rounded-full border border-ink/15 py-3.5 text-[11px] text-ink hover:border-ink">
          CONTINUE WITH GOOGLE
        </button>
      </motion.div>
    </div>
  );
}
