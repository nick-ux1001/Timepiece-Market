"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Watch } from "lucide-react";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState("");

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter both your email address and password.");
      return;
    }
    setError("");
    router.push("/market");
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F8F7F4] px-6 py-8">
      <header className="max-w-6xl w-full mx-auto flex justify-end">
        <Link
          href="/market"
          className="text-xs font-medium text-[#6B6762] hover:text-[#1C1B1A] transition-colors"
        >
          Explore the marketplace
        </Link>
      </header>

      <main className="w-full max-w-[440px] mx-auto my-auto py-12">
        <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#7A2E3A] mb-2">
          WELCOME TO TIMEPIECE MARKET
        </p>
        <h1 className="font-serif-editorial text-4xl font-normal text-[#1C1B1A] tracking-tight mb-2">
          Welcome back.
        </h1>
        <p className="text-sm text-[#6B6762] mb-8">
          Sign in to find your next timepiece.
        </p>

        <form onSubmit={handleSignIn} className="space-y-5">
          {error && (
            <div className="p-3 rounded-md bg-[#F3E8EA] border border-[#D8B4BA] text-xs text-[#7A2E3A]">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-[#1C1B1A] mb-1.5">
              Email address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-md border border-[#E2DFD9] bg-white px-3.5 py-2.5 text-sm text-[#1C1B1A] placeholder:text-[#A39E96] focus:border-[#7A2E3A] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#1C1B1A] mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-md border border-[#E2DFD9] bg-white px-3.5 py-2.5 pr-10 text-sm text-[#1C1B1A] placeholder:text-[#A39E96] focus:border-[#7A2E3A] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C877E] hover:text-[#1C1B1A]"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="inline-flex items-center gap-2 cursor-pointer text-[#6B6762]">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-3.5 w-3.5 rounded border-[#D4CFC7] accent-[#7A2E3A]"
              />
              Remember me
            </label>
            <button
              type="button"
              onClick={() => alert("Password reset link sent if account exists.")}
              className="font-medium text-[#7A2E3A] hover:underline"
            >
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full rounded-md bg-[#7A2E3A] py-2.5 text-sm font-medium text-white hover:bg-[#63242E] transition-colors"
          >
            Sign in
          </button>
        </form>

        <p className="text-center text-xs text-[#6B6762] mt-6">
          New to the community?{" "}
          <Link href="/market" className="font-medium text-[#7A2E3A] hover:underline">
            Create an account
          </Link>
        </p>

        <div className="mt-8 flex items-center gap-3 rounded-lg bg-[#EFECE6] px-4 py-3.5 border border-[#E6E2DA]">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#7A2E3A] border border-[#E6E2DA]">
            <Watch className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-medium text-[#1C1B1A]">
              Made for watch enthusiasts
            </p>
            <p className="text-[11px] text-[#6B6762]">
              Clear listings. Real conversations.
            </p>
          </div>
        </div>
      </main>

      <footer className="text-center text-[11px] text-[#8C877E]">
        By continuing, you agree to our{" "}
        <span className="underline cursor-pointer">Terms of Service</span>
        <br />
        and <span className="underline cursor-pointer">Privacy Policy</span>.
      </footer>
    </div>
  );
}