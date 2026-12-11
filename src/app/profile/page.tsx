"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Eye,
  EyeOff,
  Trash2,
  Star,
  MapPin,
  Edit3,
  MessageSquare,
  X,
  Plus,
} from "lucide-react";
import {
  useMarket,
  CURRENT_USER,
  CompletedTransaction,
} from "@/context/MarketContext";

type ProfileTab = "ORDERS" | "BIDS" | "TRANSACTIONS";

export default function ProfilePage() {
  const {
    watches,
    bids,
    transactions,
    reviews,
    toggleListingSold,
    toggleListingVisibility,
    deleteListing,
    cancelBid,
    submitTransactionFeedback,
  } = useMarket();

  const [activeTab, setActiveTab] = useState<ProfileTab>("ORDERS");

  // Orders Filters & Section Toggles
  const [orderSearch, setOrderSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortField, setSortField] = useState<"NAME" | "PRICE" | "RECENT">("RECENT");
  const [showWtsSection, setShowWtsSection] = useState(true);
  const [showWtbSection, setShowWtbSection] = useState(true);

  // Feedback & Reputation Modals
  const [feedbackTx, setFeedbackTx] = useState<CompletedTransaction | null>(null);
  const [feedbackRating, setFeedbackRating] =
    useState<"+1 Positive" | "Neutral" | "-1 Negative">("+1 Positive");
  const [feedbackComment, setFeedbackComment] = useState("");
  const [showReputationModal, setShowReputationModal] = useState(false);

  // Status Edit
  const [statusText, setStatusText] = useState("ONLINE · DAVAO CITY");
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  const userOrders = useMemo(
    () => watches.filter((w) => w.seller === CURRENT_USER),
    [watches]
  );

  const wtsOrders = userOrders.filter((o) => o.type === "WTS");
  const wtbOrders = userOrders.filter((o) => o.type === "WTB");
  const totalSalesValue = wtsOrders.reduce((acc, item) => acc + item.price, 0);
  const totalBuysValue = wtbOrders.reduce((acc, item) => acc + item.price, 0);

  const reputationScore = reviews.reduce((acc, r) => {
    if (r.rating === "+1 Positive") return acc + 1;
    if (r.rating === "-1 Negative") return acc - 1;
    return acc;
  }, 0);

  const filteredOrders = useMemo(() => {
    return userOrders
      .filter((o) => {
        if (!orderSearch.trim()) return true;
        const q = orderSearch.toLowerCase();
        return (
          o.brand.toLowerCase().includes(q) ||
          o.model.toLowerCase().includes(q) ||
          o.reference.toLowerCase().includes(q)
        );
      })
      .filter((o) => (minPrice ? o.price >= Number(minPrice) : true))
      .filter((o) => (maxPrice ? o.price <= Number(maxPrice) : true))
      .sort((a, b) => {
        if (sortField === "NAME") return a.model.localeCompare(b.model);
        if (sortField === "PRICE") return b.price - a.price;
        return 0;
      });
  }, [userOrders, orderSearch, minPrice, maxPrice, sortField]);

  const filteredWts = filteredOrders.filter((o) => o.type === "WTS");
  const filteredWtb = filteredOrders.filter((o) => o.type === "WTB");

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackTx) return;
    submitTransactionFeedback(feedbackTx.id, feedbackRating, feedbackComment);
    setFeedbackTx(null);
    setFeedbackComment("");
    setFeedbackRating("+1 Positive");
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#1C1B1A]">
      <header className="bg-white border-b border-[#E6E2DA] px-4 lg:px-8 h-14 flex items-center justify-between">
        <Link
          href="/market"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#6B6762] hover:text-[#1C1B1A] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Marketplace
        </Link>

        <Link
          href="/market"
          className="font-serif-editorial text-base text-[#1C1B1A]"
        >
          Timepiece Market
        </Link>
      </header>

      {/* Profile Hero Banner */}
      <section className="bg-[#F2EFE9] border-b border-[#E6E2DA]">
        <div className="max-w-6xl mx-auto px-4 lg:px-8 pt-8 pb-0">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-7">
            <div className="flex items-center gap-5">
              <div>
                <div className="h-20 w-20 rounded-full bg-[#1C1B1A] text-[#F8F7F4] flex items-center justify-center font-serif-editorial text-2xl border-2 border-white">
                  RM
                </div>
                <span className="mt-2 block text-center text-[10px] font-semibold tracking-wider uppercase text-[#2E7D5B]">
                  {statusText}
                </span>
              </div>

              <div>
                <div className="flex items-center gap-3">
                  <h1 className="font-serif-editorial text-2xl sm:text-3xl text-[#1C1B1A]">
                    {CURRENT_USER}
                  </h1>
                  <span className="rounded bg-white border border-[#E2DFD9] px-2 py-0.5 text-[10px] font-semibold text-[#6B6762]">
                    VERIFIED COLLECTOR
                  </span>
                </div>

                <p className="flex items-center gap-1.5 text-xs text-[#6B6762] mt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#7A2E3A]" />
                  Davao City, Mindanao · Member since 2025
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowReputationModal(true)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-white border border-[#E2DFD9] px-3 py-1 text-xs font-medium text-[#1C1B1A] hover:border-[#7A2E3A] transition-colors"
                  >
                    <Star className="w-3.5 h-3.5 text-[#7A2E3A] fill-[#7A2E3A]" />
                    <span className="font-bold text-[#7A2E3A]">
                      +{reputationScore}
                    </span>
                    <span className="text-[#6B6762]">
                      Reputation ({reviews.length} reviews)
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsEditingProfile(!isEditingProfile)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#D8D3C8] bg-[#FAF9F6] px-3 py-1 text-xs font-medium text-[#4A4743] hover:text-[#1C1B1A]"
                  >
                    <Edit3 className="w-3 h-3" />
                    Edit Profile
                  </button>
                </div>

                {isEditingProfile && (
                  <div className="mt-3 flex items-center gap-2">
                    <select
                      value={statusText}
                      onChange={(e) => setStatusText(e.target.value)}
                      className="rounded border border-[#D8D3C8] bg-white px-2.5 py-1 text-xs"
                    >
                      <option value="ONLINE · DAVAO CITY">Online · Davao City</option>
                      <option value="OPEN TO TRADES">Open to Trades</option>
                      <option value="AWAY">Away</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => setIsEditingProfile(false)}
                      className="rounded bg-[#7A2E3A] px-2.5 py-1 text-xs text-white"
                    >
                      Save
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Summary Telemetry Block */}
            <div className="grid grid-cols-1 gap-1.5 text-xs bg-white/80 border border-[#E6E2DA] rounded-lg px-4 py-3 min-w-[260px]">
              <div className="flex justify-between gap-6">
                <span className="font-semibold text-[#1C1B1A]">
                  {userOrders.length} Orders
                </span>
                <span className="text-[#8C877E]">/ In Total</span>
              </div>
              <div className="flex justify-between gap-6">
                <span className="font-semibold text-[#1C1B1A]">
                  {wtsOrders.length} Orders, {totalSalesValue.toLocaleString()} PHP
                </span>
                <span className="text-[#8C877E]">/ Listed Sales</span>
              </div>
              <div className="flex justify-between gap-6">
                <span className="font-semibold text-[#1C1B1A]">
                  {wtbOrders.length} Orders, {totalBuysValue.toLocaleString()} PHP
                </span>
                <span className="text-[#8C877E]">/ Listed Buys</span>
              </div>
            </div>
          </div>

          {/* 3 Primary Tabs: ORDERS, BIDS, TRANSACTIONS */}
          <nav className="flex items-center gap-8 border-t border-[#E6E2DA]/70">
            {(
              [
                { id: "ORDERS", label: "ORDERS", count: userOrders.length },
                { id: "BIDS", label: "BIDS", count: bids.length },
                {
                  id: "TRANSACTIONS",
                  label: "TRANSACTIONS",
                  count: transactions.length,
                },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-3.5 text-xs font-semibold tracking-[0.08em] border-b-2 transition-colors flex items-center gap-2 ${
                    isActive
                      ? "border-[#7A2E3A] text-[#7A2E3A]"
                      : "border-transparent text-[#6B6762] hover:text-[#1C1B1A]"
                  }`}
                >
                  {tab.label}
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                      isActive
                        ? "bg-[#F3E8EA] text-[#7A2E3A]"
                        : "bg-[#E6E2DA] text-[#6B6762]"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 lg:px-8 py-7">
        {/* 1. ORDERS TAB */}
        {activeTab === "ORDERS" && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-[#E6E2DA] p-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex-1 max-w-md">
                <label className="block text-[11px] font-medium text-[#6B6762] mb-1">
                  Search by name or reference
                </label>
                <input
                  type="text"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  placeholder="e.g. Speedmaster, Presage, Datejust..."
                  className="w-full rounded-md border border-[#E2DFD9] bg-[#F8F7F4] px-3 py-2 text-xs text-[#1C1B1A] focus:bg-white focus:border-[#7A2E3A] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-end gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-[#6B6762] mb-1">
                    Min Price (PHP)
                  </label>
                  <input
                    type="number"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    placeholder="0"
                    className="w-28 rounded-md border border-[#E2DFD9] bg-[#F8F7F4] px-3 py-2 text-xs focus:bg-white focus:border-[#7A2E3A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-[#6B6762] mb-1">
                    Max Price (PHP)
                  </label>
                  <input
                    type="number"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    placeholder="Max"
                    className="w-28 rounded-md border border-[#E2DFD9] bg-[#F8F7F4] px-3 py-2 text-xs focus:bg-white focus:border-[#7A2E3A] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="bg-[#FBFBF9] rounded-lg border border-[#E6E2DA] px-4 py-2.5 flex flex-wrap items-center gap-6 text-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C877E]">
                SORT BY
              </span>
              {(
                [
                  { id: "RECENT", label: "Creation date" },
                  { id: "NAME", label: "Name" },
                  { id: "PRICE", label: "Unit price" },
                ] as const
              ).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSortField(option.id)}
                  className={`pb-0.5 border-b-2 transition-colors ${
                    sortField === option.id
                      ? "border-[#7A2E3A] font-semibold text-[#1C1B1A]"
                      : "border-transparent text-[#6B6762] hover:text-[#1C1B1A]"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* WANT TO SELL COLUMN */}
              <div className="space-y-3">
                <div className="flex items-center justify-between bg-white border border-[#E6E2DA] rounded-lg px-4 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded bg-[#7A2E3A] px-2.5 py-1 text-[11px] font-semibold text-white">
                      Want to Sell
                    </span>
                    <span className="text-xs text-[#6B6762]">
                      {filteredWts.filter((w) => w.visible).length} visible,{" "}
                      {filteredWts.filter((w) => !w.visible).length} hidden
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setShowWtsSection(true)}
                      className={`px-2 py-1 rounded border ${
                        showWtsSection
                          ? "border-[#7A2E3A] text-[#7A2E3A] font-medium"
                          : "border-[#E2DFD9] text-[#6B6762]"
                      }`}
                    >
                      Show All
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowWtsSection(false)}
                      className={`px-2 py-1 rounded border ${
                        !showWtsSection
                          ? "border-[#7A2E3A] text-[#7A2E3A] font-medium"
                          : "border-[#E2DFD9] text-[#6B6762]"
                      }`}
                    >
                      Hide All
                    </button>
                  </div>
                </div>

                {!showWtsSection || filteredWts.length === 0 ? (
                  <div className="bg-white border border-[#E6E2DA] rounded-xl p-10 text-center text-xs text-[#8C877E]">
                    {!showWtsSection ? "Want to Sell listings hidden." : "Orders Not Found"}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredWts.map((item) => (
                      <div
                        key={item.id}
                        className={`bg-white border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-opacity ${
                          item.visible
                            ? "border-[#E6E2DA]"
                            : "border-[#E6E2DA] opacity-60"
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <div className="flex flex-col items-center gap-1.5">
                            {item.images[0] && (
                              <img
                                src={item.images[0]}
                                alt={item.model}
                                className="w-14 h-14 rounded-lg object-cover border border-[#E6E2DA]"
                              />
                            )}
                            <span className="rounded bg-[#F3E8EA] px-2 py-0.5 text-[9px] font-bold uppercase text-[#7A2E3A]">
                              wts
                            </span>
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-[#1C1B1A]">
                              {item.brand} {item.model}
                            </p>
                            <p className="text-xs text-[#6B6762] mt-0.5">
                              {item.reference} · {item.condition} ({item.inclusions})
                            </p>
                            <p className="text-xs font-bold text-[#7A2E3A] mt-1.5">
                              {item.price.toLocaleString()} PHP
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5 shrink-0 text-[11px]">
                          <button
                            type="button"
                            onClick={() => toggleListingSold(item.id)}
                            className={`inline-flex items-center justify-center gap-1 rounded border px-2.5 py-1.5 font-medium transition-colors ${
                              item.status === "Sold"
                                ? "bg-[#2E7D5B] border-[#2E7D5B] text-white"
                                : "border-[#D8D3C8] text-[#1C1B1A] hover:bg-[#F5F3EE]"
                            }`}
                          >
                            <Check className="w-3 h-3" />
                            {item.status === "Sold" ? "Sold" : "Mark Sold"}
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleListingVisibility(item.id)}
                            className="inline-flex items-center justify-center gap-1 rounded border border-[#D8D3C8] px-2.5 py-1.5 text-[#4A4743] hover:bg-[#F5F3EE]"
                          >
                            {item.visible ? (
                              <>
                                <Eye className="w-3 h-3" /> Visible
                              </>
                            ) : (
                              <>
                                <EyeOff className="w-3 h-3" /> Hidden
                              </>
                            )}
                          </button>

                          <Link
                            href="/market"
                            className="inline-flex items-center justify-center gap-1 rounded border border-[#D8D3C8] px-2.5 py-1.5 text-[#4A4743] hover:bg-[#F5F3EE]"
                          >
                            View
                          </Link>

                          <button
                            type="button"
                            onClick={() => deleteListing(item.id)}
                            className="inline-flex items-center justify-center gap-1 rounded border border-[#E6D0D4] px-2.5 py-1.5 text-[#7A2E3A] hover:bg-[#F3E8EA]"
                          >
                            <Trash2 className="w-3 h-3" /> Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* WANT TO BUY COLUMN */}
              <div className="space-y-3">
                <div className="flex items-center justify-between bg-white border border-[#E6E2DA] rounded-lg px-4 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded bg-[#2E7D5B] px-2.5 py-1 text-[11px] font-semibold text-white">
                      Want to Buy
                    </span>
                    <span className="text-xs text-[#6B6762]">
                      {filteredWtb.filter((w) => w.visible).length} visible,{" "}
                      {filteredWtb.filter((w) => !w.visible).length} hidden
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setShowWtbSection(true)}
                      className={`px-2 py-1 rounded border ${
                        showWtbSection
                          ? "border-[#2E7D5B] text-[#2E7D5B] font-medium"
                          : "border-[#E2DFD9] text-[#6B6762]"
                      }`}
                    >
                      Show All
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowWtbSection(false)}
                      className={`px-2 py-1 rounded border ${
                        !showWtbSection
                          ? "border-[#2E7D5B] text-[#2E7D5B] font-medium"
                          : "border-[#E2DFD9] text-[#6B6762]"
                      }`}
                    >
                      Hide All
                    </button>
                  </div>
                </div>

                {!showWtbSection || filteredWtb.length === 0 ? (
                  <div className="bg-white border border-[#E6E2DA] rounded-xl p-10 text-center text-xs text-[#8C877E]">
                    {!showWtbSection ? "Want to Buy requests hidden." : "Orders Not Found"}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredWtb.map((item) => (
                      <div
                        key={item.id}
                        className={`bg-white border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-opacity ${
                          item.visible
                            ? "border-[#E6E2DA]"
                            : "border-[#E6E2DA] opacity-60"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          {item.images[0] && (
                            <img
                              src={item.images[0]}
                              alt={item.model}
                              className="w-12 h-12 rounded-lg object-cover border border-[#E6E2DA]"
                            />
                          )}
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="rounded bg-[#E8F3EE] px-2 py-0.5 text-[9px] font-bold uppercase text-[#2E7D5B]">
                                wtb
                              </span>
                              <p className="text-sm font-semibold text-[#1C1B1A]">
                                {item.brand} {item.model}
                              </p>
                            </div>
                            <p className="text-xs text-[#6B6762] mt-1">
                              {item.reference} · Min. {item.condition}
                            </p>
                            <p className="text-xs font-bold text-[#2E7D5B] mt-1.5">
                              Max Budget: {item.price.toLocaleString()} PHP
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5 shrink-0 text-[11px]">
                          <button
                            type="button"
                            onClick={() => toggleListingSold(item.id)}
                            className={`inline-flex items-center justify-center gap-1 rounded border px-2.5 py-1.5 font-medium ${
                              item.status === "Sold"
                                ? "bg-[#2E7D5B] border-[#2E7D5B] text-white"
                                : "border-[#D8D3C8] text-[#1C1B1A] hover:bg-[#F5F3EE]"
                            }`}
                          >
                            <Check className="w-3 h-3" />
                            {item.status === "Sold" ? "Found" : "Mark Found"}
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleListingVisibility(item.id)}
                            className="inline-flex items-center justify-center gap-1 rounded border border-[#D8D3C8] px-2.5 py-1.5 text-[#4A4743] hover:bg-[#F5F3EE]"
                          >
                            {item.visible ? (
                              <>
                                <Eye className="w-3 h-3" /> Visible
                              </>
                            ) : (
                              <>
                                <EyeOff className="w-3 h-3" /> Hidden
                              </>
                            )}
                          </button>

                          <Link
                            href="/market"
                            className="inline-flex items-center justify-center gap-1 rounded border border-[#D8D3C8] px-2.5 py-1.5 text-[#4A4743] hover:bg-[#F5F3EE]"
                          >
                            View
                          </Link>

                          <button
                            type="button"
                            onClick={() => deleteListing(item.id)}
                            className="inline-flex items-center justify-center gap-1 rounded border border-[#E6D0D4] px-2.5 py-1.5 text-[#7A2E3A] hover:bg-[#F3E8EA]"
                          >
                            <Trash2 className="w-3 h-3" /> Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 2. BIDS TAB */}
        {activeTab === "BIDS" && (
          <div className="bg-white rounded-xl border border-[#E6E2DA] overflow-x-auto">
            <div className="p-4 border-b border-[#E6E2DA] flex items-center justify-between">
              <div>
                <h2 className="font-serif-editorial text-lg text-[#1C1B1A]">
                  Active &amp; Recent Bids
                </h2>
                <p className="text-xs text-[#6B6762]">
                  Offers you have placed on community watch listings.
                </p>
              </div>
              <Link
                href="/market"
                className="inline-flex items-center gap-1 rounded-md bg-[#7A2E3A] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#63242E]"
              >
                <Plus className="w-3.5 h-3.5" /> Browse Watches
              </Link>
            </div>

            {bids.length === 0 ? (
              <div className="p-10 text-center text-xs text-[#8C877E]">
                No bids placed yet.
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E6E2DA] text-[10px] font-semibold uppercase tracking-wider text-[#8C877E] bg-[#FBFBF9]">
                    <th className="py-3 px-4">Timepiece</th>
                    <th className="py-3 px-4">Seller</th>
                    <th className="py-3 px-4">Asking Price</th>
                    <th className="py-3 px-4">Your Bid</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EDE6] text-xs">
                  {bids.map((bid) => (
                    <tr key={bid.id} className="hover:bg-[#FAF9F6]">
                      <td className="py-3.5 px-4 font-medium text-[#1C1B1A]">
                        {bid.brand} {bid.watchTitle}
                        <span className="block text-[11px] font-normal text-[#8C877E]">
                          {bid.reference} · {bid.placedAgo}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-[#6B6762]">{bid.seller}</td>
                      <td className="py-3.5 px-4 text-[#6B6762]">
                        {bid.askingPrice.toLocaleString()} PHP
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#1C1B1A]">
                        {bid.yourOffer.toLocaleString()} PHP
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                            bid.status === "Accepted"
                              ? "bg-[#E8F3EE] text-[#2E7D5B]"
                              : bid.status === "Outbid"
                              ? "bg-[#F3E8EA] text-[#7A2E3A]"
                              : "bg-[#EFECE6] text-[#6B6762]"
                          }`}
                        >
                          {bid.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            href="/market"
                            className="inline-flex items-center gap-1 rounded border border-[#E2DFD9] px-2.5 py-1 text-[11px] text-[#1C1B1A] hover:bg-[#F5F3EE]"
                          >
                            <MessageSquare className="w-3 h-3" /> Message
                          </Link>
                          <button
                            type="button"
                            onClick={() => cancelBid(bid.id)}
                            className="rounded border border-[#E6D0D4] px-2.5 py-1 text-[11px] text-[#7A2E3A] hover:bg-[#F3E8EA]"
                          >
                            Withdraw
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* 3. TRANSACTIONS TAB */}
        {activeTab === "TRANSACTIONS" && (
          <div className="bg-white rounded-xl border border-[#E6E2DA] overflow-x-auto">
            <div className="p-4 border-b border-[#E6E2DA]">
              <h2 className="font-serif-editorial text-lg text-[#1C1B1A]">
                Finished Transactions
              </h2>
              <p className="text-xs text-[#6B6762]">
                Completed purchases and sales. Buyers can leave reputation
                feedback after a purchase is finished.
              </p>
            </div>

            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E6E2DA] text-[10px] font-semibold uppercase tracking-wider text-[#8C877E] bg-[#FBFBF9]">
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Timepiece</th>
                  <th className="py-3 px-4">Counterparty</th>
                  <th className="py-3 px-4">Final Price</th>
                  <th className="py-3 px-4">Completed</th>
                  <th className="py-3 px-4 text-right">Reputation Feedback</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EDE6] text-xs">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-[#FAF9F6]">
                    <td className="py-3.5 px-4">
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                          tx.type === "Bought"
                            ? "bg-[#E8F3EE] text-[#2E7D5B]"
                            : "bg-[#F3E8EA] text-[#7A2E3A]"
                        }`}
                      >
                        {tx.type}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-[#1C1B1A]">
                      {tx.brand} {tx.watchTitle}
                      <span className="block text-[11px] font-normal text-[#8C877E]">
                        {tx.reference}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-[#6B6762]">
                      {tx.counterparty}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#1C1B1A]">
                      {tx.finalPrice.toLocaleString()} PHP
                    </td>
                    <td className="py-3.5 px-4 text-[#8C877E]">
                      {tx.completedDate}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {tx.feedbackGiven ? (
                        <div className="inline-flex flex-col items-end">
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2E7D5B]">
                            <Star className="w-3 h-3 fill-[#2E7D5B]" />
                            {tx.rating}
                          </span>
                          {tx.comment && (
                            <span className="text-[10px] text-[#8C877E] max-w-[210px] truncate">
                              &ldquo;{tx.comment}&rdquo;
                            </span>
                          )}
                        </div>
                      ) : tx.type === "Bought" ? (
                        <button
                          type="button"
                          onClick={() => setFeedbackTx(tx)}
                          className="inline-flex items-center gap-1.5 rounded-md bg-[#7A2E3A] px-3 py-1.5 text-[11px] font-medium text-white hover:bg-[#63242E] transition-colors"
                        >
                          <Star className="w-3 h-3" /> Leave Feedback
                        </button>
                      ) : (
                        <span className="text-[11px] text-[#8C877E]">
                          Awaiting buyer feedback
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* Post-Purchase Reputation Feedback Modal */}
      {feedbackTx && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-[#E6E2DA] w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-serif-editorial text-xl text-[#1C1B1A]">
                Leave Reputation Feedback
              </h3>
              <button
                type="button"
                onClick={() => setFeedbackTx(null)}
                className="text-[#8C877E] hover:text-[#1C1B1A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-[#6B6762] mb-4">
              Rate your finished purchase of{" "}
              <strong className="text-[#1C1B1A]">
                {feedbackTx.brand} {feedbackTx.watchTitle}
              </strong>{" "}
              from <strong>{feedbackTx.counterparty}</strong>.
            </p>

            <form onSubmit={handleSubmitFeedback} className="space-y-4 text-xs">
              <div>
                <label className="block font-medium mb-1.5">
                  Reputation Rating
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["+1 Positive", "Neutral", "-1 Negative"] as const).map(
                    (option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setFeedbackRating(option)}
                        className={`py-2 rounded-md border font-semibold transition-colors ${
                          feedbackRating === option
                            ? "bg-[#F3E8EA] border-[#7A2E3A] text-[#7A2E3A]"
                            : "border-[#E2DFD9] text-[#6B6762] hover:bg-[#F5F3EE]"
                        }`}
                      >
                        {option}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <label className="block font-medium mb-1.5">
                  Transaction Comment
                </label>
                <textarea
                  rows={3}
                  value={feedbackComment}
                  onChange={(e) => setFeedbackComment(e.target.value)}
                  placeholder="Share how the timepiece condition, shipping, or meetup went..."
                  className="w-full rounded-md border border-[#E2DFD9] p-3 text-xs focus:border-[#7A2E3A] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setFeedbackTx(null)}
                  className="px-4 py-2 rounded-md border border-[#E2DFD9] text-[#6B6762]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-md bg-[#7A2E3A] text-white font-medium hover:bg-[#63242E]"
                >
                  Submit Feedback
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Reputation History Modal */}
      {showReputationModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-[#E6E2DA] w-full max-w-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-serif-editorial text-xl text-[#1C1B1A]">
                  Collector Reputation (+{reputationScore})
                </h3>
                <p className="text-xs text-[#6B6762]">
                  Verified feedback earned from completed marketplace deals.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowReputationModal(false)}
                className="text-[#8C877E] hover:text-[#1C1B1A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] p-3.5 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#1C1B1A]">
                      {rev.fromUser}{" "}
                      <span className="font-normal text-[#8C877E]">
                        ({rev.role})
                      </span>
                    </span>
                    <span className="font-bold text-[#2E7D5B]">{rev.rating}</span>
                  </div>
                  <p className="text-[11px] text-[#7A2E3A] mt-0.5">
                    {rev.watchTitle}
                  </p>
                  <p className="text-[#4A4743] mt-1.5">&ldquo;{rev.comment}&rdquo;</p>
                  <p className="text-[10px] text-[#8C877E] mt-1">{rev.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}