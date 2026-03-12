"use client";

import { useState, useCallback, useEffect } from "react";
import manifest from "@/public/manifest.json";
import type { Asset, AssetType } from "@/lib/assets";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import AIMessage from "@/components/AIMessage";
import FilterBar from "@/components/FilterBar";
import AssetGrid from "@/components/AssetGrid";
import AssetDrawer from "@/components/AssetDrawer";

const ALL_ASSETS: Asset[] = manifest.assets as Asset[];

interface SearchResult {
  ids: number[];
  message: string | null;
}

// Mock data for preview states
const MOCK_AI_RESULT: SearchResult = {
  ids: ALL_ASSETS.slice(0, 3).map((a) => a.id),
  message:
    "I found 3 assets that match your request for a logo suitable for dark backgrounds. These include SVG and PNG variants with light-colored artwork.",
};

export default function Home() {
  const [filter, setFilter] = useState<AssetType | "all">("all");
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);

  // Apply preview state from URL param (?preview=search|drawer|empty)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const preview = params.get("preview");
    if (preview === "search") {
      setSearchResult(MOCK_AI_RESULT);
    } else if (preview === "drawer") {
      setSelectedAsset(ALL_ASSETS[0] ?? null);
    } else if (preview === "empty") {
      setSearchResult({ ids: [], message: "No assets matched your query. Try different keywords or browse by category." });
    }
  }, []);

  // Filter assets by type tab
  const filteredByType =
    filter === "all" ? ALL_ASSETS : ALL_ASSETS.filter((a) => a.type === filter);

  // Sort: AI matches first, then rest
  const aiMatchIds = searchResult?.ids ?? [];
  const sortedAssets =
    aiMatchIds.length > 0
      ? [
          ...filteredByType.filter((a) => aiMatchIds.includes(a.id)),
          ...filteredByType.filter((a) => !aiMatchIds.includes(a.id)),
        ]
      : filteredByType;

  async function handleSearch(query: string) {
    setLoading(true);
    setSearchResult(null);
    setShowAll(false);
    setFilter("all");

    try {
      const res = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      if (!res.ok) throw new Error("Search failed");
      const data: SearchResult = await res.json();
      setSearchResult(data);
    } catch {
      setSearchResult({
        ids: [],
        message: "Something went wrong with the AI search. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  function clearSearch() {
    setSearchResult(null);
    setShowAll(false);
  }

  function handleFilter(type: AssetType | "all") {
    setFilter(type);
    setSearchResult(null);
    setShowAll(false);
  }

  const handleCardClick = useCallback((asset: Asset) => {
    setSelectedAsset(asset);
  }, []);

  const handleDrawerClose = useCallback(() => {
    setSelectedAsset(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f8f6]">
      <Header assets={ALL_ASSETS} />

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero search */}
        <section className="mb-12">
          <SearchBar
            onSearch={handleSearch}
            loading={loading}
            totalAssets={ALL_ASSETS.length}
          />
        </section>

        {/* AI result message */}
        {searchResult?.message && (
          <div className="mb-6">
            <AIMessage
              message={searchResult.message}
              matchCount={searchResult.ids.length}
              onClear={clearSearch}
            />
          </div>
        )}

        {/* Filter bar + count */}
        <div className="flex items-center justify-between mb-6 gap-4">
          <FilterBar
            assets={ALL_ASSETS}
            activeFilter={filter}
            onFilter={handleFilter}
          />
          <span className="text-xs text-gray-400 whitespace-nowrap hidden sm:block">
            {filteredByType.length} asset{filteredByType.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Asset grid */}
        <AssetGrid
          assets={sortedAssets}
          aiMatchIds={aiMatchIds}
          onCardClick={handleCardClick}
          showAll={showAll}
          onShowAll={() => setShowAll(true)}
          totalFiltered={filteredByType.length}
        />

        {/* Footer stats */}
        <footer className="mt-16 pt-8 border-t border-gray-200">
          <div className="flex flex-wrap gap-8 text-center sm:text-left">
            {[
              { value: ALL_ASSETS.length.toString(), label: "Total Assets" },
              { value: Array.from(new Set(ALL_ASSETS.map((a) => a.type))).length.toString(), label: "Asset Types" },
              { value: "AI", label: "Smart Search" },
              { value: "∞", label: "Always On-Brand" },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="text-2xl font-bold text-brand-500">{value}</div>
                <div className="text-xs text-gray-400 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </footer>
      </main>

      {/* Slide-in drawer */}
      <AssetDrawer
        asset={selectedAsset}
        isAiMatch={selectedAsset ? aiMatchIds.includes(selectedAsset.id) : false}
        onClose={handleDrawerClose}
      />
    </div>
  );
}
