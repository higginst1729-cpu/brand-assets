import { AssetType, TYPE_META } from "@/lib/assets";
import { cn } from "@/lib/cn";

interface TypeBadgeProps {
  type: AssetType;
  className?: string;
}

export default function TypeBadge({ type, className }: TypeBadgeProps) {
  const meta = TYPE_META[type] ?? TYPE_META.logo;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full",
        meta.color,
        meta.bg,
        className
      )}
    >
      <span
        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
        style={{ backgroundColor: meta.dot }}
      />
      {meta.label}
    </span>
  );
}
