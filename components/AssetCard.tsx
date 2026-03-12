"use client";

import { Asset } from "@/lib/assets";
import TypeBadge from "./TypeBadge";
import AssetPreview from "./AssetPreview";
import { cn } from "@/lib/cn";

interface AssetCardProps {
  asset: Asset;
  isAiMatch: boolean;
  aiRank?: number;
  onClick: (asset: Asset) => void;
}

export default function AssetCard({ asset, isAiMatch, aiRank, onClick }: AssetCardProps) {
  return (
    <button
      onClick={() => onClick(asset)}
      className={cn(
        "w-full text-left bg-white rounded-2xl overflow-hidden transition-all duration-200 cursor-pointer relative",
        "border hover:shadow-card-hover hover:-translate-y-0.5",
        isAiMatch
          ? "border-brand-200 shadow-[0_0_0_1px_rgba(233,69,96,0.15),0_4px_16px_rgba(233,69,96,0.08)]"
          : "border-gray-100 shadow-card"
      )}
    >
      {/* AI Match ribbon */}
      {isAiMatch && (
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1 bg-brand-500 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shadow-sm">
          <svg width="7" height="7" viewBox="0 0 7 7" fill="none">
            <circle cx="3.5" cy="3.5" r="2.5" stroke="white" strokeWidth="1" />
            <path d="M2.5 3.5l.8.8L4.5 2.8" stroke="white" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {aiRank === 1 ? "Best Match" : "AI Match"}
        </div>
      )}

      {/* Preview area */}
      <div
        className={cn(
          "flex items-center justify-center p-5 min-h-[120px]",
          isAiMatch ? "bg-brand-50/40" : "bg-gray-50/60"
        )}
      >
        <div className="max-w-full max-h-[90px] overflow-hidden flex items-center justify-center">
          <AssetPreview asset={asset} size="sm" />
        </div>
      </div>

      {/* Card body */}
      <div className="p-4 pt-3">
        <div className="mb-2">
          <TypeBadge type={asset.type} />
        </div>
        <p className="text-sm font-semibold text-gray-900 leading-snug line-clamp-2 mb-2">
          {asset.name}
        </p>
        <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
          <span className="font-medium text-gray-500">{asset.fileType}</span>
          <span>·</span>
          <span>{asset.size}</span>
          <span>·</span>
          <span>{asset.date}</span>
        </div>

      </div>
    </button>
  );
}
