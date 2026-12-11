"use client";

import { useMemo, useState } from "react";
import { Plus, ArrowRight, X, Trash2, CheckCircle, Gavel } from "lucide-react";
import Navbar, { ActiveSection } from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import WatchCard from "@/components/WatchCard";
import WtbCard from "@/components/WtbCard";
import MessagesView from "@/components/MessagesView";
import SellModal from "@/components/SellModal";
import GuidelinesSupportModal, {
  InfoModalTab,
} from "@/components/GuidelinesSupportModal";
import {
  useMarket,
  WatchListing,
} from "@/context/MarketContext";

export default function MarketplacePage() {
  const {
    currentUserEmail,
    currentUserName,
    watches,
    savedIds,
    threads,
    toggleSave,
    addListing,
    toggleListingSold,
    deleteListing,
    placeBid,
    startConversation,
    markThreadRead,
    sendMessage,
  } = useMarket();

  const [activeSection, setActiveSection] = useState<ActiveSection>("WTS");
  const [searchQuery, setSearchQuery] = useState("");
  const [brandFilter, setBrandFilter] = useState("ALL");
  const [priceFilter, setPriceFilter] = useState("ALL");
  const [conditionFilter, setConditionFilter] = useState("ALL");
  const [locationFilter, setLocationFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState<"NEWEST" | "PRICE_ASC" | "PRICE_DESC">(
    "NEWEST"
  );

  const [isSellModalOpen, setIsSellModalOpen] = useState(false);
  const [modalDefaultType, setModalDefaultType] = useState<"WTS" | "WTB">("WTS");
  const [infoModalTab, setInfoModalTab] = useState<InfoModalTab>(null);
  const [selectedWatch, setSelectedWatch] = useState<WatchListing | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [bidAmount, setBidAmount] = useState("");
  const [bidSuccess, setBidSuccess] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeThreadId, setActiveThreadId] = useState<string>(
    threads[0]?.id || ""
  );

  const handleOpenModal = (type: "WTS" | "WTB") => {
    setModalDefaultType(type);
    setIsSellModalOpen(true);
  };

  const handleOpenWatchModal = (watch: WatchListing) => {
    setSelectedWatch(watch);
    setActivePhotoIndex(0);
    setBidAmount(Math.round(watch.price * 0.95).toString());
    setBidSuccess(false);
  };

  const handlePlaceBidSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedWatch || !bidAmount) return;
    placeBid(selectedWatch, Number(bidAmount));
    setBidSuccess(true);
  };

  const handleStartChat = (item: WatchListing) => {
    const threadId = startConversation(item);
    setActiveThreadId(threadId);
    setSelectedWatch(null);
    setActiveSection("MESSAGES");
  };

  const handleSelectThread = (id: string) => {
    setActiveThreadId(id);
    markThreadRead(id);
  };

  const uniqueBrands = useMemo(
    () => Array.from(new Set(watches.map((w) => w.brand))),
    [watches]
  );

  const filteredWatches = useMemo(() => {
    return watches
      .filter((w) => {
        if (activeSection === "SAVED") return savedIds.includes(w.id);
        if (activeSection === "MY_LISTINGS")
          return w.sellerEmail === currentUserEmail;
        if (activeSection === "WTB") return w.type === "WTB" && w.visible;
        return w.type === "WTS" && w.visible;
      })
      .filter((w) => {
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return (
          w.brand.toLowerCase().includes(q) ||
          w.model.toLowerCase().includes(q) ||
          w.reference.toLowerCase().includes(q)
        );
      })
      .filter((w) => (brandFilter === "ALL" ? true : w.brand === brandFilter))
      .filter((w) =>
        conditionFilter === "ALL" ? true : w.condition === conditionFilter
      )
      .filter((w) =>
        locationFilter === "ALL"
          ? true
          : w.location.toLowerCase().includes(locationFilter.toLowerCase())
      )
      .filter((w) => {
        if (priceFilter === "UNDER_50K") return w.price < 50000;
        if (priceFilter === "50K_100K")
          return w.price >= 50000 && w.price <= 100000;
        if (priceFilter === "OVER_100K") return w.price > 100000;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "PRICE_ASC") return a.price - b.price;
        if (sortBy === "PRICE_DESC") return b.price - a.price;
        return 0;
      });
  }, [
    watches,
    activeSection,
    savedIds,
    currentUserEmail,
    searchQuery,
    brandFilter,
    conditionFilter,
    locationFilter,
    priceFilter,
    sortBy,
  ]);

  const wtsCount = watches.filter((w) => w.type === "WTS").length + 122;
  const wtbCount = watches.filter((w) => w.type === "WTB").length + 45;
  const myListings = watches.filter((w) => w.sellerEmail === currentUserEmail);
  const unreadMessagesCount = threads.filter((t) => t.unread).length;

  const headerMeta: Record<
    ActiveSection,
    { kicker: string; title: string; subtitle: string }
  > = {
    WTS: {
      kicker: "THE MARKETPLACE / WTS",
      title: "Find your next timepiece.",
      subtitle: "Want to sell · Explore watches offered by the community.",
    },
    WTB: {
      kicker: "THE MARKETPLACE / WTB",
      title: "Collector requests.",
      subtitle:
        "Want to buy · Browse timepieces the community is actively hunting for.",
    },
    SAVED: {
      kicker: "YOUR COLLECTION / SAVED",
      title: "Saved watches.",
      subtitle:
        "Keep track of listings and WTB requests you have bookmarked.",
    },
    MY_LISTINGS: {
      kicker: "YOUR COLLECTION / LISTINGS",
      title: "My listings.",
      subtitle:
        "Manage your active WTS watches and WTB requests in one place.",
    },
    MESSAGES: {
      kicker: "YOUR COLLECTION / INBOX",
      title: "My messages.",
      subtitle: "Direct conversations with buyers and sellers.",
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4]">
      <Navbar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        unreadMessagesCount={unreadMessagesCount}
      />

      <div className="flex flex-1">
        <div className="hidden lg:block">
          <Sidebar
            activeSection={activeSection}
            onSelectSection={setActiveSection}
            wtsCount={wtsCount}
            wtbCount={wtbCount}
            savedCount={savedIds.length}
            myListingsCount={myListings.length}
            unreadMessagesCount={unreadMessagesCount}
            onOpenSellModal={handleOpenModal}
            onOpenInfoModal={(tab) => setInfoModalTab(tab)}
          />
        </div>

        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-black/40"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative z-10 bg-[#FBFBF9]">
              <Sidebar
                activeSection={activeSection}
                onSelectSection={(sec) => {
                  setActiveSection(sec);
                  setMobileMenuOpen(false);
                }}
                wtsCount={wtsCount}
                wtbCount={wtbCount}
                savedCount={savedIds.length}
                myListingsCount={myListings.length}
                unreadMessagesCount={unreadMessagesCount}
                onOpenSellModal={(type) => {
                  setMobileMenuOpen(false);
                  handleOpenModal(type);
                }}
                onOpenInfoModal={(tab) => {
                  setMobileMenuOpen(false);
                  setInfoModalTab(tab);
                }}
              />
            </div>
          </div>
        )}

        <main className="flex-1 px-4 sm:px-8 py-7 max-w-6xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[#7A2E3A]">
                {headerMeta[activeSection].kicker}
              </p>
              <h1 className="font-serif-editorial text-3xl text-[#1C1B1A] mt-1">
                {headerMeta[activeSection].title}
              </h1>
              <p className="text-xs text-[#6B6762] mt-1">
                {headerMeta[activeSection].subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              {activeSection === "WTB" ? (
                <button
                  onClick={() => handleOpenModal("WTB")}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#7A2E3A] px-4 py-2 text-xs font-medium text-white hover:bg-[#63242E] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Post a WTB request
                </button>
              ) : (
                <button
                  onClick={() => handleOpenModal("WTS")}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#7A2E3A] px-4 py-2 text-xs font-medium text-white hover:bg-[#63242E] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Sell a watch
                </button>
              )}
            </div>
          </div>

          {activeSection === "MESSAGES" && (
            <div className="mt-6">
              <MessagesView
                threads={threads}
                activeThreadId={activeThreadId}
                onSelectThread={handleSelectThread}
                onSendMessage={sendMessage}
              />
            </div>
          )}

          {activeSection === "MY_LISTINGS" && (
            <div className="mt-6 space-y-4">
              {myListings.length === 0 ? (
                <div className="rounded-xl border border-[#E6E2DA] bg-white p-12 text-center">
                  <p className="text-sm font-medium text-[#1C1B1A]">
                    You haven&apos;t posted any listings yet.
                  </p>
                  <button
                    onClick={() => handleOpenModal("WTS")}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-[#7A2E3A] px-4 py-2 text-xs font-medium text-white"
                  >
                    <Plus className="w-3.5 h-3.5" /> Create your first listing
                  </button>
                </div>
              ) : (
                <div className="bg-white rounded-xl border border-[#E6E2DA] overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#E6E2DA] text-[10px] font-semibold uppercase tracking-wider text-[#8C877E] bg-[#FBFBF9]">
                        <th className="py-3 px-4">Type</th>
                        <th className="py-3 px-4">Timepiece</th>
                        <th className="py-3 px-4">Photos</th>
                        <th className="py-3 px-4">Price / Budget</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F0EDE6] text-xs">
                      {myListings.map((item) => (
                        <tr key={item.id} className="hover:bg-[#FAF9F6]">
                          <td className="py-3.5 px-4">
                            <span
                              className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                                item.type === "WTB"
                                  ? "bg-[#F3E8EA] text-[#7A2E3A]"
                                  : "bg-[#F5F3EE] text-[#1C1B1A]"
                              }`}
                            >
                              {item.type}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-medium text-[#1C1B1A]">
                            {item.brand} {item.model}
                            <span className="block text-[11px] font-normal text-[#8C877E]">
                              {item.reference} · {item.year}
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            {item.images.length > 0 ? (
                              <div className="flex items-center gap-1.5">
                                <img
                                  src={item.images[0]}
                                  alt={item.model}
                                  className="w-8 h-8 rounded object-cover border border-[#E6E2DA]"
                                />
                                <span className="text-[11px] text-[#6B6762]">
                                  {item.images.length}
                                </span>
                              </div>
                            ) : (
                              <span className="text-[11px] text-[#8C877E]">
                                None
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-[#1C1B1A]">
                            {item.price.toLocaleString()} PHP
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                                item.status === "Sold"
                                  ? "bg-[#EFECE6] text-[#6B6762]"
                                  : "bg-[#E8F3EE] text-[#2E7D5B]"
                              }`}
                            >
                              {item.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                onClick={() => toggleListingSold(item.id)}
                                className="inline-flex items-center gap-1 rounded border border-[#E2DFD9] px-2.5 py-1 text-[11px] font-medium text-[#1C1B1A] hover:bg-[#F5F3EE]"
                              >
                                <CheckCircle className="w-3 h-3" />
                                {item.status === "Sold" ? "Relist" : "Mark Sold"}
                              </button>
                              <button
                                onClick={() => deleteListing(item.id)}
                                aria-label="Delete listing"
                                className="p-1.5 rounded text-[#8C877E] hover:text-[#7A2E3A] hover:bg-[#F3E8EA]"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {(activeSection === "WTS" ||
            activeSection === "WTB" ||
            activeSection === "SAVED") && (
            <>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={brandFilter}
                    onChange={(e) => setBrandFilter(e.target.value)}
                    className="rounded-md border border-[#E2DFD9] bg-white px-3 py-1.5 text-xs text-[#1C1B1A] focus:outline-none"
                  >
                    <option value="ALL">All brands</option>
                    {uniqueBrands.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>

                  <select
                    value={priceFilter}
                    onChange={(e) => setPriceFilter(e.target.value)}
                    className="rounded-md border border-[#E2DFD9] bg-white px-3 py-1.5 text-xs text-[#1C1B1A] focus:outline-none"
                  >
                    <option value="ALL">
                      {activeSection === "WTB" ? "Budget range" : "Price range"}
                    </option>
                    <option value="UNDER_50K">Under $50,000</option>
                    <option value="50K_100K">$50,000 – $100,000</option>
                    <option value="OVER_100K">Over $100,000</option>
                  </select>

                  <select
                    value={conditionFilter}
                    onChange={(e) => setConditionFilter(e.target.value)}
                    className="rounded-md border border-[#E2DFD9] bg-white px-3 py-1.5 text-xs text-[#1C1B1A] focus:outline-none"
                  >
                    <option value="ALL">Condition</option>
                    <option value="Like new">Like new</option>
                    <option value="Excellent">Excellent</option>
                    <option value="Very good">Very good</option>
                  </select>

                  <select
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    className="rounded-md border border-[#E2DFD9] bg-white px-3 py-1.5 text-xs text-[#1C1B1A] focus:outline-none"
                  >
                    <option value="ALL">Location</option>
                    <option value="Mindanao">Mindanao</option>
                    <option value="Luzon">Luzon</option>
                    <option value="Visayas">Visayas</option>
                  </select>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="text-[#8C877E]">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="bg-transparent font-medium text-[#1C1B1A] focus:outline-none cursor-pointer"
                  >
                    <option value="NEWEST">Newest first</option>
                    <option value="PRICE_ASC">Price: Low to High</option>
                    <option value="PRICE_DESC">Price: High to Low</option>
                  </select>
                </div>
              </div>

              <div className="mt-5 mb-3 flex items-center justify-between text-[11px] text-[#8C877E]">
                <span>
                  <strong className="text-[#1C1B1A]">
                    {activeSection === "WTS" ? wtsCount : filteredWatches.length}
                  </strong>{" "}
                  {activeSection === "WTB"
                    ? "active requests"
                    : "watches available"}
                </span>
                <span>All prices in PHP · Shipping not included</span>
              </div>

              {filteredWatches.length === 0 ? (
                <div className="rounded-xl border border-[#E6E2DA] bg-white p-12 text-center">
                  <p className="text-sm font-medium text-[#1C1B1A]">
                    {activeSection === "SAVED"
                      ? "No saved watches yet. Click the heart icon on any listing to bookmark it."
                      : "No timepieces match your current filters."}
                  </p>
                  {activeSection !== "SAVED" && (
                    <button
                      onClick={() => {
                        setBrandFilter("ALL");
                        setPriceFilter("ALL");
                        setConditionFilter("ALL");
                        setLocationFilter("ALL");
                        setSearchQuery("");
                      }}
                      className="mt-3 text-xs font-semibold text-[#7A2E3A] hover:underline"
                    >
                      Reset all filters
                    </button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {(activeSection === "WTS"
                    ? filteredWatches.slice(0, 3)
                    : filteredWatches
                  ).map((item) =>
                    item.type === "WTB" ? (
                      <WtbCard
                        key={item.id}
                        request={item}
                        isSaved={savedIds.includes(item.id)}
                        onToggleSave={toggleSave}
                        onOfferWatch={handleStartChat}
                      />
                    ) : (
                      <WatchCard
                        key={item.id}
                        watch={item}
                        isSaved={savedIds.includes(item.id)}
                        onToggleSave={toggleSave}
                        onSelectWatch={handleOpenWatchModal}
                      />
                    )
                  )}
                </div>
              )}

              {activeSection === "WTS" && (
                <section className="mt-9">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="font-serif-editorial text-lg text-[#1C1B1A]">
                      Just added
                    </h2>
                    <button
                      onClick={() => setActiveSection("WTS")}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#7A2E3A] hover:underline"
                    >
                      View all watches <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="bg-white rounded-xl border border-[#E6E2DA] overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[#E6E2DA] text-[10px] font-semibold uppercase tracking-wider text-[#8C877E] bg-[#FBFBF9]">
                          <th className="py-2.5 px-4">Watch</th>
                          <th className="py-2.5 px-4">Condition</th>
                          <th className="py-2.5 px-4">Box &amp; papers</th>
                          <th className="py-2.5 px-4">Asking price</th>
                          <th className="py-2.5 px-4 text-right">Listed</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F0EDE6] text-xs">
                        {watches
                          .filter((w) => w.type === "WTS" && w.visible)
                          .slice(3)
                          .map((item) => (
                            <tr
                              key={item.id}
                              onClick={() => handleOpenWatchModal(item)}
                              className="hover:bg-[#FAF9F6] cursor-pointer transition-colors"
                            >
                              <td className="py-3 px-4 font-medium text-[#1C1B1A]">
                                {item.brand.charAt(0) +
                                  item.brand.slice(1).toLowerCase()}{" "}
                                {item.model} · {item.reference}
                              </td>
                              <td className="py-3 px-4 text-[#6B6762]">
                                {item.condition}
                              </td>
                              <td className="py-3 px-4 text-[#6B6762]">
                                {item.inclusions}
                              </td>
                              <td className="py-3 px-4 font-semibold text-[#7A2E3A]">
                                {item.price.toLocaleString()} PHP
                              </td>
                              <td className="py-3 px-4 text-right text-[#8C877E]">
                                {item.listedAgo}
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}
            </>
          )}
        </main>
      </div>

      <SellModal
        isOpen={isSellModalOpen}
        defaultType={modalDefaultType}
        onClose={() => setIsSellModalOpen(false)}
        onAddListing={(data) => {
          const created = addListing(data);
          setActiveSection(created.type);
        }}
      />

      <GuidelinesSupportModal
        activeTab={infoModalTab}
        defaultName={currentUserName}
        defaultEmail={currentUserEmail}
        onClose={() => setInfoModalTab(null)}
        onSwitchTab={(tab) => setInfoModalTab(tab)}
      />

      {selectedWatch && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-[#E6E2DA] max-w-md w-full overflow-hidden">
            {selectedWatch.images.length > 0 && (
              <div className="relative h-56 bg-[#1C1B1A]">
                <img
                  src={selectedWatch.images[activePhotoIndex]}
                  alt={selectedWatch.model}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedWatch(null)}
                  className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white flex items-center justify-center text-[#1C1B1A]"
                >
                  <X className="w-4 h-4" />
                </button>

                {selectedWatch.images.length > 1 && (
                  <div className="absolute bottom-2.5 left-3 flex gap-1.5">
                    {selectedWatch.images.map((img, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setActivePhotoIndex(i)}
                        className={`h-9 w-9 rounded overflow-hidden border-2 ${
                          activePhotoIndex === i
                            ? "border-[#7A2E3A]"
                            : "border-white/70 opacity-75"
                        }`}
                      >
                        <img
                          src={img}
                          alt={`Thumb ${i + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="p-5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#7A2E3A]">
                {selectedWatch.brand} · {selectedWatch.type}
              </p>
              <h3 className="font-serif-editorial text-2xl text-[#1C1B1A]">
                {selectedWatch.model}
              </h3>
              <p className="text-xs text-[#6B6762] mt-1">
                {selectedWatch.reference} · {selectedWatch.year} ·{" "}
                {selectedWatch.condition} · {selectedWatch.inclusions}
              </p>
              {selectedWatch.notes && (
                <p className="text-xs text-[#6B6762] mt-2 bg-[#FAF9F6] p-2.5 rounded border border-[#F0EDE6]">
                  {selectedWatch.notes}
                </p>
              )}

              <p className="text-xl font-bold text-[#1C1B1A] mt-3">
                ${selectedWatch.price.toLocaleString()} PHP
              </p>
              <p className="text-xs text-[#6B6762] mt-0.5">
                Seller: <strong>{selectedWatch.seller}</strong> (
                {selectedWatch.location})
              </p>

              {selectedWatch.sellerEmail !== currentUserEmail && (
                <form
                  onSubmit={handlePlaceBidSubmit}
                  className="mt-4 pt-3 border-t border-[#F0EDE6]"
                >
                  <label className="block text-[11px] font-medium text-[#6B6762] mb-1">
                    Make an offer / Place a bid (PHP)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={bidAmount}
                      onChange={(e) => setBidAmount(e.target.value)}
                      className="flex-1 rounded-md border border-[#E2DFD9] px-3 py-1.5 text-xs focus:border-[#7A2E3A] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1 rounded-md border border-[#7A2E3A] px-3 py-1.5 text-xs font-semibold text-[#7A2E3A] hover:bg-[#F3E8EA]"
                    >
                      <Gavel className="w-3.5 h-3.5" /> Place Bid
                    </button>
                  </div>
                  {bidSuccess && (
                    <p className="text-[11px] text-[#2E7D5B] mt-1.5 font-medium">
                      Bid submitted! View it anytime in your Profile → Bids tab.
                    </p>
                  )}
                </form>
              )}

              <button
                onClick={() => handleStartChat(selectedWatch)}
                className="mt-4 w-full rounded-md bg-[#7A2E3A] py-2.5 text-xs font-medium text-white hover:bg-[#63242E]"
              >
                Message Seller
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}