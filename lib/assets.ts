export type AssetType =
  | "logo"
  | "banner"
  | "social"
  | "template"
  | "guideline"
  | "icons"
  | "illustrations"
  | "charts"
  | "print"
  | "texture";

export interface Asset {
  id: number;
  name: string;
  type: AssetType;
  tags: string[];
  colors: string[];
  preview: string;
  fileType: string;
  size: string;
  date: string;
  description: string;
}

export interface Manifest {
  assets: Asset[];
}

export const TYPE_META: Record<
  AssetType | "all",
  { label: string; color: string; bg: string; dot: string }
> = {
  all:           { label: "All",           color: "text-gray-700",   bg: "bg-gray-100",      dot: "#6B7280" },
  logo:          { label: "Logo",          color: "text-rose-600",   bg: "bg-rose-50",       dot: "#e94560" },
  banner:        { label: "Banner",        color: "text-blue-600",   bg: "bg-blue-50",       dot: "#3B82F6" },
  social:        { label: "Social",        color: "text-violet-600", bg: "bg-violet-50",     dot: "#7C3AED" },
  template:      { label: "Template",      color: "text-amber-600",  bg: "bg-amber-50",      dot: "#D97706" },
  guideline:     { label: "Guideline",     color: "text-teal-600",   bg: "bg-teal-50",       dot: "#0D9488" },
  icons:         { label: "Icons",         color: "text-indigo-600", bg: "bg-indigo-50",     dot: "#4F46E5" },
  illustrations: { label: "Illustrations", color: "text-pink-600",   bg: "bg-pink-50",       dot: "#DB2777" },
  charts:        { label: "Charts",        color: "text-cyan-600",   bg: "bg-cyan-50",       dot: "#0891B2" },
  print:         { label: "Print",         color: "text-orange-600", bg: "bg-orange-50",     dot: "#EA580C" },
  texture:       { label: "Texture",       color: "text-green-600",  bg: "bg-green-50",      dot: "#16A34A" },
};

export const ALL_TYPES: (AssetType | "all")[] = [
  "all", "logo", "banner", "social", "template", "guideline",
  "icons", "illustrations", "charts", "print", "texture",
];
