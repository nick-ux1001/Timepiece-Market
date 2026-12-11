"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  ThumbsUp,
  Minus,
  ThumbsDown,
  Eye,
  EyeOff,
  CheckCircle2,
  MessageSquarePlus,
  LogOut,
} from "lucide-react";
import { useMarket } from "@/context/MarketContext";

type ProfileTab = "ORDERS" | "BIDS" | "TRANSACTIONS";
type OrderSubFilter = "ALL" | "WTS" | "WTB";

export default function ProfilePage() {
  const {
    currentUserEmail,
    currentUserName,
    currentProfile,
    signOut,
    updateProfileName,
    watches,
    bids,
    transactions,
    reviews,
    toggleListingSold,
    toggleListingVisibility,
    completeTransaction,
    submitFeedback,
  } = useMarket();

  const [activeTab, setActiveTab] = useState<ProfileTab>("ORDERS");
  const [orderFilter, setOrderFilter] = useState<OrderSubFilter>("ALL");

  const [isEditingName, setIsEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(currentUserName);

  const [feedbackTxId, setFeedbackTxId] = useState<string | null>(null);
  const [rating, setRating] = useState<1 | 0 | -1>(1);
  const [comment, setComment] = useState("");

  const userListings = watches.filter(
    (w) => w.sellerEmail === currentUserEmail
  );
  const filteredOrders = userListings.filter((item) =>
    orderFilter === "ALL" ? true : item.type === orderFilter
  );

  const userBids = bids.filter((b) => b.bidderEmail === currentUserEmail);
  const userTransactions = transactions.filter(
    (t) => t.ownerEmail === currentUserEmail
  );

  const userReviews = reviews.filter(
    (r) => r.targetEmail === currentUserEmail || r.reviewerEmail === currentUserEmail
  );
  const reputationScore = reviews
    .filter((r) => r.targetEmail === currentUserEmail)
    .reduce((acc, r) => acc + r.rating, 0);

  const handleSaveName = () => {
    if (!nameDraft.trim()) return;
    updateProfileName(nameDraft);
    setIsEditingName(false);
  };

  const handleFeedbackSubmit = (e: React.FormEvent, txId: string) => {
    e.preventDefault();
    submitFeedback(txId, rating, comment);
    setFeedbackTxId(null);
    setComment("");
    setRating(1);
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4]">
      <header className="sticky top-0 z-30 h-16 bg-[#FBFBF9] border-b border-[#E6E2DA] px-4 sm:px-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/market"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B6762] hover:text-[#1C1B1A]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Marketplace
          </Link>
          <span className="text-[#E6E2DA]">|</span>
          <span className="font-serif-editorial text-lg text-[#1C1B1A]">
            Collector Profile
          </span>
        </div>

        <Link
          href="/"
          onClick={signOut}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#E2DFD9] bg-white px-3 py-1.5 text-xs font-medium text-[#6B6762] hover:text-[#7A2E3A]"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign out
        </Link>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-8 py-8 space-y-6">
        <section className="bg-white rounded-xl border border-[#E6E2DA] p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="h-14 w-14 rounded-full bg-[#7A2E3A] text-white flex items-center justify-center font-serif-editorial text-xl shrink-0">
              {currentUserName.charAt(0).toUpperCase()}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                {isEditingName ? (
                  <div className="flex items-center gap-2">
                    <input
                      value={nameDraft}
                      onChange={(e) => setNameDraft(e.target.value)}
                      className="rounded-md border border-[#E2DFD9] px-2.5 py-1 text-sm font-medium text-[#1C1B1A] focus:border-[#7A2E3A] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleSaveName}
                      className="rounded-md bg-[#7A2E3A] px-3 py-1 text-xs font-medium text-white hover:bg-[#63242E]"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setNameDraft(currentUserName);
                        setIsEditingName(false);
                      }}
                      className="rounded-md border border-[#E2DFD9] px-2.5 py-1 text-xs text-[#6B6762]"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <>
                    <h1 className="font-serif-editorial text-2xl text-[#1C1B1A]">
                      {currentUserName}
                    </h1>
                    <button
                      type="button"
                      onClick={() => {
                        setNameDraft(currentUserName);
                        setIsEditingName(true);
                      }}
                      className="text-[11px] font-medium text-[#7A2E3A] hover:underline"
                    >
                      Edit name
                    </button>
                  </>
                )}

                <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F3EE] text-[#2E7D5B] px-2.5 py-0.5 text-[11px] font-semibold">
                  <Award className="w-3.5 h-3.5" />
                  Reputation: {reputationScore >= 0 ? `+${reputationScore}` : reputationScore}
                </span>
              </div>

              <p className="text-xs text-[#6B6762] mt-1">
                {currentUserEmail} · {currentProfile.location} · Member since{" "}
                {currentProfile.since}
              </p>
              <p className="text-xs text-[#2E7D5B] font-medium mt-1">
                {currentProfile.status}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-5 border-t md:border-t-0 pt-4 md:pt-0 border-[#F0EDE6] text-center">
            <div className="px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#EFECE6]">
              <p className="text-lg font-bold text-[#1C1B1A]">
                {userListings.length}
              </p>
              <p className="text-[10px] uppercase tracking-wider text-[#8C877E]">
                Orders
              </p>
            </div>
            <div className="px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#EFECE6]">
              <p className="text-lg font-bold text-[#1C1B1A]">
                {userBids.length}
              </p>
              <p className="text-[10px] uppercase tracking-wider text-[#8C877E]">
                Bids
              </p>
            </div>
            <div className="px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#EFECE6]">
              <p className="text-lg font-bold text-[#7A2E3A]">
                {reputationScore >= 0 ? `+${reputationScore}` : reputationScore}
              </p>
              <p className="text-[10px] uppercase tracking-wider text-[#8C877E]">
                Reputation
              </p>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-2 border-b border-[#E6E2DA]">
          {(
            [
              { id: "ORDERS", label: `Orders (${userListings.length})` },
              { id: "BIDS", label: `Bids (${userBids.length})` },
              {
                id: "TRANSACTIONS",
                label: `Transactions (${userTransactions.length})`,
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-[#7A2E3A] text-[#7A2E3A]"
                  : "border-transparent text-[#6B6762] hover:text-[#1C1B1A]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "ORDERS" && (
          <section className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-1.5">
                {(["ALL", "WTS", "WTB"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setOrderFilter(f)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                      orderFilter === f
                        ? "bg-[#7A2E3A] text-white"
                        : "bg-white border border-[#E2DFD9] text-[#6B6762] hover:text-[#1C1B1A]"
                    }`}
                  >
                    {f === "ALL"
                      ? "All Orders"
                      : f === "WTS"
                      ? "WTS (Selling)"
                      : "WTB (Buying)"}
                  </button>
                ))}
              </div>
              <p className="text-xs text-[#8C877E]">
                Toggle listing visibility or mark items as Sold
              </p>
            </div>

            {filteredOrders.length === 0 ? (
              <div className="bg-white rounded-xl border border-[#E6E2DA] p-10 text-center text-xs text-[#6B6762]">
                No {orderFilter === "ALL" ? "" : orderFilter} orders found for{" "}
                <strong>{currentUserEmail}</strong>.
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-[#E6E2DA] overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E6E2DA] text-[10px] font-semibold uppercase tracking-wider text-[#8C877E] bg-[#FBFBF9]">
                      <th className="py-3 px-4">Type</th>
                      <th className="py-3 px-4">Timepiece</th>
                      <th className="py-3 px-4">Price / Budget</th>
                      <th className="py-3 px-4">Sale Status</th>
                      <th className="py-3 px-4">Visibility</th>
                      <th className="py-3 px-4 text-right">Manage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0EDE6] text-xs">
                    {filteredOrders.map((item) => (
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
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3">
                            {item.images[0] ? (
                              <img
                                src={item.images[0]}
                                alt={item.model}
                                className="w-10 h-10 rounded object-cover border border-[#E6E2DA] shrink-0"
                              />
                            ) : (
                              <div className="w-10 h-10 rounded bg-[#F5F3EE] border border-[#E6E2DA] flex items-center justify-center text-[10px] text-[#8C877E] shrink-0">
                                No img
                              </div>
                            )}
                            <div>
                              <p className="font-semibold text-[#1C1B1A]">
                                {item.brand} {item.model}
                              </p>
                              <p className="text-[11px] text-[#8C877E]">
                                {item.reference} · {item.condition}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-[#1C1B1A]">
                          {item.price.toLocaleString()} PHP
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                              item.status === "Sold"
                                ? "bg-[#EFECE6] text-[#6B6762]"
                                : "bg-[#E8F3EE] text-[#2E7D5B]"
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                              item.visible
                                ? "text-[#2E7D5B]"
                                : "text-[#8C877E]"
                            }`}
                          >
                            {item.visible ? (
                              <>
                                <Eye className="w-3.5 h-3.5" /> Public
                              </>
                            ) : (
                              <>
                                <EyeOff className="w-3.5 h-3.5" /> Hidden
                              </>
                            )}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              onClick={() => toggleListingVisibility(item.id)}
                              className="rounded border border-[#E2DFD9] px-2.5 py-1 text-[11px] font-medium text-[#1C1B1A] hover:bg-[#F5F3EE]"
                            >
                              {item.visible ? "Hide" : "Show"}
                            </button>
                            <button
                              onClick={() => toggleListingSold(item.id)}
                              className="rounded border border-[#7A2E3A] px-2.5 py-1 text-[11px] font-medium text-[#7A2E3A] hover:bg-[#F3E8EA]"
                            >
                              {item.status === "Sold"
                                ? "Mark Available"
                                : "Mark Sold"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {activeTab === "BIDS" && (
          <section className="bg-white rounded-xl border border-[#E6E2DA] overflow-x-auto">
            {userBids.length === 0 ? (
              <div className="p-10 text-center text-xs text-[#6B6762]">
                No bids placed yet for <strong>{currentUserEmail}</strong>.
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E6E2DA] text-[10px] font-semibold uppercase tracking-wider text-[#8C877E] bg-[#FBFBF9]">
                    <th className="py-3 px-4">Watch</th>
                    <th className="py-3 px-4">Seller</th>
                    <th className="py-3 px-4">Your Bid</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EDE6] text-xs">
                  {userBids.map((bid) => (
                    <tr key={bid.id} className="hover:bg-[#FAF9F6]">
                      <td className="py-3.5 px-4 font-semibold text-[#1C1B1A]">
                        {bid.watchTitle}
                        <span className="block text-[11px] font-normal text-[#8C877E]">
                          {bid.reference}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-[#6B6762]">
                        {bid.seller}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#7A2E3A]">
                        {bid.amount.toLocaleString()} PHP
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="inline-flex rounded-full bg-[#E8F3EE] text-[#2E7D5B] px-2.5 py-0.5 text-[10px] font-semibold">
                          {bid.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right text-[#8C877E]">
                        {bid.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        )}

        {activeTab === "TRANSACTIONS" && (
          <section className="space-y-6">
            <div className="bg-white rounded-xl border border-[#E6E2DA] overflow-x-auto">
              {userTransactions.length === 0 ? (
                <div className="p-10 text-center text-xs text-[#6B6762]">
                  No transactions yet for <strong>{currentUserEmail}</strong>.
                </div>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E6E2DA] text-[10px] font-semibold uppercase tracking-wider text-[#8C877E] bg-[#FBFBF9]">
                      <th className="py-3 px-4">Timepiece</th>
                      <th className="py-3 px-4">Counterparty</th>
                      <th className="py-3 px-4">Amount</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">
                        Purchase &amp; Feedback
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0EDE6] text-xs">
                    {userTransactions.map((tx) => (
                      <tr key={tx.id} className="hover:bg-[#FAF9F6]">
                        <td className="py-3.5 px-4 font-semibold text-[#1C1B1A]">
                          {tx.watchTitle}
                          <span className="block text-[11px] font-normal text-[#8C877E]">
                            {tx.reference} · {tx.date}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-[#6B6762]">
                          {tx.counterparty} ({tx.role})
                        </td>
                        <td className="py-3.5 px-4 font-bold text-[#1C1B1A]">
                          {tx.amount.toLocaleString()} PHP
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                              tx.status === "Completed"
                                ? "bg-[#E8F3EE] text-[#2E7D5B]"
                                : "bg-[#F3E8EA] text-[#7A2E3A]"
                            }`}
                          >
                            {tx.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            {tx.status !== "Completed" && (
                              <button
                                onClick={() => completeTransaction(tx.id)}
                                className="inline-flex items-center gap-1 rounded-md bg-[#7A2E3A] px-2.5 py-1 text-[11px] font-medium text-white hover:bg-[#63242E]"
                              >
                                <CheckCircle2 className="w-3 h-3" /> Complete
                                Purchase
                              </button>
                            )}

                            {tx.feedbackSubmitted ? (
                              <span className="text-[11px] text-[#2E7D5B] font-medium">
                                Feedback left
                              </span>
                            ) : (
                              <button
                                onClick={() =>
                                  setFeedbackTxId(
                                    feedbackTxId === tx.id ? null : tx.id
                                  )
                                }
                                className="inline-flex items-center gap-1 rounded border border-[#E2DFD9] px-2.5 py-1 text-[11px] font-medium text-[#1C1B1A] hover:bg-[#F5F3EE]"
                              >
                                <MessageSquarePlus className="w-3 h-3" /> Leave
                                Feedback
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            {feedbackTxId && (
              <form
                onSubmit={(e) => handleFeedbackSubmit(e, feedbackTxId)}
                className="bg-white rounded-xl border border-[#E6E2DA] p-5 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-serif-editorial text-lg text-[#1C1B1A]">
                    Post-Purchase Reputation Feedback
                  </h3>
                  <button
                    type="button"
                    onClick={() => setFeedbackTxId(null)}
                    className="text-xs text-[#8C877E] hover:text-[#1C1B1A]"
                  >
                    Cancel
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setRating(1)}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold border ${
                      rating === 1
                        ? "bg-[#E8F3EE] border-[#2E7D5B] text-[#2E7D5B]"
                        : "border-[#E2DFD9] text-[#6B6762]"
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" /> Positive (+1)
                  </button>
                  <button
                    type="button"
                    onClick={() => setRating(0)}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold border ${
                      rating === 0
                        ? "bg-[#F5F3EE] border-[#6B6762] text-[#1C1B1A]"
                        : "border-[#E2DFD9] text-[#6B6762]"
                    }`}
                  >
                    <Minus className="w-3.5 h-3.5" /> Neutral (0)
                  </button>
                  <button
                    type="button"
                    onClick={() => setRating(-1)}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold border ${
                      rating === -1
                        ? "bg-[#F3E8EA] border-[#7A2E3A] text-[#7A2E3A]"
                        : "border-[#E2DFD9] text-[#6B6762]"
                    }`}
                  >
                    <ThumbsDown className="w-3.5 h-3.5" /> Negative (-1)
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#1C1B1A] mb-1">
                    Feedback comment
                  </label>
                  <textarea
                    rows={2}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share details on watch condition, communication, or meetup..."
                    className="w-full rounded-md border border-[#E2DFD9] p-2.5 text-xs focus:border-[#7A2E3A] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="rounded-md bg-[#7A2E3A] px-4 py-2 text-xs font-medium text-white hover:bg-[#63242E]"
                >
                  Submit Reputation Feedback
                </button>
              </form>
            )}

            <div className="bg-white rounded-xl border border-[#E6E2DA] p-5 space-y-3">
              <h3 className="font-serif-editorial text-lg text-[#1C1B1A]">
                Reputation Log ({userReviews.length})
              </h3>
              {userReviews.length === 0 ? (
                <p className="text-xs text-[#6B6762]">
                  No reputation feedback recorded yet.
                </p>
              ) : (
                <div className="divide-y divide-[#F0EDE6]">
                  {userReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="py-3 flex items-start justify-between gap-4 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-[#1C1B1A]">
                          {rev.reviewerName}{" "}
                          <span className="font-normal text-[#8C877E]">
                            · {rev.date}
                          </span>
                        </p>
                        <p className="text-[#6B6762] mt-0.5">{rev.comment}</p>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold shrink-0 ${
                          rev.rating === 1
                            ? "bg-[#E8F3EE] text-[#2E7D5B]"
                            : rev.rating === -1
                            ? "bg-[#F3E8EA] text-[#7A2E3A]"
                            : "bg-[#F5F3EE] text-[#6B6762]"
                        }`}
                      >
                        {rev.rating > 0 ? "+1 Positive" : rev.rating < 0 ? "-1 Negative" : "0 Neutral"}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}