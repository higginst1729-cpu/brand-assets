"use client";

import { Asset } from "@/lib/assets";
import AssetCard from "./AssetCard";

interface AssetGridProps {
  assets: Asset[];
  aiMatchIds: number[];
  onCardClick: (asset: Asset) => void;
  showAll: boolean;
  onShowAll: () => void;
  totalFiltered: number;
}

const PAGE_SIZE = 12;

export default function AssetGrid({
  assets,
  aiMatchIds,
  onCardClick,
  showAll,
  onShowAll,
  totalFiltered,
}: AssetGridProps) {
  const displayed = showAll ? assets : assets.slice(0, PAGE_SIZE);
  const hasMore = !showAll && totalFiltered > PAGE_SIZE;

  if (assets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-gray-400">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
            <path d="M16.5 16.5l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <p className="text-sm font-medium text-gray-600 mb-1">No assets found</p>
        <p className="text-xs text-gray-400">Try a different filter or search term</p>
      </div>
    );
  }

  return (
    <div>
      {/* AI matches section header */}
      {aiMatchIds.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-500" />
            <span className="text-xs font-semibold text-brand-500 uppercase tracking-wider">
              AI Matches — {aiMatchIds.length} result{aiMatchIds.length !== 1 ? "s" : ""}
            </span>
            <div className="flex-1 h-px bg-brand-100" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-8">
            {displayed
              .filter((a) => aiMatchIds.includes(a.id))
              .map((asset) => (
                <AssetCard
                  key={asset.id}
                  asset={asset}
                  isAiMatch
                  aiRank={aiMatchIds.indexOf(asset.id) + 1}
                  onClick={onCardClick}
                />
              ))}
          </div>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex-1 h-px bg-gray-100" />
            <span className="text-xs text-gray-400 uppercase tracking-wider font-medium px-2">
              All assets
            </span>
            <div className="flex-1 h-px bg-gray-100" />
          </div>
        </div>
      )}

      {/* Main grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {displayed
          .filter((a) => aiMatchIds.length === 0 || !aiMatchIds.includes(a.id))
          .map((asset) => (
            <AssetCard
              key={asset.id}
              asset={asset}
              isAiMatch={false}
              onClick={onCardClick}
            />
          ))}
      </div>

      {/* Show more */}
      {hasMore && (
        <div className="flex justify-center mt-8">
          <button
            onClick={onShowAll}
            className="text-sm text-gray-500 border border-gray-200 bg-white px-5 py-2.5 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all font-medium"
          >
            Show all {totalFiltered} assets
          </button>
        </div>
      )}
    </div>
  );
}
