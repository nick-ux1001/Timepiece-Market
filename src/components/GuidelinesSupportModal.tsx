"use client";

import { useEffect, useState } from "react";
import { X, ShieldCheck, HelpCircle, CheckCircle2, Send } from "lucide-react";

export type InfoModalTab = "GUIDELINES" | "SUPPORT" | null;

interface GuidelinesSupportModalProps {
  activeTab: InfoModalTab;
  defaultName?: string;
  defaultEmail?: string;
  onClose: () => void;
  onSwitchTab: (tab: Exclude<InfoModalTab, null>) => void;
}

const TRADING_GUIDELINES = [
  {
    title: "1. Accurate Reference, Condition & Set Disclosures",
    detail:
      "Always disclose exact reference numbers, case sizes, service history, polishing, and whether inclusions (box, warranty card, extra links) are original or aftermarket.",
  },
  {
    title: "2. Clear, Unedited Photos",
    detail:
      "Upload well-lit photos of the dial, case flanks, lug holes, clasp/buckle, and papers. Avoid heavy filters that hide scratches, patina, or dial flaws.",
  },
  {
    title: "3. Safe Local Meetups & Insured Shipping",
    detail:
      "For local meetups in public malls or established watch shops in Davao City, Manila, or Cebu, meet in well-lit public areas and verify payment clearing before handing over the timepiece. For shipping, use insured couriers and record packing/unboxing videos.",
  },
  {
    title: "4. Honor WTS Listings & WTB Budgets",
    detail:
      "Mark listings as Sold promptly once a deal closes, and only post WTB requests with realistic budgets and clear condition expectations.",
  },
  {
    title: "5. Post-Purchase Reputation Feedback",
    detail:
      "After completing a purchase in your Profile → Transactions tab, leave fair, honest reputation feedback so collectors can build trust over time.",
  },
];

const SUPPORT_FAQS = [
  {
    q: "How do I place a bid or make an offer on a WTS watch?",
    a: "Click any WTS watch card to open its detail modal, enter your offer in PHP under 'Make an offer / Place a bid', and click 'Place Bid'. Your offer will appear in Profile → Bids.",
  },
  {
    q: "How do I post a WTB request with reference photos?",
    a: "Click 'Post a WTB request' in the sidebar or WTB header, select 'Want to Buy (WTB)', attach reference photos or notes, and publish.",
  },
  {
    q: "How does per-email profile and reputation scoring work?",
    a: "Signing in with an email creates or loads that email's profile and lets you customize your display name under Profile. Once a purchase is finished under Profile → Transactions, click 'Leave Feedback' to update reputation.",
  },
];

export default function GuidelinesSupportModal({
  activeTab,
  defaultName = "Ryou Mercado",
  defaultEmail = "",
  onClose,
  onSwitchTab,
}: GuidelinesSupportModalProps) {
  const [ticketName, setTicketName] = useState(defaultName);
  const [ticketEmail, setTicketEmail] = useState(defaultEmail);
  const [ticketMessage, setTicketMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setTicketName(defaultName);
    setTicketEmail(defaultEmail);
  }, [defaultName, defaultEmail]);

  if (!activeTab) return null;

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketMessage.trim()) return;
    setSubmitted(true);
    setTicketMessage("");
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-xl border border-[#E6E2DA] w-full max-w-2xl overflow-hidden my-8">
        <div className="px-6 py-4 border-b border-[#E6E2DA] bg-[#FBFBF9] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onSwitchTab("GUIDELINES");
              }}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === "GUIDELINES"
                  ? "bg-[#7A2E3A] text-white"
                  : "text-[#6B6762] hover:bg-[#F3F1EC]"
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Trading Guidelines
            </button>

            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onSwitchTab("SUPPORT");
              }}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === "SUPPORT"
                  ? "bg-[#7A2E3A] text-white"
                  : "text-[#6B6762] hover:bg-[#F3F1EC]"
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Help &amp; Support
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-[#8C877E] hover:text-[#1C1B1A]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 max-h-[75vh] overflow-y-auto">
          {activeTab === "GUIDELINES" ? (
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7A2E3A]">
                COMMUNITY STANDARDS
              </p>
              <h2 className="font-serif-editorial text-2xl text-[#1C1B1A] mt-1">
                Timepiece Market Trading Guidelines
              </h2>
              <p className="text-xs text-[#6B6762] mt-1 mb-5">
                Follow these practices to keep every WTS listing, WTB request,
                and collector meetup transparent and safe.
              </p>

              <div className="space-y-3">
                {TRADING_GUIDELINES.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] p-4"
                  >
                    <h3 className="text-xs font-semibold text-[#1C1B1A]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#6B6762] mt-1 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7A2E3A]">
                  COLLECTOR ASSISTANCE
                </p>
                <h2 className="font-serif-editorial text-2xl text-[#1C1B1A] mt-1">
                  Help &amp; Support
                </h2>
                <p className="text-xs text-[#6B6762] mt-1">
                  Quick answers for common questions or send a note to support.
                </p>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#8C877E]">
                  Frequently Asked Questions
                </h3>
                {SUPPORT_FAQS.map((faq) => (
                  <div
                    key={faq.q}
                    className="rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] p-3.5"
                  >
                    <p className="text-xs font-semibold text-[#1C1B1A]">
                      {faq.q}
                    </p>
                    <p className="text-xs text-[#6B6762] mt-1 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E6E2DA]">
                <h3 className="text-sm font-semibold text-[#1C1B1A] mb-3">
                  Contact Support
                </h3>

                {submitted ? (
                  <div className="rounded-lg border border-[#C8E0D4] bg-[#E8F3EE] p-4 flex items-start gap-2.5 text-xs text-[#2E7D5B]">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Support request received</p>
                      <p className="mt-0.5">
                        Thanks, {ticketName}. Our team will follow up shortly.
                      </p>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSupportSubmit}
                    className="space-y-3 text-xs"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-medium mb-1">
                          Your Name
                        </label>
                        <input
                          value={ticketName}
                          onChange={(e) => setTicketName(e.target.value)}
                          className="w-full rounded-md border border-[#E2DFD9] px-3 py-2 focus:border-[#7A2E3A] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-medium mb-1">
                          Email (Optional)
                        </label>
                        <input
                          type="email"
                          value={ticketEmail}
                          onChange={(e) => setTicketEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-md border border-[#E2DFD9] px-3 py-2 focus:border-[#7A2E3A] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-medium mb-1">
                        How can we help? *
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={ticketMessage}
                        onChange={(e) => setTicketMessage(e.target.value)}
                        placeholder="Describe a listing issue, dispute, or account question..."
                        className="w-full rounded-md border border-[#E2DFD9] p-3 focus:border-[#7A2E3A] focus:outline-none"
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 rounded-md bg-[#7A2E3A] px-4 py-2 text-xs font-medium text-white hover:bg-[#63242E]"
                      >
                        <Send className="w-3.5 h-3.5" /> Submit Request
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}