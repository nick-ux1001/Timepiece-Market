"use client";

import React, { createContext, useContext, useState } from "react";

export interface WatchListing {
  id: string;
  type: "WTS" | "WTB";
  brand: string;
  model: string;
  reference: string;
  year: string;
  condition: "Like new" | "Excellent" | "Very good" | "Good";
  inclusions: "Full set" | "Box & papers" | "Watch only" | "Box only";
  price: number;
  seller: string;
  verified?: boolean;
  location: string;
  images: string[];
  notes?: string;
  listedAgo: string;
  status: "Active" | "Sold";
  visible: boolean;
}

export interface ChatMessage {
  id: string;
  sender: "me" | "them";
  text: string;
  timestamp: string;
}

export interface MessageThread {
  id: string;
  participant: string;
  verified?: boolean;
  location: string;
  watchTitle: string;
  watchPrice: number;
  listingType: "WTS" | "WTB";
  unread: boolean;
  lastActive: string;
  messages: ChatMessage[];
}

export interface BidItem {
  id: string;
  watchId: string;
  watchTitle: string;
  brand: string;
  reference: string;
  seller: string;
  askingPrice: number;
  yourOffer: number;
  status: "Pending" | "Accepted" | "Outbid";
  placedAgo: string;
}

export interface CompletedTransaction {
  id: string;
  type: "Bought" | "Sold";
  watchTitle: string;
  brand: string;
  reference: string;
  counterparty: string;
  finalPrice: number;
  completedDate: string;
  feedbackGiven: boolean;
  rating?: "+1 Positive" | "Neutral" | "-1 Negative";
  comment?: string;
}

export interface ReputationReview {
  id: string;
  fromUser: string;
  role: "Buyer" | "Seller";
  watchTitle: string;
  rating: "+1 Positive" | "Neutral" | "-1 Negative";
  comment: string;
  date: string;
}

export const CURRENT_USER = "Ryou Mercado";

const INITIAL_WATCHES: WatchListing[] = [
  {
    id: "1",
    type: "WTS",
    brand: "ROLEX",
    model: "Air-King Precision",
    reference: "Ref. 14010 · 34 mm",
    year: "1989",
    condition: "Very good",
    inclusions: "Watch only",
    price: 80000,
    seller: "Kian Lolo",
    location: "Davao City, Mindanao",
    images: [
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80",
    ],
    listedAgo: "5 mins ago",
    status: "Active",
    visible: true,
  },
  {
    id: "2",
    type: "WTS",
    brand: "IWC SCHAFFHAUSEN",
    model: "Portugieser Tourbillon",
    reference: "Ref. IW5044 · 44 mm",
    year: "2011",
    condition: "Excellent",
    inclusions: "Box & papers",
    price: 39000,
    seller: "Chrono Collective",
    verified: true,
    location: "Tagum City, Mindanao",
    images: [
      "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&w=800&q=80",
    ],
    listedAgo: "10 mins ago",
    status: "Active",
    visible: true,
  },
  {
    id: "3",
    type: "WTS",
    brand: "HUNTERS RACE",
    model: "Classic Black",
    reference: "40 mm · Quartz",
    year: "2023",
    condition: "Like new",
    inclusions: "Box & papers",
    price: 180000,
    seller: "Timepiece IDK",
    verified: true,
    location: "Manila, Luzon",
    images: [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
    ],
    listedAgo: "12 mins ago",
    status: "Active",
    visible: true,
  },
  {
    id: "4",
    type: "WTS",
    brand: "TUDOR",
    model: "Black Bay 58",
    reference: "79030N",
    year: "2022",
    condition: "Excellent",
    inclusions: "Full set",
    price: 40000,
    seller: "Cebu Horology",
    verified: true,
    location: "Cebu City, Visayas",
    images: [
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80",
    ],
    listedAgo: "12 min ago",
    status: "Active",
    visible: true,
  },
  {
    id: "5",
    type: "WTS",
    brand: "OMEGA",
    model: "Speedmaster",
    reference: "310.30",
    year: "2021",
    condition: "Very good",
    inclusions: "Full set",
    price: 50850,
    seller: CURRENT_USER,
    verified: true,
    location: "Davao City, Mindanao",
    images: [
      "https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=800&q=80",
    ],
    listedAgo: "28 min ago",
    status: "Active",
    visible: true,
  },
  {
    id: "6",
    type: "WTS",
    brand: "SEIKO",
    model: "Presage",
    reference: "SRPB41",
    year: "2020",
    condition: "Like new",
    inclusions: "Box only",
    price: 32000,
    seller: CURRENT_USER,
    verified: true,
    location: "Davao City, Mindanao",
    images: [
      "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=800&q=80",
    ],
    listedAgo: "42 min ago",
    status: "Active",
    visible: true,
  },
  {
    id: "wtb-1",
    type: "WTB",
    brand: "CARTIER",
    model: "Tank Must Large",
    reference: "Ref. WSTA0041",
    year: "2021–2025",
    condition: "Excellent",
    inclusions: "Full set",
    price: 165000,
    seller: "Marco Reyes",
    verified: true,
    location: "Davao City, Mindanao",
    images: [
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80",
    ],
    notes:
      "Looking for a clean steel Tank Must Large on black alligator strap. Prefer local meetup in Davao or insured LBC.",
    listedAgo: "18 mins ago",
    status: "Active",
    visible: true,
  },
  {
    id: "wtb-2",
    type: "WTB",
    brand: "GRAND SEIKO",
    model: "Snowflake Spring Drive",
    reference: "Ref. SBGA211",
    year: "2019+",
    condition: "Very good",
    inclusions: "Box & papers",
    price: 210000,
    seller: "Elena Santos",
    verified: true,
    location: "Makati, Luzon",
    images: [],
    notes:
      "Must have original warranty card and spare titanium links. Minor hairline swirls on bracelet are fine.",
    listedAgo: "1 hour ago",
    status: "Active",
    visible: true,
  },
  {
    id: "wtb-3",
    type: "WTB",
    brand: "ROLEX",
    model: "Datejust 36 Blue Dial",
    reference: "Ref. 16234 / 116234",
    year: "2000–2015",
    condition: "Very good",
    inclusions: "Watch only",
    price: 320000,
    seller: CURRENT_USER,
    verified: true,
    location: "Davao City, Mindanao",
    images: [],
    notes:
      "Searching for fluted bezel on Jubilee bracelet with minimal stretch. Open to watch-only pieces.",
    listedAgo: "3 hours ago",
    status: "Active",
    visible: true,
  },
];

const INITIAL_THREADS: MessageThread[] = [
  {
    id: "msg-1",
    participant: "Kian Lolo",
    location: "Davao City, Mindanao",
    watchTitle: "Rolex Air-King Precision · Ref. 14010",
    watchPrice: 80000,
    listingType: "WTS",
    unread: true,
    lastActive: "4m ago",
    messages: [
      {
        id: "m1",
        sender: "me",
        text: "Hi Kian! Is the 1989 Air-King still available? Has the movement been serviced recently?",
        timestamp: "10:14 AM",
      },
      {
        id: "m2",
        sender: "them",
        text: "Hey Ryou! Yes, still available. It was regulated last year and keeps +4s/day. Can meet at Abreeza if you want to inspect it in person.",
        timestamp: "10:18 AM",
      },
    ],
  },
  {
    id: "msg-2",
    participant: "Marco Reyes",
    verified: true,
    location: "Davao City, Mindanao",
    watchTitle: "WTB: Cartier Tank Must Large",
    watchPrice: 165000,
    listingType: "WTB",
    unread: true,
    lastActive: "1h ago",
    messages: [
      {
        id: "m3",
        sender: "them",
        text: "Hi! Saw your profile—do you happen to have leads on a Tank Must Large full set around 165k?",
        timestamp: "9:02 AM",
      },
    ],
  },
  {
    id: "msg-3",
    participant: "Chrono Collective",
    verified: true,
    location: "Tagum City, Mindanao",
    watchTitle: "IWC Portugieser Tourbillon · Ref. IW5044",
    watchPrice: 39000,
    listingType: "WTS",
    unread: true,
    lastActive: "Yesterday",
    messages: [
      {
        id: "m4",
        sender: "me",
        text: "Good afternoon, does the Portugieser come with the original deployment clasp?",
        timestamp: "Yesterday",
      },
      {
        id: "m5",
        sender: "them",
        text: "Yes sir, complete with original IWC folding clasp, inner/outer box, and stamped booklet.",
        timestamp: "Yesterday",
      },
    ],
  },
];

const INITIAL_BIDS: BidItem[] = [
  {
    id: "bid-1",
    watchId: "1",
    watchTitle: "Air-King Precision",
    brand: "ROLEX",
    reference: "Ref. 14010",
    seller: "Kian Lolo",
    askingPrice: 80000,
    yourOffer: 75000,
    status: "Pending",
    placedAgo: "2 hours ago",
  },
  {
    id: "bid-2",
    watchId: "2",
    watchTitle: "Portugieser Tourbillon",
    brand: "IWC SCHAFFHAUSEN",
    reference: "Ref. IW5044",
    seller: "Chrono Collective",
    askingPrice: 39000,
    yourOffer: 37500,
    status: "Accepted",
    placedAgo: "1 day ago",
  },
];

const INITIAL_TRANSACTIONS: CompletedTransaction[] = [
  {
    id: "tx-1",
    type: "Bought",
    watchTitle: "Seiko Alpinist",
    brand: "SEIKO",
    reference: "SPB121",
    counterparty: "Davao Watch Club",
    finalPrice: 28500,
    completedDate: "Dec 08, 2026",
    feedbackGiven: false,
  },
  {
    id: "tx-2",
    type: "Sold",
    watchTitle: "Tissot PRX Powermatic 80",
    brand: "TISSOT",
    reference: "T137.407",
    counterparty: "Marco Reyes",
    finalPrice: 31000,
    completedDate: "Nov 24, 2026",
    feedbackGiven: true,
    rating: "+1 Positive",
    comment: "Smooth meetup in Davao City, watch matched description.",
  },
  {
    id: "tx-3",
    type: "Bought",
    watchTitle: "Hamilton Khaki Field Mechanical",
    brand: "HAMILTON",
    reference: "H69439931",
    counterparty: "Chrono Collective",
    finalPrice: 24000,
    completedDate: "Nov 10, 2026",
    feedbackGiven: true,
    rating: "+1 Positive",
    comment: "Fast shipping and well-packaged full set.",
  },
];

const INITIAL_REPUTATION: ReputationReview[] = [
  {
    id: "rep-1",
    fromUser: "Marco Reyes",
    role: "Buyer",
    watchTitle: "Tissot PRX Powermatic 80",
    rating: "+1 Positive",
    comment: "Very transparent seller, arrived on time with complete papers.",
    date: "Nov 24, 2026",
  },
  {
    id: "rep-2",
    fromUser: "Chrono Collective",
    role: "Seller",
    watchTitle: "Hamilton Khaki Field Mechanical",
    rating: "+1 Positive",
    comment: "Prompt payment and easy communication.",
    date: "Nov 10, 2026",
  },
];

interface MarketContextType {
  watches: WatchListing[];
  savedIds: string[];
  threads: MessageThread[];
  bids: BidItem[];
  transactions: CompletedTransaction[];
  reviews: ReputationReview[];
  toggleSave: (id: string) => void;
  addListing: (listing: Omit<WatchListing, "id" | "seller" | "verified" | "listedAgo" | "status" | "visible">) => WatchListing;
  toggleListingSold: (id: string) => void;
  toggleListingVisibility: (id: string) => void;
  deleteListing: (id: string) => void;
  placeBid: (watch: WatchListing, offerAmount: number) => void;
  cancelBid: (id: string) => void;
  startConversation: (item: WatchListing) => string;
  markThreadRead: (id: string) => void;
  sendMessage: (threadId: string, text: string) => void;
  submitTransactionFeedback: (
    txId: string,
    rating: "+1 Positive" | "Neutral" | "-1 Negative",
    comment: string
  ) => void;
}

const MarketContext = createContext<MarketContextType | null>(null);

export function MarketProvider({ children }: { children: React.ReactNode }) {
  const [watches, setWatches] = useState<WatchListing[]>(INITIAL_WATCHES);
  const [savedIds, setSavedIds] = useState<string[]>(["2", "wtb-1"]);
  const [threads, setThreads] = useState<MessageThread[]>(INITIAL_THREADS);
  const [bids, setBids] = useState<BidItem[]>(INITIAL_BIDS);
  const [transactions, setTransactions] = useState<CompletedTransaction[]>(INITIAL_TRANSACTIONS);
  const [reviews, setReviews] = useState<ReputationReview[]>(INITIAL_REPUTATION);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addListing = (
    data: Omit<WatchListing, "id" | "seller" | "verified" | "listedAgo" | "status" | "visible">
  ) => {
    const newListing: WatchListing = {
      ...data,
      id: `listing-${Date.now()}`,
      seller: CURRENT_USER,
      verified: true,
      listedAgo: "Just now",
      status: "Active",
      visible: true,
    };
    setWatches((prev) => [newListing, ...prev]);
    return newListing;
  };

  const toggleListingSold = (id: string) => {
    setWatches((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, status: w.status === "Active" ? "Sold" : "Active" } : w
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
  };

  const placeBid = (watch: WatchListing, offerAmount: number) => {
    const newBid: BidItem = {
      id: `bid-${Date.now()}`,
      watchId: watch.id,
      watchTitle: watch.model,
      brand: watch.brand,
      reference: watch.reference,
      seller: watch.seller,
      askingPrice: watch.price,
      yourOffer: offerAmount,
      status: "Pending",
      placedAgo: "Just now",
    };
    setBids((prev) => [newBid, ...prev]);
  };

  const cancelBid = (id: string) => {
    setBids((prev) => prev.filter((b) => b.id !== id));
  };

  const startConversation = (item: WatchListing): string => {
    const existing = threads.find(
      (t) =>
        t.participant === item.seller &&
        t.watchTitle.toLowerCase().includes(item.model.toLowerCase())
    );
    if (existing) return existing.id;

    const newId = `thread-${Date.now()}`;
    const newThread: MessageThread = {
      id: newId,
      participant: item.seller,
      verified: item.verified,
      location: item.location,
      watchTitle: `${item.type === "WTB" ? "WTB: " : ""}${item.brand} ${item.model}`,
      watchPrice: item.price,
      listingType: item.type,
      unread: false,
      lastActive: "Just now",
      messages: [
        {
          id: `m-${Date.now()}`,
          sender: "me",
          text:
            item.type === "WTB"
              ? `Hi ${item.seller}! I saw your WTB post for the ${item.model} and have a piece you might be interested in.`
              : `Hi ${item.seller}! Is your ${item.model} (${item.reference}) still available?`,
          timestamp: "Just now",
        },
      ],
    };
    setThreads((prev) => [newThread, ...prev]);
    return newId;
  };

  const markThreadRead = (id: string) => {
    setThreads((prev) =>
      prev.map((t) => (t.id === id ? { ...t, unread: false } : t))
    );
  };

  const sendMessage = (threadId: string, text: string) => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              lastActive: "Just now",
              unread: false,
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: "me",
                  text,
                  timestamp: "Just now",
                },
              ],
            }
          : t
      )
    );
  };

  const submitTransactionFeedback = (
    txId: string,
    rating: "+1 Positive" | "Neutral" | "-1 Negative",
    comment: string
  ) => {
    const targetTx = transactions.find((t) => t.id === txId);
    if (!targetTx) return;

    setTransactions((prev) =>
      prev.map((tx) =>
        tx.id === txId
          ? {
              ...tx,
              feedbackGiven: true,
              rating,
              comment: comment.trim() || "Verified purchase completed smoothly.",
            }
          : tx
      )
    );

    setReviews((prev) => [
      {
        id: `rep-${Date.now()}`,
        fromUser: targetTx.counterparty,
        role: "Seller",
        watchTitle: `${targetTx.brand} ${targetTx.watchTitle}`,
        rating,
        comment: comment.trim() || "Verified purchase completed smoothly.",
        date: "Just now",
      },
      ...prev,
    ]);
  };

  return (
    <MarketContext.Provider
      value={{
        watches,
        savedIds,
        threads,
        bids,
        transactions,
        reviews,
        toggleSave,
        addListing,
        toggleListingSold,
        toggleListingVisibility,
        deleteListing,
        placeBid,
        cancelBid,
        startConversation,
        markThreadRead,
        sendMessage,
        submitTransactionFeedback,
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