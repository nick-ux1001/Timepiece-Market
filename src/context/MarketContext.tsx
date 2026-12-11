"use client";

import React, { createContext, useContext, useState } from "react";

export type ListingType = "WTS" | "WTB";

export interface CollectorProfile {
  email: string;
  displayName: string;
  location: string;
  status: string;
  since: string;
}

export interface WatchListing {
  id: string;
  type: ListingType;
  brand: string;
  model: string;
  reference: string;
  year: number;
  price: number;
  condition: string;
  inclusions: string;
  location: string;
  seller: string;
  sellerEmail: string;
  listedAgo: string;
  images: string[];
  notes?: string;
  status: "Available" | "Sold";
  visible: boolean;
}

export interface BidItem {
  id: string;
  watchId: string;
  watchTitle: string;
  reference: string;
  seller: string;
  sellerEmail: string;
  bidderEmail: string;
  amount: number;
  status: "Active" | "Accepted" | "Outbid";
  date: string;
}

export interface TransactionItem {
  id: string;
  watchTitle: string;
  reference: string;
  counterparty: string;
  counterpartyEmail: string;
  ownerEmail: string;
  role: "Buyer" | "Seller";
  amount: number;
  status: "Completed" | "In Escrow";
  date: string;
  feedbackSubmitted?: boolean;
}

export interface ReputationReview {
  id: string;
  targetEmail: string;
  reviewerName: string;
  reviewerEmail: string;
  rating: 1 | 0 | -1;
  comment: string;
  date: string;
}

export interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  time: string;
  isMe: boolean;
}

export interface MessageThread {
  id: string;
  partnerName: string;
  partnerEmail: string;
  partnerLocation: string;
  watchTitle: string;
  lastMessageTime: string;
  unread: boolean;
  messages: ChatMessage[];
}

export const DEFAULT_USER_EMAIL = "ryou@example.com";
export const CURRENT_USER = "Ryou Mercado";

export function formatNameFromEmail(email: string): string {
  const normalized = email.trim().toLowerCase();
  if (normalized === DEFAULT_USER_EMAIL) return "Ryou Mercado";

  const localPart = normalized.split("@")[0] || "Collector";
  const cleaned = localPart
    .replace(/[._-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleaned) return "Collector";
  return cleaned
    .split(" ")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

const INITIAL_PROFILES: Record<string, CollectorProfile> = {
  [DEFAULT_USER_EMAIL]: {
    email: DEFAULT_USER_EMAIL,
    displayName: "Ryou Mercado",
    location: "Mindanao · Davao City",
    status: "Active collector · Verified member",
    since: "2024",
  },
  "davao.collector@example.com": {
    email: "davao.collector@example.com",
    displayName: "Davao Collector",
    location: "Mindanao · Davao City",
    status: "Active collector · Verified member",
    since: "2025",
  },
  "chronomanila@example.com": {
    email: "chronomanila@example.com",
    displayName: "ChronoManila",
    location: "Luzon · Metro Manila",
    status: "Verified dealer · Fast shipper",
    since: "2023",
  },
  "cebu.watches@example.com": {
    email: "cebu.watches@example.com",
    displayName: "CebuWatches",
    location: "Visayas · Cebu City",
    status: "Verified collector · Meetup ready",
    since: "2024",
  },
};

const INITIAL_WATCHES: WatchListing[] = [
  {
    id: "w-1",
    type: "WTS",
    brand: "SEIKO",
    model: "Prospex Alpinist",
    reference: "Ref. SPB121",
    year: 2023,
    price: 38500,
    condition: "Like new",
    inclusions: "Box & papers",
    location: "Mindanao · Davao City",
    seller: "Davao Collector",
    sellerEmail: "davao.collector@example.com",
    listedAgo: "2h ago",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80",
    ],
    notes: "Sunburst green dial, leather strap unworn, kept in watch box.",
    status: "Available",
    visible: true,
  },
  {
    id: "w-2",
    type: "WTS",
    brand: "TUDOR",
    model: "Black Bay 58",
    reference: "Ref. M79030N",
    year: 2022,
    price: 168000,
    condition: "Excellent",
    inclusions: "Full set",
    location: "Luzon · Metro Manila",
    seller: "ChronoManila",
    sellerEmail: "chronomanila@example.com",
    listedAgo: "5h ago",
    images: [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=900&q=80",
    ],
    notes: "Warranty card dated 2022. Light desk-dive marks on clasp only.",
    status: "Available",
    visible: true,
  },
  {
    id: "w-3",
    type: "WTS",
    brand: "OMEGA",
    model: "Speedmaster Racing",
    reference: "Ref. 326.30.40.50.01.001",
    year: 2021,
    price: 145000,
    condition: "Very good",
    inclusions: "Watch only",
    location: "Visayas · Cebu City",
    seller: "CebuWatches",
    sellerEmail: "cebu.watches@example.com",
    listedAgo: "1d ago",
    images: [
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=900&q=80",
    ],
    notes: "Co-Axial caliber keeps time within +2s/day. Chrono resets crisply.",
    status: "Available",
    visible: true,
  },
  {
    id: "w-4",
    type: "WTS",
    brand: "GRAND SEIKO",
    model: "Heritage Snowflake",
    reference: "Ref. SBGA211",
    year: 2023,
    price: 245000,
    condition: "Like new",
    inclusions: "Full set",
    location: "Luzon · Makati",
    seller: "ChronoManila",
    sellerEmail: "chronomanila@example.com",
    listedAgo: "2d ago",
    images: [
      "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=900&q=80",
    ],
    status: "Available",
    visible: true,
  },
  {
    id: "w-5",
    type: "WTS",
    brand: "CASIO",
    model: "G-Shock GA-B2100",
    reference: "Ref. GA-B2100-1A",
    year: 2024,
    price: 6800,
    condition: "Like new",
    inclusions: "Box & papers",
    location: "Mindanao · Davao City",
    seller: "Davao Collector",
    sellerEmail: "davao.collector@example.com",
    listedAgo: "3d ago",
    images: [
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=80",
    ],
    status: "Available",
    visible: true,
  },
  {
    id: "wtb-1",
    type: "WTB",
    brand: "ORIENT",
    model: "Bambino Version 2",
    reference: "Ref. FAC00004B0",
    year: 2024,
    price: 11500,
    condition: "Like new",
    inclusions: "Box & papers",
    location: "Mindanao · Davao City",
    seller: "Ryou Mercado",
    sellerEmail: DEFAULT_USER_EMAIL,
    listedAgo: "3h ago",
    images: [
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=900&q=80",
    ],
    notes: "Looking for clean white/cream dial with Roman numerals and blued hands.",
    status: "Available",
    visible: true,
  },
  {
    id: "wtb-2",
    type: "WTB",
    brand: "CARTIER",
    model: "Tank Must Large",
    reference: "Ref. WSTA0041",
    year: 2023,
    price: 155000,
    condition: "Excellent",
    inclusions: "Full set",
    location: "Luzon · Metro Manila",
    seller: "ChronoManila",
    sellerEmail: "chronomanila@example.com",
    listedAgo: "1d ago",
    images: [],
    notes: "Prefer bracelet or extra OEM leather strap. Meetup in Metro Manila.",
    status: "Available",
    visible: true,
  },
];

const INITIAL_BIDS: BidItem[] = [
  {
    id: "b-1",
    watchId: "w-2",
    watchTitle: "Tudor Black Bay 58",
    reference: "Ref. M79030N",
    seller: "ChronoManila",
    sellerEmail: "chronomanila@example.com",
    bidderEmail: DEFAULT_USER_EMAIL,
    amount: 160000,
    status: "Active",
    date: "Today, 10:15 AM",
  },
  {
    id: "b-2",
    watchId: "w-1",
    watchTitle: "Seiko Prospex Alpinist",
    reference: "Ref. SPB121",
    seller: "Davao Collector",
    sellerEmail: "davao.collector@example.com",
    bidderEmail: DEFAULT_USER_EMAIL,
    amount: 36500,
    status: "Active",
    date: "Yesterday",
  },
];

const INITIAL_TRANSACTIONS: TransactionItem[] = [
  {
    id: "tx-1",
    watchTitle: "Seiko Presage Cocktail Time",
    reference: "Ref. SRPB43",
    counterparty: "CebuWatches",
    counterpartyEmail: "cebu.watches@example.com",
    ownerEmail: DEFAULT_USER_EMAIL,
    role: "Buyer",
    amount: 18500,
    status: "Completed",
    date: "Nov 18, 2026",
    feedbackSubmitted: false,
  },
  {
    id: "tx-2",
    watchTitle: "Hamilton Khaki Field Mechanical",
    reference: "Ref. H69439933",
    counterparty: "ChronoManila",
    counterpartyEmail: "chronomanila@example.com",
    ownerEmail: DEFAULT_USER_EMAIL,
    role: "Buyer",
    amount: 27000,
    status: "Completed",
    date: "Oct 29, 2026",
    feedbackSubmitted: true,
  },
];

const INITIAL_REVIEWS: ReputationReview[] = [
  {
    id: "rev-1",
    targetEmail: DEFAULT_USER_EMAIL,
    reviewerName: "ChronoManila",
    reviewerEmail: "chronomanila@example.com",
    rating: 1,
    comment: "Smooth transaction, prompt payment, and clear communication.",
    date: "Oct 30, 2026",
  },
];

const INITIAL_THREADS: MessageThread[] = [
  {
    id: "t-1",
    partnerName: "ChronoManila",
    partnerEmail: "chronomanila@example.com",
    partnerLocation: "Luzon · Metro Manila",
    watchTitle: "Tudor Black Bay 58 · Ref. M79030N",
    lastMessageTime: "10:24 AM",
    unread: true,
    messages: [
      {
        id: "m-1",
        sender: "ChronoManila",
        text: "Hi! The Black Bay 58 is still available with complete box and warranty card.",
        time: "10:20 AM",
        isMe: false,
      },
      {
        id: "m-2",
        sender: "Ryou Mercado",
        text: "Thanks! Would you consider 160,000 PHP for a quick deal?",
        time: "10:24 AM",
        isMe: true,
      },
    ],
  },
  {
    id: "t-2",
    partnerName: "Davao Collector",
    partnerEmail: "davao.collector@example.com",
    partnerLocation: "Mindanao · Davao City",
    watchTitle: "Seiko Prospex Alpinist · Ref. SPB121",
    lastMessageTime: "Yesterday",
    unread: false,
    messages: [
      {
        id: "m-3",
        sender: "Davao Collector",
        text: "Open for meetup around Lanang / Buhangin in Davao if you want to inspect it in person.",
        time: "Yesterday",
        isMe: false,
      },
    ],
  },
];

interface MarketContextType {
  currentUserEmail: string;
  currentUserName: string;
  currentProfile: CollectorProfile;
  profiles: Record<string, CollectorProfile>;
  signInWithEmail: (email: string) => void;
  signOut: () => void;
  updateProfileName: (newName: string) => void;
  watches: WatchListing[];
  savedIds: string[];
  bids: BidItem[];
  transactions: TransactionItem[];
  reviews: ReputationReview[];
  threads: MessageThread[];
  toggleSave: (id: string) => void;
  addListing: (
    listing: Omit<
      WatchListing,
      "id" | "seller" | "sellerEmail" | "listedAgo" | "status" | "visible"
    >
  ) => WatchListing;
  toggleListingSold: (id: string) => void;
  toggleListingVisibility: (id: string) => void;
  deleteListing: (id: string) => void;
  placeBid: (watch: WatchListing, amount: number) => void;
  completeTransaction: (txId: string) => void;
  submitFeedback: (
    txId: string,
    rating: 1 | 0 | -1,
    comment: string
  ) => void;
  startConversation: (item: WatchListing) => string;
  markThreadRead: (threadId: string) => void;
  sendMessage: (threadId: string, text: string) => void;
}

const MarketContext = createContext<MarketContextType | undefined>(undefined);

export function MarketProvider({ children }: { children: React.ReactNode }) {
  const [currentUserEmail, setCurrentUserEmail] =
    useState<string>(DEFAULT_USER_EMAIL);
  const [profiles, setProfiles] =
    useState<Record<string, CollectorProfile>>(INITIAL_PROFILES);
  const [watches, setWatches] = useState<WatchListing[]>(INITIAL_WATCHES);
  const [savedIds, setSavedIds] = useState<string[]>(["w-1", "w-2"]);
  const [bids, setBids] = useState<BidItem[]>(INITIAL_BIDS);
  const [transactions, setTransactions] =
    useState<TransactionItem[]>(INITIAL_TRANSACTIONS);
  const [reviews, setReviews] = useState<ReputationReview[]>(INITIAL_REVIEWS);
  const [threads, setThreads] = useState<MessageThread[]>(INITIAL_THREADS);

  const currentProfile: CollectorProfile = profiles[currentUserEmail] ?? {
    email: currentUserEmail,
    displayName: formatNameFromEmail(currentUserEmail),
    location: "Mindanao · Davao City",
    status: "Active collector · Verified member",
    since: "2026",
  };

  const currentUserName = currentProfile.displayName;

  const signInWithEmail = (rawEmail: string) => {
    const normalized = rawEmail.trim().toLowerCase() || DEFAULT_USER_EMAIL;
    setProfiles((prev) => {
      if (prev[normalized]) return prev;
      return {
        ...prev,
        [normalized]: {
          email: normalized,
          displayName: formatNameFromEmail(normalized),
          location: "Mindanao · Davao City",
          status: "Active collector · Verified member",
          since: "2026",
        },
      };
    });
    setCurrentUserEmail(normalized);
  };

  const signOut = () => {
    setCurrentUserEmail(DEFAULT_USER_EMAIL);
  };

  const updateProfileName = (newName: string) => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    setProfiles((prev) => {
      const existing = prev[currentUserEmail] ?? {
        email: currentUserEmail,
        displayName: formatNameFromEmail(currentUserEmail),
        location: "Mindanao · Davao City",
        status: "Active collector · Verified member",
        since: "2026",
      };
      return {
        ...prev,
        [currentUserEmail]: {
          ...existing,
          displayName: trimmed,
        },
      };
    });
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addListing = (
    listing: Omit<
      WatchListing,
      "id" | "seller" | "sellerEmail" | "listedAgo" | "status" | "visible"
    >
  ): WatchListing => {
    const newItem: WatchListing = {
      ...listing,
      id: `w-${Date.now()}`,
      seller: currentUserName,
      sellerEmail: currentUserEmail,
      listedAgo: "Just now",
      status: "Available",
      visible: true,
    };
    setWatches((prev) => [newItem, ...prev]);
    return newItem;
  };

  const toggleListingSold = (id: string) => {
    setWatches((prev) =>
      prev.map((w) =>
        w.id === id
          ? { ...w, status: w.status === "Sold" ? "Available" : "Sold" }
          : w
      )
    );
  };

  const toggleListingVisibility = (id: string) => {
    setWatches((prev) =>
      prev.map((w) => (w.id === id ? { ...w, visible: !w.visible } : w))
    );
  };

  const deleteListing = (id: string) => {
    setWatches((prev) => prev.filter((w) => w.id !== id));
    setSavedIds((prev) => prev.filter((savedId) => savedId !== id));
  };

  const placeBid = (watch: WatchListing, amount: number) => {
    const newBid: BidItem = {
      id: `b-${Date.now()}`,
      watchId: watch.id,
      watchTitle: `${watch.brand.charAt(0) + watch.brand.slice(1).toLowerCase()} ${watch.model}`,
      reference: watch.reference,
      seller: watch.seller,
      sellerEmail: watch.sellerEmail,
      bidderEmail: currentUserEmail,
      amount,
      status: "Active",
      date: "Just now",
    };
    setBids((prev) => [newBid, ...prev]);

    const newTx: TransactionItem = {
      id: `tx-${Date.now()}`,
      watchTitle: newBid.watchTitle,
      reference: watch.reference,
      counterparty: watch.seller,
      counterpartyEmail: watch.sellerEmail,
      ownerEmail: currentUserEmail,
      role: "Buyer",
      amount,
      status: "In Escrow",
      date: "Dec 12, 2026",
      feedbackSubmitted: false,
    };
    setTransactions((prev) => [newTx, ...prev]);
  };

  const completeTransaction = (txId: string) => {
    setTransactions((prev) =>
      prev.map((tx) =>
        tx.id === txId ? { ...tx, status: "Completed" } : tx
      )
    );
  };

  const submitFeedback = (
    txId: string,
    rating: 1 | 0 | -1,
    comment: string
  ) => {
    const targetTx = transactions.find((t) => t.id === txId);
    setTransactions((prev) =>
      prev.map((tx) =>
        tx.id === txId ? { ...tx, feedbackSubmitted: true } : tx
      )
    );
    const newReview: ReputationReview = {
      id: `rev-${Date.now()}`,
      targetEmail: targetTx?.counterpartyEmail || currentUserEmail,
      reviewerName: currentUserName,
      reviewerEmail: currentUserEmail,
      rating,
      comment:
        comment.trim() ||
        (rating === 1
          ? "Positive transaction experience."
          : rating === -1
          ? "Issue reported with transaction."
          : "Neutral transaction experience."),
      date: "Just now",
    };
    setReviews((prev) => [newReview, ...prev]);
  };

  const startConversation = (item: WatchListing): string => {
    const watchLabel = `${item.brand} ${item.model} · ${item.reference}`;
    const existing = threads.find(
      (t) =>
        t.partnerEmail === item.sellerEmail && t.watchTitle === watchLabel
    );
    if (existing) return existing.id;

    const newThread: MessageThread = {
      id: `t-${Date.now()}`,
      partnerName: item.seller,
      partnerEmail: item.sellerEmail,
      partnerLocation: item.location,
      watchTitle: watchLabel,
      lastMessageTime: "Just now",
      unread: false,
      messages: [
        {
          id: `m-${Date.now()}`,
          sender: currentUserName,
          text:
            item.type === "WTB"
              ? `Hi ${item.seller}, I have a piece matching your WTB request for ${item.brand} ${item.model}.`
              : `Hi ${item.seller}, is the ${item.brand} ${item.model} (${item.reference}) still available?`,
          time: "Just now",
          isMe: true,
        },
      ],
    };
    setThreads((prev) => [newThread, ...prev]);
    return newThread.id;
  };

  const markThreadRead = (threadId: string) => {
    setThreads((prev) =>
      prev.map((t) => (t.id === threadId ? { ...t, unread: false } : t))
    );
  };

  const sendMessage = (threadId: string, text: string) => {
    if (!text.trim()) return;
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              lastMessageTime: "Just now",
              unread: false,
              messages: [
                ...t.messages,
                {
                  id: `m-${Date.now()}`,
                  sender: currentUserName,
                  text: text.trim(),
                  time: "Just now",
                  isMe: true,
                },
              ],
            }
          : t
      )
    );
  };

  return (
    <MarketContext.Provider
      value={{
        currentUserEmail,
        currentUserName,
        currentProfile,
        profiles,
        signInWithEmail,
        signOut,
        updateProfileName,
        watches,
        savedIds,
        bids,
        transactions,
        reviews,
        threads,
        toggleSave,
        addListing,
        toggleListingSold,
        toggleListingVisibility,
        deleteListing,
        placeBid,
        completeTransaction,
        submitFeedback,
        startConversation,
        markThreadRead,
        sendMessage,
      }}
    >
      {children}
    </MarketContext.Provider>
  );
}

export function useMarket() {
  const ctx = useContext(MarketContext);
  if (!ctx) throw new Error("useMarket must be used inside MarketProvider");
  return ctx;
}