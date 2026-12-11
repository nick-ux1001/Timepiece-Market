"use client";

import {
  Tag,
  ShoppingBag,
  Heart,
  LayoutList,
  MessageSquare,
  FileText,
  HelpCircle,
  ArrowRight,
} from "lucide-react";
import { ActiveSection } from "./Navbar";

interface SidebarProps {
  activeSection: ActiveSection;
  onSelectSection: (section: ActiveSection) => void;
  wtsCount: number;
  wtbCount: number;
  savedCount: number;
  myListingsCount: number;
  unreadMessagesCount: number;
  onOpenSellModal: (defaultType: "WTS" | "WTB") => void;
  onOpenInfoModal: (tab: "GUIDELINES" | "SUPPORT") => void;
}

export default function Sidebar({
  activeSection,
  onSelectSection,
  wtsCount,
  wtbCount,
  savedCount,
  myListingsCount,
  unreadMessagesCount,
  onOpenSellModal,
  onOpenInfoModal,
}: SidebarProps) {
  return (
    <aside className="w-60 shrink-0 bg-[#FBFBF9] border-r border-[#E6E2DA] flex flex-col justify-between p-4 min-h-[calc(100vh-4rem)]">
      <div className="space-y-6">
        <div>
          <p className="px-3 text-[10px] font-semibold tracking-[0.1em] uppercase text-[#8C877E] mb-2">
            MARKETPLACE
          </p>
          <div className="space-y-1">
            <button
              onClick={() => onSelectSection("WTS")}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-colors ${
                activeSection === "WTS"
                  ? "bg-[#F3E8EA] text-[#7A2E3A]"
                  : "text-[#1C1B1A] hover:bg-[#F3F1EC]"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Tag className="w-4 h-4" />
                <div>
                  <div className="text-xs font-semibold leading-tight">WTS</div>
                  <div className="text-[10px] opacity-75">Want to sell</div>
                </div>
              </div>
              <span className="text-[11px] font-medium">{wtsCount}</span>
            </button>

            <button
              onClick={() => onSelectSection("WTB")}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-colors ${
                activeSection === "WTB"
                  ? "bg-[#F3E8EA] text-[#7A2E3A]"
                  : "text-[#1C1B1A] hover:bg-[#F3F1EC]"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4" />
                <div>
                  <div className="text-xs font-semibold leading-tight">WTB</div>
                  <div className="text-[10px] opacity-75">Want to buy</div>
                </div>
              </div>
              <span className="text-[11px] font-medium">{wtbCount}</span>
            </button>
          </div>
        </div>

        <div>
          <p className="px-3 text-[10px] font-semibold tracking-[0.1em] uppercase text-[#8C877E] mb-2">
            YOUR COLLECTION
          </p>
          <div className="space-y-1 text-xs">
            <button
              onClick={() => onSelectSection("SAVED")}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${
                activeSection === "SAVED"
                  ? "bg-[#F3E8EA] text-[#7A2E3A] font-semibold"
                  : "text-[#4A4743] hover:bg-[#F3F1EC]"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Heart className="w-4 h-4" />
                Saved watches
              </span>
              {savedCount > 0 && (
                <span className="text-[11px] font-medium">{savedCount}</span>
              )}
            </button>

            <button
              onClick={() => onSelectSection("MY_LISTINGS")}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${
                activeSection === "MY_LISTINGS"
                  ? "bg-[#F3E8EA] text-[#7A2E3A] font-semibold"
                  : "text-[#4A4743] hover:bg-[#F3F1EC]"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <LayoutList className="w-4 h-4" />
                My listings
              </span>
              <span className="text-[11px] font-medium">{myListingsCount}</span>
            </button>

            <button
              onClick={() => onSelectSection("MESSAGES")}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${
                activeSection === "MESSAGES"
                  ? "bg-[#F3E8EA] text-[#7A2E3A] font-semibold"
                  : "text-[#4A4743] hover:bg-[#F3F1EC]"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4" />
                Messages
              </span>
              {unreadMessagesCount > 0 && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#EFECE6] text-[#6B6762] font-medium">
                  {unreadMessagesCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="rounded-xl bg-[#F2EFE9] border border-[#E6E2DA] p-4">
          <h3 className="font-serif-editorial text-sm text-[#1C1B1A] mb-1">
            Looking for the one?
          </h3>
          <p className="text-[11px] text-[#6B6762] leading-relaxed mb-3">
            Tell the community what you&apos;re searching for.
          </p>
          <button
            onClick={() => onOpenSellModal("WTB")}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7A2E3A] hover:underline"
          >
            Post a WTB request <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="pt-6 border-t border-[#E6E2DA] space-y-2 text-[11px] text-[#6B6762]">
        <button
          type="button"
          onClick={() => onOpenInfoModal("GUIDELINES")}
          className="flex items-center gap-2 hover:text-[#1C1B1A]"
        >
          <FileText className="w-3.5 h-3.5" />
          Trading guidelines
        </button>
        <button
          type="button"
          onClick={() => onOpenInfoModal("SUPPORT")}
          className="flex items-center gap-2 hover:text-[#1C1B1A]"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          Help &amp; support
        </button>
        <p className="text-[10px] text-[#A39E96] pt-2">
          © 2026 Timepiece Market
        </p>
      </div>
    </aside>
  );
}