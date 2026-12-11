"use client";

import { useState } from "react";
import { Send, CheckCircle2, MapPin } from "lucide-react";
import { MessageThread } from "@/context/MarketContext";

interface MessagesViewProps {
  threads: MessageThread[];
  activeThreadId: string;
  onSelectThread: (id: string) => void;
  onSendMessage: (threadId: string, text: string) => void;
}

export default function MessagesView({
  threads,
  activeThreadId,
  onSelectThread,
  onSendMessage,
}: MessagesViewProps) {
  const [draft, setDraft] = useState("");
  const activeThread =
    threads.find((t) => t.id === activeThreadId) || threads[0];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || !activeThread) return;
    onSendMessage(activeThread.id, draft.trim());
    setDraft("");
  };

  return (
    <div className="bg-white rounded-xl border border-[#E6E2DA] overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[540px]">
      <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-[#E6E2DA] bg-[#FBFBF9]">
        <div className="p-4 border-b border-[#E6E2DA]">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#8C877E]">
            Conversations ({threads.length})
          </h2>
        </div>

        <div className="divide-y divide-[#F0EDE6]">
          {threads.map((thread) => {
            const lastMsg = thread.messages[thread.messages.length - 1];
            const isSelected = thread.id === activeThread?.id;

            return (
              <button
                key={thread.id}
                type="button"
                onClick={() => onSelectThread(thread.id)}
                className={`w-full text-left p-4 transition-colors ${
                  isSelected ? "bg-[#F3E8EA]/60" : "hover:bg-[#F5F3EE]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1 text-xs font-semibold text-[#1C1B1A]">
                    {thread.participant}
                    {thread.verified && (
                      <CheckCircle2 className="w-3 h-3 text-[#2E7D5B]" />
                    )}
                  </span>
                  <span className="text-[10px] text-[#8C877E]">
                    {thread.lastActive}
                  </span>
                </div>

                <p className="text-[11px] font-medium text-[#7A2E3A] truncate mt-0.5">
                  {thread.watchTitle}
                </p>

                <div className="flex items-center justify-between gap-2 mt-1">
                  <p className="text-[11px] text-[#6B6762] truncate">
                    {lastMsg?.text}
                  </p>
                  {thread.unread && (
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#7A2E3A]" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {activeThread ? (
        <div className="md:col-span-8 flex flex-col justify-between">
          <div className="p-4 border-b border-[#E6E2DA] flex flex-wrap items-center justify-between gap-2 bg-white">
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-sm font-semibold text-[#1C1B1A]">
                  {activeThread.participant}
                </h3>
                {activeThread.verified && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2E7D5B]" />
                )}
              </div>
              <p className="flex items-center gap-1 text-[11px] text-[#8C877E]">
                <MapPin className="w-3 h-3" />
                {activeThread.location}
              </p>
            </div>

            <div className="text-right">
              <span className="inline-block rounded bg-[#F5F3EE] px-2.5 py-1 text-[11px] font-medium text-[#1C1B1A]">
                {activeThread.watchTitle} ·{" "}
                <strong className="text-[#7A2E3A]">
                  {activeThread.watchPrice.toLocaleString()} PHP
                </strong>
              </span>
            </div>
          </div>

          <div className="flex-1 p-5 space-y-4 overflow-y-auto bg-[#FAF9F6] max-h-[380px]">
            {activeThread.messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === "me" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-xl px-4 py-2.5 text-xs leading-relaxed ${
                    msg.sender === "me"
                      ? "bg-[#7A2E3A] text-white"
                      : "bg-white border border-[#E6E2DA] text-[#1C1B1A]"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-[#8C877E] mt-1 px-1">
                  {msg.timestamp}
                </span>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSend}
            className="p-3.5 border-t border-[#E6E2DA] bg-white flex items-center gap-2"
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={`Message ${activeThread.participant}...`}
              className="flex-1 rounded-md border border-[#E2DFD9] bg-[#F8F7F4] px-3.5 py-2 text-xs text-[#1C1B1A] placeholder:text-[#8C877E] focus:bg-white focus:border-[#7A2E3A] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#7A2E3A] px-4 py-2 text-xs font-medium text-white hover:bg-[#63242E] transition-colors"
            >
              Send <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      ) : (
        <div className="md:col-span-8 flex items-center justify-center text-xs text-[#8C877E]">
          Select a conversation to view messages.
        </div>
      )}
    </div>
  );
}