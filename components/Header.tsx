"use client";

import { Asset } from "@/lib/assets";

interface HeaderProps {
  assets: Asset[];
}

export default function Header({ assets }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center shadow-sm">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="2" y="2" width="5" height="5" rx="1.5" fill="white" />
              <rect x="9" y="2" width="5" height="5" rx="1.5" fill="white" opacity="0.6" />
              <rect x="2" y="9" width="5" height="5" rx="1.5" fill="white" opacity="0.6" />
              <rect x="9" y="9" width="5" height="5" rx="1.5" fill="white" />
            </svg>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm text-gray-900 tracking-tight">
              Brand Studio
            </span>
            <span className="text-gray-300 text-sm">/</span>
            <span className="text-sm text-gray-500">Assets</span>
          </div>
        </div>

        {/* Right side: asset count only */}
        <span className="text-xs text-gray-400 hidden sm:block">
          {assets.length} assets
        </span>
      </div>
    </header>
  );
}
