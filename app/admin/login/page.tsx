"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) router.replace("/admin");
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signIn(email, password);
      router.replace("/admin");
    } catch {
      setError("Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-forest-950 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo mark */}
        <div className="text-center mb-8">
          <div className="inline-flex w-14 h-14 rounded-full bg-forest-700 items-center justify-center mb-4">
            <span className="font-display text-white text-xl font-bold">PC</span>
          </div>
          <h1 className="font-display text-2xl font-bold text-white">PCDA Admin</h1>
          <p className="font-body text-sm text-forest-400 mt-1">
            Sign in to manage your site
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-8 space-y-5">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm font-body px-4 py-3">
              {error}
            </div>
          )}

          <div>
            <label className="block font-body text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-stone-300 px-4 py-3 font-body text-sm focus:outline-none focus:border-forest-600 focus:ring-1 focus:ring-forest-600"
              placeholder="admin@pcda.org.pg"
            />
          </div>

          <div>
            <label className="block font-body text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border border-stone-300 px-4 py-3 font-body text-sm focus:outline-none focus:border-forest-600 focus:ring-1 focus:ring-forest-600"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-forest-700 text-white py-3 font-body font-semibold text-sm tracking-wide uppercase hover:bg-forest-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
