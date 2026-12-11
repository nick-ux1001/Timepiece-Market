"use client";

import Link from "next/link";
import { Search, User, Menu } from "lucide-react";
import { CURRENT_USER } from "@/context/MarketContext";

export type ActiveSection =
  | "WTS"
  | "WTB"
  | "SAVED"
  | "MY_LISTINGS"
  | "MESSAGES";

interface NavbarProps {
  activeSection: ActiveSection;
  onSelectSection: (section: ActiveSection) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenMobileMenu: () => void;
  unreadMessagesCount: number;
}

export default function Navbar({
  activeSection,
  onSelectSection,
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
  unreadMessagesCount,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 h-16 bg-[#FBFBF9] border-b border-[#E6E2DA] px-4 lg:px-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 shrink-0">
        <button
          onClick={onOpenMobileMenu}
          aria-label="Open menu"
          className="lg:hidden p-1.5 rounded-md text-[#1C1B1A] hover:bg-[#F1EFEA]"
        >
          <Menu className="w-5 h-5" />
        </button>

        <button
          onClick={() => onSelectSection("WTS")}
          className="text-left focus:outline-none"
        >
          <span className="block font-serif-editorial text-xl leading-none text-[#1C1B1A]">
            Timepiece Market
          </span>
          <span className="block text-[9px] tracking-[0.14em] uppercase text-[#8C877E] mt-1">
            THE COLLECTOR&apos;S MARKETPLACE
          </span>
        </button>
      </div>

      <div className="hidden md:flex flex-1 max-w-md mx-4">
        <div className="relative w-full">
          <Search className="w-3.5 h-3.5 text-[#8C877E] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search brands, models, or references"
            className="w-full rounded-full bg-[#F3F1EC] border border-transparent focus:border-[#D8D3C8] focus:bg-white pl-9 pr-4 py-1.5 text-xs text-[#1C1B1A] placeholder:text-[#8C877E] focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div className="flex items-center gap-5 text-xs shrink-0">
        <button
          onClick={() => onSelectSection("WTS")}
          className={`font-semibold transition-colors ${
            activeSection === "WTS" || activeSection === "WTB"
              ? "text-[#1C1B1A]"
              : "text-[#6B6762] hover:text-[#1C1B1A]"
          }`}
        >
          Market
        </button>

        <button
          onClick={() => onSelectSection("MESSAGES")}
          className={`flex items-center gap-1.5 font-medium transition-colors ${
            activeSection === "MESSAGES"
              ? "text-[#7A2E3A] font-semibold"
              : "text-[#6B6762] hover:text-[#1C1B1A]"
          }`}
        >
          <span>My Messages</span>
          {unreadMessagesCount > 0 && (
            <span className="inline-flex items-center justify-center h-4 min-w-[16px] px-1 rounded-full bg-[#7A2E3A] text-white text-[10px] font-semibold">
              {unreadMessagesCount}
            </span>
          )}
        </button>

        <Link
          href="/profile"
          className="flex items-center gap-2 text-[#1C1B1A] hover:text-[#7A2E3A] transition-colors"
        >
          <span className="h-7 w-7 rounded-full bg-[#EFECE6] border border-[#E2DFD9] flex items-center justify-center text-[#6B6762]">
            <User className="w-3.5 h-3.5" />
          </span>
          <span className="hidden sm:inline font-medium">{CURRENT_USER}</span>
        </Link>

        <span className="hidden sm:inline text-[#E2DFD9]">|</span>

        <Link
          href="/"
          className="hidden sm:inline text-[#6B6762] hover:text-[#7A2E3A] transition-colors"
        >
          Sign out
        </Link>
      </div>
    </header>
  );
}