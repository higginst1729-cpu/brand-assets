"use client";
import { useState, useRef, useEffect } from "react";
import { AssetType, ALL_TYPES, TYPE_META } from "@/lib/assets";
import { cn } from "@/lib/cn";

interface TypeDropdownProps {
  selected: AssetType[];
  onChange: (types: AssetType[]) => void;
  assets: { type: AssetType }[];
}

export default function TypeDropdown({ selected, onChange, assets }: TypeDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const types = ALL_TYPES.filter(t => t !== "all") as AssetType[];

  function toggle(type: AssetType) {
    if (selected.includes(type)) {
      onChange(selected.filter(t => t !== type));
    } else {
      onChange([...selected, type]);
    }
  }

  const label = selected.length === 0
    ? "All types"
    : selected.length === 1
    ? TYPE_META[selected[0]].label
    : `${selected.length} types`;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className={cn(
          "flex items-center gap-2 border rounded-full px-4 py-2 text-sm font-medium transition-colors",
          selected.length > 0
            ? "bg-black text-white border-black"
            : "bg-white text-[#1c1b1f] border-[#c0c6d9] hover:bg-[#f5f5f5]"
        )}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M1 3.5h12M3.5 7h7M6 10.5h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        Type: {label}
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={cn("transition-transform", open && "rotate-180")}>
          <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-2 bg-white border border-[#c0c6d9] rounded-xl shadow-elevation-2 z-50 min-w-[220px] py-2 overflow-hidden">
          {/* Clear selection */}
          {selected.length > 0 && (
            <>
              <button
                onClick={() => onChange([])}
                className="w-full text-left px-4 py-2 text-sm text-[#1c1b1f] hover:bg-[#f5f5f5] font-medium"
              >
                Clear selection
              </button>
              <div className="mx-4 my-1 border-t border-[#e8eaed]" />
            </>
          )}
          {types.map(type => {
            const meta = TYPE_META[type];
            const count = assets.filter(a => a.type === type).length;
            const isChecked = selected.includes(type);
            if (count === 0) return null;
            return (
              <button
                key={type}
                onClick={() => toggle(type)}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[#1c1b1f] hover:bg-[#f5f5f5] transition-colors"
              >
                {/* MD3 checkbox */}
                <span className={cn(
                  "w-4 h-4 rounded flex items-center justify-center border flex-shrink-0 transition-colors",
                  isChecked ? "bg-black border-black" : "border-[#c0c6d9]"
                )}>
                  {isChecked && (
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </span>
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: meta.dot }} />
                <span className="flex-1 text-left">{meta.label}</span>
                <span className="text-[#6b7280] text-xs">{count}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
