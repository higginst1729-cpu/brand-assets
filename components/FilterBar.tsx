"use client";

import { Asset, AssetType, ALL_TYPES, TYPE_META } from "@/lib/assets";
import { cn } from "@/lib/cn";

interface FilterBarProps {
  assets: Asset[];
  activeFilter: AssetType | "all";
  onFilter: (type: AssetType | "all") => void;
}

export default function FilterBar({ assets, activeFilter, onFilter }: FilterBarProps) {
  function countForType(type: AssetType | "all") {
    if (type === "all") return assets.length;
    return assets.filter((a) => a.type === type).length;
  }

  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
      {ALL_TYPES.map((type) => {
        const count = countForType(type);
        if (count === 0 && type !== "all") return null;
        const isActive = activeFilter === type;
        const meta = TYPE_META[type];

        return (
          <button
            key={type}
            onClick={() => onFilter(type)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-150 border",
              isActive
                ? "bg-gray-900 text-white border-gray-900 shadow-sm"
                : "bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:text-gray-700"
            )}
          >
            {type !== "all" && (
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: isActive ? "#fff" : meta.dot }}
              />
            )}
            {meta.label}
            <span
              className={cn(
                "text-[10px] font-normal",
                isActive ? "text-white/60" : "text-gray-400"
              )}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
