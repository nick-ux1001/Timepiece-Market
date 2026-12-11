"use client";

import { useEffect, useRef, useState } from "react";
import { X, ImagePlus, Trash2, Link as LinkIcon } from "lucide-react";
import { WatchListing } from "@/context/MarketContext";

interface SellModalProps {
  isOpen: boolean;
  defaultType: "WTS" | "WTB";
  onClose: () => void;
  onAddListing: (
    listing: Omit<
      WatchListing,
      "id" | "seller" | "verified" | "listedAgo" | "status" | "visible"
    >
  ) => void;
}

export default function SellModal({
  isOpen,
  defaultType,
  onClose,
  onAddListing,
}: SellModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [type, setType] = useState<"WTS" | "WTB">(defaultType);
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [reference, setReference] = useState("");
  const [year, setYear] = useState("2024");
  const [condition, setCondition] = useState<WatchListing["condition"]>("Excellent");
  const [inclusions, setInclusions] = useState<WatchListing["inclusions"]>("Full set");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("Davao City, Mindanao");
  const [notes, setNotes] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [imageUrlInput, setImageUrlInput] = useState("");

  useEffect(() => {
    setType(defaultType);
  }, [defaultType]);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setImages((prev) => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });

    e.target.value = "";
  };

  const handleAddImageUrl = () => {
    if (!imageUrlInput.trim()) return;
    setImages((prev) => [...prev, imageUrlInput.trim()]);
    setImageUrlInput("");
  };

  const handleRemoveImage = (index: number) => {
    setImages((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brand || !model || !price) return;

    const finalImages =
      images.length > 0
        ? images
        : type === "WTS"
        ? [
            "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80",
          ]
        : [];

    onAddListing({
      type,
      brand: brand.toUpperCase(),
      model,
      reference: reference || "Ref. N/A",
      year,
      condition,
      inclusions,
      price: Number(price),
      location,
      notes: notes.trim() || undefined,
      images: finalImages,
    });

    // Reset form
    setBrand("");
    setModel("");
    setReference("");
    setPrice("");
    setNotes("");
    setImages([]);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-xl border border-[#E6E2DA] w-full max-w-lg p-6 my-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif-editorial text-xl text-[#1C1B1A]">
            {type === "WTS" ? "List a timepiece for sale" : "Post a WTB request"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-[#8C877E] hover:text-[#1C1B1A]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* WTS / WTB Mode Switch */}
          <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-[#F5F3EE]">
            {(["WTS", "WTB"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={`py-1.5 rounded-md font-semibold transition-colors ${
                  type === t ? "bg-white text-[#7A2E3A]" : "text-[#6B6762]"
                }`}
              >
                {t === "WTS" ? "Want to Sell (WTS)" : "Want to Buy (WTB)"}
              </button>
            ))}
          </div>

          {/* PHOTO UPLOAD SECTION (Works for both WTS & WTB) */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="font-medium text-[#1C1B1A]">
                {type === "WTS"
                  ? "Watch Photos (Dial, Caseback, Clasp, Box)"
                  : "Reference Photos (Optional)"}
              </label>
              <span className="text-[10px] text-[#8C877E]">
                {images.length} {images.length === 1 ? "photo" : "photos"} added
              </span>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileUpload}
              className="hidden"
            />

            {/* Upload Dropzone Trigger */}
            <div
              onClick={() => fileInputRef.current?.click()}
              className="cursor-pointer rounded-lg border border-dashed border-[#C8C2B8] bg-[#FAF9F6] hover:bg-[#F3F1EC] p-4 text-center transition-colors"
            >
              <ImagePlus className="w-5 h-5 text-[#7A2E3A] mx-auto mb-1" />
              <p className="font-medium text-[#1C1B1A]">
                Click to upload photos from your device
              </p>
              <p className="text-[10px] text-[#8C877E] mt-0.5">
                PNG, JPG, or WEBP · Multiple photos supported
              </p>
            </div>

            {/* Optional Direct Image URL Input */}
            <div className="mt-2 flex gap-2">
              <div className="relative flex-1">
                <LinkIcon className="w-3.5 h-3.5 text-[#8C877E] absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="url"
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  placeholder="Or paste an image URL..."
                  className="w-full rounded-md border border-[#E2DFD9] pl-8 pr-2.5 py-1.5 text-[11px] focus:border-[#7A2E3A] focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={handleAddImageUrl}
                className="rounded-md border border-[#E2DFD9] px-3 py-1.5 text-[11px] font-medium text-[#1C1B1A] hover:bg-[#F5F3EE]"
              >
                Add URL
              </button>
            </div>

            {/* Live Thumbnail Preview Strip */}
            {images.length > 0 && (
              <div className="mt-3 grid grid-cols-4 gap-2">
                {images.map((src, idx) => (
                  <div
                    key={idx}
                    className="relative aspect-square rounded-md overflow-hidden border border-[#E6E2DA] bg-[#1C1B1A] group"
                  >
                    <img
                      src={src}
                      alt={`Upload preview ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    {idx === 0 && (
                      <span className="absolute bottom-1 left-1 rounded bg-black/75 px-1.5 py-0.2 text-[9px] text-white">
                        Cover
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(idx)}
                      aria-label="Remove photo"
                      className="absolute top-1 right-1 h-5 w-5 rounded-full bg-white text-[#7A2E3A] flex items-center justify-center opacity-90 hover:opacity-100"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-medium mb-1">Brand *</label>
              <input
                required
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="e.g. Rolex"
                className="w-full rounded-md border border-[#E2DFD9] px-3 py-2 focus:border-[#7A2E3A] focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Model *</label>
              <input
                required
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="e.g. Submariner"
                className="w-full rounded-md border border-[#E2DFD9] px-3 py-2 focus:border-[#7A2E3A] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-medium mb-1">Reference</label>
              <input
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder="e.g. Ref. 124060"
                className="w-full rounded-md border border-[#E2DFD9] px-3 py-2 focus:border-[#7A2E3A] focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">
                {type === "WTS" ? "Year" : "Target Year"}
              </label>
              <input
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full rounded-md border border-[#E2DFD9] px-3 py-2 focus:border-[#7A2E3A] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-medium mb-1">
                {type === "WTS" ? "Condition" : "Minimum Condition"}
              </label>
              <select
                value={condition}
                onChange={(e) =>
                  setCondition(e.target.value as WatchListing["condition"])
                }
                className="w-full rounded-md border border-[#E2DFD9] px-3 py-2 bg-white focus:border-[#7A2E3A] focus:outline-none"
              >
                <option>Like new</option>
                <option>Excellent</option>
                <option>Very good</option>
                <option>Good</option>
              </select>
            </div>
            <div>
              <label className="block font-medium mb-1">Inclusions</label>
              <select
                value={inclusions}
                onChange={(e) =>
                  setInclusions(e.target.value as WatchListing["inclusions"])
                }
                className="w-full rounded-md border border-[#E2DFD9] px-3 py-2 bg-white focus:border-[#7A2E3A] focus:outline-none"
              >
                <option>Full set</option>
                <option>Box &amp; papers</option>
                <option>Watch only</option>
                <option>Box only</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-medium mb-1">
                {type === "WTS" ? "Asking Price (PHP) *" : "Max Budget (PHP) *"}
              </label>
              <input
                required
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="85000"
                className="w-full rounded-md border border-[#E2DFD9] px-3 py-2 focus:border-[#7A2E3A] focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Location</label>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-md border border-[#E2DFD9] px-3 py-2 focus:border-[#7A2E3A] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-medium mb-1">
              {type === "WTS" ? "Description / Service Notes" : "Collector Notes"}
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                type === "WTS"
                  ? "Service history, bracelet sizing, or meetup preferences..."
                  : "Specify dial color, preferred meetup city, or set requirements..."
              }
              className="w-full rounded-md border border-[#E2DFD9] p-2.5 focus:border-[#7A2E3A] focus:outline-none"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-md border border-[#E2DFD9] text-[#6B6762] hover:text-[#1C1B1A]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-[#7A2E3A] text-white font-medium hover:bg-[#63242E]"
            >
              {type === "WTS" ? "Publish Listing" : "Post WTB Request"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}