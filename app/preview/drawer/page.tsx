"use client";

import manifest from "@/public/manifest.json";
import type { Asset } from "@/lib/assets";
import { TYPE_META } from "@/lib/assets";
import TypeBadge from "@/components/TypeBadge";
import AssetPreview from "@/components/AssetPreview";

const ALL_ASSETS: Asset[] = manifest.assets as Asset[];
const asset: Asset = ALL_ASSETS[0];

const FILE_ICONS: Record<string, string> = {
  SVG: "📐",
  PNG: "🖼️",
  PDF: "📄",
  PPTX: "📊",
  ZIP: "📦",
};

function getTypeDescription(type: string): string {
  const descriptions: Record<string, string> = {
    logo: "Official logo files for use across all brand touchpoints. Always use approved versions.",
    banner: "Digital banner assets sized for web and social platforms.",
    social: "Ready-to-use templates sized for social media platforms.",
    template: "Reusable design templates to ensure brand consistency.",
    guideline: "Brand standards documentation — refer to these before creating new assets.",
    icons: "Iconography assets for UI, marketing, and communication materials.",
    illustrations: "Custom illustrations for use in product UI and marketing.",
    charts: "Brand-styled chart and data visualization templates.",
    print: "Print-ready files with bleed and crop marks at 300dpi.",
    texture: "Repeating patterns and textures for decorative brand use.",
  };
  return descriptions[type] ?? "Brand asset for official use.";
}

export default function DrawerPreview() {
  const meta = TYPE_META[asset.type];

  return (
    <div className="w-[448px] bg-white flex flex-col min-h-screen shadow-drawer">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <TypeBadge type={asset.type} />
          <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-brand-500 text-white">
            AI Match
          </span>
        </div>
        <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto">
        {/* Large preview */}
        <div className="flex items-center justify-center bg-gray-50 px-8 py-10 border-b border-gray-100">
          <div className="max-w-full overflow-hidden">
            <AssetPreview asset={asset} size="lg" />
          </div>
        </div>

        {/* Asset info */}
        <div className="px-6 py-5">
          <h2 className="text-xl font-bold text-gray-900 leading-tight mb-1">{asset.name}</h2>
          <p className="text-sm text-gray-500 leading-relaxed mb-5">{asset.description}</p>

          {/* Metadata grid */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-[#f9fafb] rounded-lg p-3 border border-[#f3f4f6]">
              <div className="text-[10px] uppercase tracking-wider text-[#9ca3af] font-medium mb-1">Format</div>
              <div className="text-sm font-semibold text-gray-900 flex items-center gap-1.5">
                <span>{FILE_ICONS[asset.fileType] ?? "📁"}</span>
                {asset.fileType}
              </div>
            </div>
            <div className="bg-[#f9fafb] rounded-lg p-3 border border-[#f3f4f6]">
              <div className="text-[10px] uppercase tracking-wider text-[#9ca3af] font-medium mb-1">Size</div>
              <div className="text-sm font-semibold text-gray-900">{asset.size}</div>
            </div>
            <div className="bg-[#f9fafb] rounded-lg p-3 border border-[#f3f4f6]">
              <div className="text-[10px] uppercase tracking-wider text-[#9ca3af] font-medium mb-1">Added</div>
              <div className="text-sm font-semibold text-gray-900">{asset.date}</div>
            </div>
          </div>

          {/* Colors */}
          <div className="mb-6">
            <div className="text-xs font-semibold text-[#9ca3af] uppercase tracking-wider mb-2.5">Colors Used</div>
            <div className="flex gap-2 flex-wrap">
              {asset.colors.map((color) => (
                <div key={color} className="flex items-center gap-2 bg-[#f9fafb] border border-[#f3f4f6] rounded-lg px-3 py-1.5">
                  <span className="w-4 h-4 rounded-full border border-white shadow-sm ring-1 ring-gray-200" style={{ backgroundColor: color }} />
                  <span className="text-xs font-mono text-gray-600">{color}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="mb-6">
            <div className="text-xs font-semibold text-[#9ca3af] uppercase tracking-wider mb-2.5">Tags</div>
            <div className="flex flex-wrap gap-1.5">
              {asset.tags.map((tag) => (
                <span key={tag} className="text-xs text-[#6b7280] bg-[#f3f4f6] px-2.5 py-1 rounded-full">{tag}</span>
              ))}
            </div>
          </div>

          {/* Type info */}
          <div className="bg-[#f9fafb] border border-[#f3f4f6] rounded-lg p-4 mb-6">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: meta.dot }} />
              <span className="text-xs font-semibold text-gray-700">{meta.label} Asset</span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">{getTypeDescription(asset.type)}</p>
          </div>
        </div>
      </div>

      {/* Footer actions */}
      <div className="border-t border-gray-100 px-6 py-4 flex gap-3">
        <button className="flex-1 flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 text-white py-2.5 rounded-xl text-sm font-semibold transition-colors">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 2v7M4 7l3 3 3-3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2 11h10" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          Download
        </button>
        <button className="flex items-center justify-center gap-2 border border-gray-200 text-gray-600 hover:bg-gray-50 py-2.5 px-4 rounded-xl text-sm font-medium transition-colors">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M10 2H4a2 2 0 00-2 2v6a2 2 0 002 2h6a2 2 0 002-2V4a2 2 0 00-2-2z" stroke="currentColor" strokeWidth="1.2" fill="none" />
            <path d="M9 5L5 9M5 5h4v4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Copy Link
        </button>
      </div>
    </div>
  );
}
