"use client";

interface AIMessageProps {
  message: string;
  matchCount: number;
  onClear: () => void;
}

export default function AIMessage({ message, matchCount, onClear }: AIMessageProps) {
  return (
    <div className="bg-white border border-[#c0c6d9] rounded-xl p-4 flex items-start gap-3 shadow-sm animate-fade-in">
      {/* Claude icon */}
      <div className="w-8 h-8 bg-brand-500 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <circle cx="7" cy="7" r="5" stroke="white" strokeWidth="1.5" />
          <path d="M4.5 7l1.5 1.5L9.5 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[10px] font-semibold text-brand-500 uppercase tracking-wider">
            Claude AI
          </span>
          <span className="text-[10px] text-[#79747e]">
            · {matchCount} match{matchCount !== 1 ? "es" : ""} surfaced to top
          </span>
        </div>
        <p className="text-sm text-[#49454f] leading-relaxed">{message}</p>
      </div>

      {/* Clear */}
      <button
        onClick={onClear}
        className="text-[#79747e] hover:text-[#1c1b1f] transition-colors flex-shrink-0 mt-0.5"
        title="Clear search"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
