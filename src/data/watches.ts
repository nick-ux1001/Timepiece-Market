export interface BidItem {
  id: string;
  watchTitle: string;
  brand: string;
  reference: string;
  seller: string;
  askingPrice: number;
  yourOffer: number;
  status: "Pending" | "Accepted" | "Outbid" | "Declined";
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

export const INITIAL_BIDS: BidItem[] = [
  {
    id: "bid-1",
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
    watchTitle: "Portugieser Tourbillon",
    brand: "IWC SCHAFFHAUSEN",
    reference: "Ref. IW5044",
    seller: "Chrono Collective",
    askingPrice: 39000,
    yourOffer: 37500,
    status: "Accepted",
    placedAgo: "1 day ago",
  },
  {
    id: "bid-3",
    watchTitle: "Black Bay 58",
    brand: "TUDOR",
    reference: "79030N",
    seller: "Cebu Horology",
    askingPrice: 40000,
    yourOffer: 36000,
    status: "Outbid",
    placedAgo: "3 days ago",
  },
];

export const INITIAL_TRANSACTIONS: CompletedTransaction[] = [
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

export const INITIAL_REPUTATION: ReputationReview[] = [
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