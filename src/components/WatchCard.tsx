"use client";

import { Heart, ArrowRight, CheckCircle2, Camera } from "lucide-react";
import { WatchListing } from "@/context/MarketContext";

interface WatchCardProps {
  watch: WatchListing;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onSelectWatch: (watch: WatchListing) => void;
}

export default function WatchCard({
  watch,
  isSaved,
  onToggleSave,
  onSelectWatch,
}: WatchCardProps) {
  const coverImage =
    watch.images[0] ||
    "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80";

  return (
    <article
      onClick={() => onSelectWatch(watch)}
      className="group cursor-pointer bg-white rounded-xl border border-[#E6E2DA] overflow-hidden flex flex-col justify-between hover:border-[#C8C2B8] transition-colors"
    >
      <div>
        <div className="relative aspect-[16/10] bg-[#1C1B1A] overflow-hidden">
          <img
            src={coverImage}
            alt={`${watch.brand} ${watch.model}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <span className="absolute top-3 left-3 rounded bg-white/95 px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#1C1B1A]">
            {watch.type}
          </span>

          {watch.images.length > 1 && (
            <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1 rounded bg-black/70 px-2 py-0.5 text-[10px] font-medium text-white">
              <Camera className="w-3 h-3" /> {watch.images.length}
            </span>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(watch.id);
            }}
            aria-label="Save watch"
            className="absolute top-3 right-3 h-7 w-7 rounded-full bg-white flex items-center justify-center text-[#1C1B1A] hover:scale-105 transition-transform"
          >
            <Heart
              className={`w-3.5 h-3.5 ${
                isSaved ? "fill-[#7A2E3A] text-[#7A2E3A]" : "text-[#4A4743]"
              }`}
            />
          </button>
        </div>

        <div className="p-4">
          <p className="text-[10px] font-bold tracking-[0.08em] uppercase text-[#7A2E3A]">
            {watch.brand}
          </p>
          <h3 className="text-base font-semibold text-[#1C1B1A] mt-0.5">
            {watch.model}
          </h3>
          <p className="text-xs text-[#8C877E] mt-0.5">
            {watch.reference} · {watch.year}
          </p>

          <div className="flex flex-wrap gap-1.5 mt-3">
            <span className="rounded bg-[#F5F3EE] px-2 py-0.5 text-[10px] font-medium text-[#4A4743]">
              {watch.condition}
            </span>
            <span className="rounded bg-[#F5F3EE] px-2 py-0.5 text-[10px] font-medium text-[#4A4743]">
              {watch.inclusions}
            </span>
          </div>

          <div className="mt-4 flex items-baseline gap-1">
            <span className="text-lg font-bold text-[#1C1B1A]">
              ${watch.price.toLocaleString()}
            </span>
            <span className="text-[10px] font-medium text-[#8C877E]">PHP</span>
          </div>
        </div>
      </div>

      <div className="px-4 py-3 border-t border-[#F0EDE6] flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1 text-xs font-medium text-[#1C1B1A]">
            <span>{watch.seller}</span>
            {watch.verified && (
              <CheckCircle2 className="w-3 h-3 text-[#2E7D5B]" />
            )}
          </div>
          <p className="text-[10px] text-[#8C877E]">{watch.location}</p>
        </div>
        <span className="text-[#7A2E3A] group-hover:translate-x-0.5 transition-transform">
          <ArrowRight className="w-4 h-4" />
        </span>
      </div>
    </article>
  );
}