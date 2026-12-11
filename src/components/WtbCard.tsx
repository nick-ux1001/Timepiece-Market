"use client";

import { Heart, CheckCircle2, ArrowRight, Clock } from "lucide-react";
import { WatchListing } from "@/context/MarketContext";

interface WtbCardProps {
  request: WatchListing;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onOfferWatch: (request: WatchListing) => void;
}

export default function WtbCard({
  request,
  isSaved,
  onToggleSave,
  onOfferWatch,
}: WtbCardProps) {
  return (
    <article className="bg-white rounded-xl border border-[#E6E2DA] overflow-hidden flex flex-col justify-between hover:border-[#C8C2B8] transition-colors">
      <div>
        {request.images.length > 0 && (
          <div className="relative h-36 bg-[#1C1B1A] overflow-hidden border-b border-[#E6E2DA]">
            <img
              src={request.images[0]}
              alt={`Reference for ${request.model}`}
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-2 left-3 rounded bg-black/75 px-2 py-0.5 text-[10px] font-medium text-white">
              Reference Photo
            </span>
          </div>
        )}

        <div className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="rounded bg-[#F3E8EA] px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#7A2E3A]">
                WTB
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] text-[#8C877E]">
                <Clock className="w-3 h-3" />
                {request.listedAgo}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onToggleSave(request.id)}
              aria-label="Save WTB request"
              className="h-7 w-7 rounded-full border border-[#E6E2DA] flex items-center justify-center hover:bg-[#F5F3EE] transition-colors"
            >
              <Heart
                className={`w-3.5 h-3.5 ${
                  isSaved ? "fill-[#7A2E3A] text-[#7A2E3A]" : "text-[#4A4743]"
                }`}
              />
            </button>
          </div>

          <p className="text-[10px] font-bold tracking-[0.08em] uppercase text-[#7A2E3A]">
            {request.brand}
          </p>
          <h3 className="text-base font-semibold text-[#1C1B1A] mt-0.5">
            {request.model}
          </h3>
          <p className="text-xs text-[#8C877E] mt-0.5">
            {request.reference} · Target year: {request.year}
          </p>

          <div className="flex flex-wrap gap-1.5 mt-3">
            <span className="rounded bg-[#F5F3EE] px-2 py-0.5 text-[10px] font-medium text-[#4A4743]">
              Min. {request.condition}
            </span>
            <span className="rounded bg-[#F5F3EE] px-2 py-0.5 text-[10px] font-medium text-[#4A4743]">
              {request.inclusions}
            </span>
          </div>

          {request.notes && (
            <p className="mt-3 text-xs text-[#6B6762] leading-relaxed bg-[#FAF9F6] border border-[#F0EDE6] rounded-lg p-3">
              &ldquo;{request.notes}&rdquo;
            </p>
          )}

          <div className="mt-4">
            <span className="block text-[10px] uppercase tracking-wider text-[#8C877E]">
              Target Budget up to
            </span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-lg font-bold text-[#1C1B1A]">
                ${request.price.toLocaleString()}
              </span>
              <span className="text-[10px] font-medium text-[#8C877E]">PHP</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 py-3 border-t border-[#F0EDE6] flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1 text-xs font-medium text-[#1C1B1A]">
            <span>{request.seller}</span>
            {request.verified && (
              <CheckCircle2 className="w-3 h-3 text-[#2E7D5B]" />
            )}
          </div>
          <p className="text-[10px] text-[#8C877E]">{request.location}</p>
        </div>

        <button
          type="button"
          onClick={() => onOfferWatch(request)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#7A2E3A] hover:underline"
        >
          Offer watch <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </article>
  );
}