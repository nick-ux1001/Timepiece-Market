"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { useMarket } from "@/context/MarketContext";

export default function SignInPage() {
  const router = useRouter();
  const { signInWithEmail } = useMarket();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please enter both your email address and password.");
      return;
    }
    setError("");
    signInWithEmail(email);
    router.push("/market");
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F8F7F4] px-4 py-8">
      <div />

      <main className="w-full max-w-[420px] mx-auto">
        <div className="text-center mb-7">
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#7A2E3A] mb-2">
            TIMEPIECE MARKET
          </p>
          <h1 className="font-serif-editorial text-[34px] leading-tight text-[#1C1B1A]">
            Welcome back.
          </h1>
          <p className="text-xs text-[#6B6762] mt-1.5">
            Sign in to access your collector profile, WTS listings, and WTB requests.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-[#E6E2DA] p-7 shadow-[0_2px_12px_rgba(28,27,26,0.03)]">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-medium text-[#1C1B1A] mb-1.5"
              >
                Email address
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-[#E2DFD9] bg-white px-3.5 py-2.5 text-sm text-[#1C1B1A] placeholder:text-[#A39E96] focus:border-[#7A2E3A] focus:outline-none transition-colors"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="password"
                  className="block text-xs font-medium text-[#1C1B1A]"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => router.push("/market")}
                  className="text-[11px] font-medium text-[#7A2E3A] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-[#E2DFD9] bg-white px-3.5 py-2.5 text-sm text-[#1C1B1A] placeholder:text-[#A39E96] focus:border-[#7A2E3A] focus:outline-none transition-colors"
              />
            </div>

            {error && (
              <p className="text-xs text-[#7A2E3A] font-medium">{error}</p>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-[#7A2E3A] hover:bg-[#63242E] text-white text-sm font-medium py-2.5 transition-colors cursor-pointer"
            >
              Sign in
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-[#F0EDE6] flex items-center justify-center gap-1.5 text-[11px] text-[#8C877E]">
            <Lock className="w-3 h-3" />
            <span>Each email gets its own collector profile &amp; activity</span>
          </div>
        </div>

        <p className="text-center text-xs text-[#6B6762] mt-6">
          New to the community?{" "}
          <button
            type="button"
            onClick={() => router.push("/market")}
            className="font-semibold text-[#7A2E3A] hover:underline"
          >
            Explore the marketplace
          </button>
        </p>
      </main>

      <footer className="text-center text-[11px] text-[#8C877E] space-y-1">
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => router.push("/market")}
            className="hover:text-[#1C1B1A]"
          >
            Trading Guidelines
          </button>
          <span>·</span>
          <button
            type="button"
            onClick={() => router.push("/market")}
            className="hover:text-[#1C1B1A]"
          >
            Help &amp; Support
          </button>
        </div>
        <p className="text-[10px] text-[#A39E96]">© 2026 Timepiece Market</p>
      </footer>
    </div>
  );
}