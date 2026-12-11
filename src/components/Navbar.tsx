"use client";

import Link from "next/link";
import { Search, User, Menu } from "lucide-react";

export type ActiveSection = "WTS" | "WTB" | "SAVED" | "MY_LISTINGS" | "MESSAGES";

interface NavbarProps {
  activeSection: ActiveSection;
  onSelectSection: (section: ActiveSection) => void;
  searchQuery: string;
  onSearchChange: (val: string) => void;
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
    <header className="sticky top-0 z-30 bg-white border-b border-[#E6E2DA] px-4 lg:px-8 h-16 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-1.5 rounded-md text-[#6B6762] hover:bg-[#F3F1EC]"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => onSelectSection("WTS")}
          className="text-left"
        >
          <div className="font-serif-editorial text-lg leading-none text-[#1C1B1A]">
            Timepiece Market
          </div>
          <div className="text-[8px] tracking-[0.14em] uppercase text-[#8C877E] mt-1">
            THE COLLECTOR&apos;S MARKETPLACE
          </div>
        </button>
      </div>

      <div className="flex-1 max-w-md mx-4 hidden sm:block">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#8C877E] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search brands, models, or references"
            className="w-full rounded-full bg-[#F5F3EE] border border-transparent focus:border-[#D8D3C8] focus:bg-white pl-9 pr-4 py-2 text-xs text-[#1C1B1A] placeholder:text-[#8C877E] focus:outline-none transition-colors"
          />
        </div>
      </div>

      <nav className="flex items-center gap-5 text-xs font-medium">
        <button
          type="button"
          onClick={() => onSelectSection("WTS")}
          className={`transition-colors ${
            activeSection === "WTS" || activeSection === "WTB"
              ? "text-[#1C1B1A] font-semibold"
              : "text-[#6B6762] hover:text-[#1C1B1A]"
          }`}
        >
          Market
        </button>

        <button
          type="button"
          onClick={() => onSelectSection("MESSAGES")}
          className={`transition-colors ${
            activeSection === "MESSAGES"
              ? "text-[#7A2E3A] font-semibold"
              : "text-[#6B6762] hover:text-[#1C1B1A]"
          }`}
        >
          My Messages
          {unreadMessagesCount > 0 && (
            <span className="ml-1.5 inline-flex items-center justify-center rounded-full bg-[#7A2E3A] px-1.5 py-0.2 text-[10px] font-semibold text-white">
              {unreadMessagesCount}
            </span>
          )}
        </button>

        <Link
          href="/profile"
          className="flex items-center gap-2 text-[#1C1B1A] hover:text-[#7A2E3A] transition-colors"
          title="View Profile (Orders, Bids, Transactions & Reputation)"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F3F1EC] border border-[#E6E2DA]">
            <User className="w-3.5 h-3.5 text-[#6B6762]" />
          </span>
          <span className="hidden sm:inline">Ryou Mercado</span>
        </Link>

        <Link
          href="/"
          className="hidden md:inline text-[11px] text-[#8C877E] hover:text-[#1C1B1A] border-l border-[#E6E2DA] pl-3"
        >
          Sign out
        </Link>
      </nav>
    </header>
  );
}