"use client";

import { useState, useRef, FormEvent } from "react";

const SUGGESTIONS = [
  "Logo for a dark background",
  "Social media templates",
  "LinkedIn banner",
  "Email marketing assets",
  "Brand guidelines",
  "App icon or favicon",
  "Data chart for a report",
];

interface SearchBarProps {
  onSearch: (query: string) => void;
  loading: boolean;
  totalAssets: number;
}

export default function SearchBar({ onSearch, loading, totalAssets }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (query.trim()) onSearch(query.trim());
  }

  function handleSuggestion(s: string) {
    setQuery(s);
    onSearch(s);
  }

  return (
    <div className="max-w-2xl mx-auto text-center">
      {/* AI badge */}
      <div className="inline-flex items-center gap-1.5 bg-brand-50 text-brand-600 border border-brand-100 rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase mb-5">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <circle cx="5" cy="5" r="4" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3.5 5l1 1L6.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        AI-Powered Search
      </div>

      {/* Headline */}
      <h1 className="text-4xl font-bold text-gray-900 tracking-tight leading-tight mb-2">
        Find any asset,{" "}
        <span className="text-brand-500">in plain English.</span>
      </h1>
      <p className="text-gray-400 text-sm mb-8">
        {totalAssets} assets · Describe what you need and Claude will find it
      </p>

      {/* Search input */}
      <form onSubmit={handleSubmit} className="relative mb-4">
        <div className="relative flex items-center bg-white rounded-2xl shadow-md border border-gray-100 focus-within:border-brand-300 focus-within:shadow-lg transition-all duration-200">
          <svg
            className="absolute left-4 text-gray-300 flex-shrink-0"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
          >
            <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M12.5 12.5l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. 'logo for dark background' or 'social media post template'..."
            className="flex-1 bg-transparent py-3.5 pl-11 pr-4 text-sm text-gray-800 placeholder:text-gray-300 outline-none"
          />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="m-1.5 px-5 py-2 bg-brand-500 text-white text-sm font-semibold rounded-xl hover:bg-brand-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150 flex items-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-3.5 w-3.5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Thinking…
              </>
            ) : (
              "Search"
            )}
          </button>
        </div>
      </form>

      {/* Suggestion chips */}
      <div className="flex flex-wrap gap-2 justify-center">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => handleSuggestion(s)}
            className="text-xs text-gray-500 border border-gray-200 bg-white px-3 py-1.5 rounded-full hover:border-brand-300 hover:text-brand-600 hover:bg-brand-50 transition-all duration-150"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
