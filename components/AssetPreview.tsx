import { Asset } from "@/lib/assets";

const C = {
  primary: "#e94560",
  dark: "#1A1A2E",
  mid: "#16213E",
  light: "#F5F5F0",
  accent: "#4A90D9",
};

interface AssetPreviewProps {
  asset: Asset;
  size?: "sm" | "lg";
}

export default function AssetPreview({ asset, size = "sm" }: AssetPreviewProps) {
  const s = size === "lg" ? 200 : 100;

  const previews: Record<string, React.ReactNode> = {
    "logo-horizontal": (
      <svg width={s * 2} height={s} viewBox="0 0 200 80">
        <rect x="0" y="14" width="44" height="44" rx="8" fill={C.primary} />
        <rect x="10" y="24" width="24" height="24" rx="4" fill={C.dark} />
        <rect x="16" y="30" width="12" height="12" rx="2" fill={C.primary} />
        <text x="56" y="50" fontFamily="Georgia,serif" fontWeight="700" fontSize="26" fill={C.dark}>BRAND</text>
        <text x="56" y="65" fontFamily="sans-serif" fontSize="9" fill={C.primary} letterSpacing="3">STUDIO</text>
      </svg>
    ),
    "logo-stacked": (
      <svg width={s} height={s * 1.3} viewBox="0 0 100 120">
        <rect x="25" y="0" width="50" height="50" rx="10" fill={C.primary} />
        <rect x="37" y="12" width="26" height="26" rx="5" fill={C.dark} />
        <rect x="43" y="18" width="14" height="14" rx="3" fill={C.primary} />
        <text x="50" y="80" fontFamily="Georgia,serif" fontWeight="700" fontSize="18" fill={C.dark} textAnchor="middle">BRAND</text>
        <text x="50" y="96" fontFamily="sans-serif" fontSize="8" fill={C.primary} textAnchor="middle" letterSpacing="3">STUDIO</text>
      </svg>
    ),
    "logo-white": (
      <svg width={s * 2} height={s} viewBox="0 0 200 80">
        <rect width="200" height="80" rx="8" fill={C.dark} />
        <rect x="16" y="18" width="38" height="38" rx="7" fill={C.primary} />
        <rect x="26" y="28" width="18" height="18" rx="3" fill={C.dark} />
        <rect x="31" y="33" width="8" height="8" rx="1.5" fill={C.primary} />
        <text x="66" y="46" fontFamily="Georgia,serif" fontWeight="700" fontSize="22" fill="#fff">BRAND</text>
        <text x="66" y="60" fontFamily="sans-serif" fontSize="8" fill={C.primary} letterSpacing="3">STUDIO</text>
      </svg>
    ),
    "logomark": (
      <svg width={s} height={s} viewBox="0 0 80 80">
        <rect width="80" height="80" rx="16" fill={C.primary} />
        <rect x="16" y="16" width="48" height="48" rx="10" fill={C.dark} />
        <rect x="26" y="26" width="28" height="28" rx="6" fill={C.primary} />
        <rect x="33" y="33" width="14" height="14" rx="3" fill={C.dark} />
      </svg>
    ),
    "hero-dark": (
      <svg width={s * 2.4} height={s} viewBox="0 0 240 80">
        <rect width="240" height="80" rx="6" fill={C.dark} />
        <circle cx="200" cy="40" r="70" fill={C.primary} opacity="0.12" />
        <rect x="20" y="18" width="70" height="8" rx="4" fill={C.primary} />
        <rect x="20" y="32" width="110" height="5" rx="2.5" fill="#fff" opacity="0.5" />
        <rect x="20" y="43" width="85" height="5" rx="2.5" fill="#fff" opacity="0.3" />
        <rect x="20" y="57" width="52" height="14" rx="7" fill={C.primary} />
        <rect x="78" y="57" width="52" height="14" rx="7" fill="#fff" opacity="0.1" />
      </svg>
    ),
    "hero-light": (
      <svg width={s * 2.4} height={s} viewBox="0 0 240 80">
        <rect width="240" height="80" rx="6" fill={C.light} />
        <circle cx="210" cy="20" r="80" fill={C.primary} opacity="0.07" />
        <rect x="20" y="18" width="70" height="8" rx="4" fill={C.dark} />
        <rect x="20" y="32" width="110" height="5" rx="2.5" fill={C.dark} opacity="0.4" />
        <rect x="20" y="43" width="85" height="5" rx="2.5" fill={C.dark} opacity="0.25" />
        <rect x="20" y="57" width="52" height="14" rx="7" fill={C.primary} />
        <rect x="78" y="57" width="52" height="14" rx="7" fill={C.dark} opacity="0.08" />
      </svg>
    ),
    "linkedin": (
      <svg width={s * 2.2} height={s * 0.75} viewBox="0 0 220 60">
        <rect width="220" height="60" rx="6" fill={C.dark} />
        <rect x="0" y="0" width="220" height="3" fill={C.primary} />
        <rect x="20" y="14" width="90" height="9" rx="4" fill="#fff" opacity="0.85" />
        <rect x="20" y="30" width="60" height="6" rx="3" fill={C.primary} />
        <rect x="170" y="12" width="36" height="36" rx="6" fill={C.primary} opacity="0.25" />
      </svg>
    ),
    "twitter-header": (
      <svg width={s * 2.2} height={s * 0.75} viewBox="0 0 220 60">
        <rect width="220" height="60" rx="6" fill={C.mid} />
        <rect x="0" y="0" width="220" height="4" fill={C.primary} />
        <rect x="20" y="18" width="80" height="8" rx="4" fill="#fff" opacity="0.85" />
        <rect x="20" y="32" width="50" height="6" rx="3" fill={C.primary} />
        <circle cx="190" cy="30" r="18" fill={C.primary} opacity="0.15" />
      </svg>
    ),
    "colors": (
      <svg width={s * 1.8} height={s} viewBox="0 0 180 80">
        <rect width="180" height="80" rx="6" fill="#fff" />
        {[C.primary, C.dark, C.light, C.accent, "#F0C040", "#27AE60"].map((c, i) => (
          <g key={i}>
            <rect x={i * 30} y="0" width="30" height="60" fill={c} />
            <rect x={i * 30 + 4} y="64" width="22" height="4" rx="2" fill="#ddd" />
            <rect x={i * 30 + 4} y="72" width="16" height="3" rx="1.5" fill="#eee" />
          </g>
        ))}
      </svg>
    ),
    "type": (
      <svg width={s * 1.8} height={s} viewBox="0 0 180 80">
        <rect width="180" height="80" rx="6" fill={C.light} />
        <text x="12" y="30" fontFamily="Georgia,serif" fontSize="24" fontWeight="700" fill={C.dark}>Heading Aa</text>
        <text x="12" y="48" fontFamily="Georgia,serif" fontSize="13" fill={C.dark} opacity="0.6">Subheading style</text>
        <text x="12" y="65" fontFamily="sans-serif" fontSize="9" fill={C.dark} opacity="0.4">Body text — regular weight for comfortable reading</text>
      </svg>
    ),
    "guidelines": (
      <svg width={s * 0.8} height={s} viewBox="0 0 80 100">
        <rect width="80" height="100" rx="6" fill={C.light} />
        <rect width="80" height="28" rx="6" fill={C.dark} />
        <rect x="0" y="22" width="80" height="6" fill={C.dark} />
        <rect x="10" y="8" width="36" height="6" rx="3" fill={C.primary} />
        <rect x="10" y="18" width="55" height="3" rx="1.5" fill="#fff" opacity="0.3" />
        {[38, 50, 62, 74, 86].map((y) => (
          <rect key={y} x="10" y={y} width="60" height="3" rx="1.5" fill={C.dark} opacity="0.12" />
        ))}
        <rect x="10" y="34" width="22" height="2" rx="1" fill={C.primary} opacity="0.6" />
      </svg>
    ),
    "ig-square": (
      <svg width={s} height={s} viewBox="0 0 80 80">
        <rect width="80" height="80" rx="6" fill={C.dark} />
        <circle cx="40" cy="30" r="24" fill={C.primary} opacity="0.18" />
        <rect x="14" y="22" width="52" height="8" rx="4" fill="#fff" opacity="0.85" />
        <rect x="22" y="36" width="36" height="5" rx="2.5" fill="#fff" opacity="0.45" />
        <rect x="22" y="56" width="36" height="12" rx="6" fill={C.primary} />
      </svg>
    ),
    "ig-story": (
      <svg width={s * 0.56} height={s} viewBox="0 0 45 80">
        <rect width="45" height="80" rx="6" fill={C.primary} />
        <rect x="0" y="0" width="45" height="36" rx="6" fill={C.dark} opacity="0.7" />
        <rect x="0" y="30" width="45" height="6" fill={C.dark} opacity="0.7" />
        <rect x="8" y="10" width="29" height="6" rx="3" fill="#fff" opacity="0.9" />
        <rect x="12" y="22" width="21" height="4" rx="2" fill="#fff" opacity="0.5" />
        <circle cx="22" cy="56" r="13" fill="#fff" opacity="0.12" />
        <rect x="8" y="70" width="29" height="6" rx="3" fill="#fff" opacity="0.25" />
      </svg>
    ),
    "email-header": (
      <svg width={s * 2.2} height={s * 0.6} viewBox="0 0 220 48">
        <rect width="220" height="48" rx="6" fill={C.dark} />
        <rect x="16" y="10" width="24" height="24" rx="5" fill={C.primary} />
        <rect x="22" y="16" width="12" height="12" rx="2" fill={C.dark} />
        <rect x="48" y="14" width="50" height="6" rx="3" fill="#fff" opacity="0.85" />
        <rect x="48" y="26" width="32" height="4" rx="2" fill={C.primary} />
        <rect x="168" y="12" width="36" height="22" rx="11" fill={C.primary} opacity="0.25" />
      </svg>
    ),
    "slides": (
      <svg width={s * 1.8} height={s} viewBox="0 0 180 100">
        <rect width="180" height="100" rx="6" fill={C.light} />
        <rect width="180" height="32" rx="6" fill={C.dark} />
        <rect x="0" y="26" width="180" height="6" fill={C.dark} />
        <rect x="14" y="10" width="72" height="10" rx="5" fill={C.primary} />
        <rect x="14" y="42" width="90" height="7" rx="3.5" fill={C.dark} opacity="0.7" />
        <rect x="14" y="55" width="72" height="5" rx="2.5" fill={C.dark} opacity="0.3" />
        <rect x="14" y="66" width="80" height="5" rx="2.5" fill={C.dark} opacity="0.3" />
        <rect x="110" y="40" width="56" height="50" rx="5" fill={C.primary} opacity="0.12" />
        <circle cx="138" cy="65" r="18" fill={C.primary} opacity="0.18" />
      </svg>
    ),
    "biz-front": (
      <svg width={s * 1.9} height={s} viewBox="0 0 190 90">
        <rect width="190" height="90" rx="8" fill={C.dark} />
        <rect x="0" y="0" width="6" height="90" rx="3" fill={C.primary} />
        <rect x="22" y="18" width="20" height="20" rx="4" fill={C.primary} />
        <rect x="28" y="24" width="8" height="8" rx="1.5" fill={C.dark} />
        <rect x="50" y="22" width="50" height="6" rx="3" fill="#fff" opacity="0.85" />
        <rect x="50" y="34" width="32" height="4" rx="2" fill={C.primary} />
        <rect x="22" y="58" width="60" height="3" rx="1.5" fill="#fff" opacity="0.3" />
        <rect x="22" y="66" width="48" height="3" rx="1.5" fill="#fff" opacity="0.3" />
        <rect x="22" y="74" width="40" height="3" rx="1.5" fill="#fff" opacity="0.2" />
      </svg>
    ),
    "favicon": (
      <svg width={s * 0.8} height={s * 0.8} viewBox="0 0 64 64">
        <rect width="64" height="64" rx="10" fill={C.primary} />
        <rect x="12" y="12" width="40" height="40" rx="8" fill={C.dark} />
        <rect x="20" y="20" width="24" height="24" rx="5" fill={C.primary} />
        <rect x="27" y="27" width="10" height="10" rx="2" fill={C.dark} />
      </svg>
    ),
    "app-icon": (
      <svg width={s * 0.9} height={s * 0.9} viewBox="0 0 72 72">
        <defs>
          <linearGradient id="appgrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={C.primary} />
            <stop offset="100%" stopColor="#8B1E3F" />
          </linearGradient>
        </defs>
        <rect width="72" height="72" rx="16" fill="url(#appgrad)" />
        <rect x="14" y="14" width="44" height="44" rx="9" fill="#fff" opacity="0.15" />
        <rect x="20" y="20" width="32" height="32" rx="7" fill="#fff" opacity="0.9" />
        <rect x="28" y="28" width="16" height="16" rx="3" fill={C.primary} />
      </svg>
    ),
    "pattern": (
      <svg width={s} height={s} viewBox="0 0 80 80">
        <rect width="80" height="80" rx="6" fill={C.dark} />
        {[0, 20, 40, 60].flatMap((x) =>
          [0, 20, 40, 60].map((y) => (
            <g key={`${x}-${y}`}>
              <rect x={x + 4} y={y + 4} width="12" height="12" rx="2" fill={C.primary} opacity="0.28" />
              <circle cx={x + 16} cy={y + 16} r="2" fill={C.primary} opacity="0.5" />
            </g>
          ))
        )}
      </svg>
    ),
    "photo-guide": (
      <svg width={s * 1.6} height={s} viewBox="0 0 160 80">
        <rect width="160" height="80" rx="6" fill="#2A2A3E" />
        {([
          [6, 6, 66, 68],
          [78, 6, 76, 32],
          [78, 44, 76, 32],
        ] as [number, number, number, number][]).map(([x, y, w, h], i) => (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h} rx="4" fill={C.dark} />
            <circle cx={x + w / 2} cy={y + h / 2} r={Math.min(w, h) * 0.22} fill={C.primary} opacity="0.35" />
          </g>
        ))}
      </svg>
    ),
    // New asset types
    "icon-set-ui": (
      <svg width={s * 1.4} height={s} viewBox="0 0 140 80">
        <rect width="140" height="80" rx="6" fill="#F8F8FF" />
        {/* Row 1 */}
        <circle cx="28" cy="28" r="7" stroke={C.dark} strokeWidth="1.5" fill="none" />
        <path d="M32 32l4 4" stroke={C.dark} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M58 22h-8a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-8a2 2 0 00-2-2z" stroke={C.dark} strokeWidth="1.5" fill="none" />
        <path d="M88 24v8M84 28h8" stroke={C.dark} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M113 22l4 6-4 6M119 22l4 6-4 6" stroke={C.dark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* Row 2 */}
        <path d="M24 52h8M28 48v8" stroke={C.primary} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M52 52h12M58 46v12" stroke={C.primary} strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="86" cy="52" r="5" stroke={C.primary} strokeWidth="1.5" fill="none" />
        <path d="M83 52l2 2 4-4" stroke={C.primary} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="109" y="47" width="14" height="10" rx="2" stroke={C.primary} strokeWidth="1.5" fill="none" />
        <path d="M112 52h8" stroke={C.primary} strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    "icon-set-social": (
      <svg width={s * 1.4} height={s} viewBox="0 0 140 80">
        <rect width="140" height="80" rx="6" fill="#F8F8FF" />
        {/* Instagram */}
        <rect x="14" y="22" width="22" height="22" rx="6" stroke={C.primary} strokeWidth="1.5" fill="none" />
        <circle cx="25" cy="33" r="5" stroke={C.primary} strokeWidth="1.2" fill="none" />
        <circle cx="32.5" cy="25.5" r="1.5" fill={C.primary} />
        {/* Twitter X */}
        <path d="M48 22l14 22M62 22L48 44" stroke={C.dark} strokeWidth="1.8" strokeLinecap="round" />
        {/* LinkedIn */}
        <rect x="78" y="22" width="22" height="22" rx="4" stroke={C.accent} strokeWidth="1.5" fill="none" />
        <path d="M83 30v10M83 28v0" stroke={C.accent} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M87 34c0-2 5-2 5 0v6" stroke={C.accent} strokeWidth="1.5" strokeLinecap="round" fill="none" />
        {/* YouTube */}
        <rect x="108" y="24" width="22" height="18" rx="4" stroke="#CC0000" strokeWidth="1.5" fill="none" />
        <path d="M118 29l7 4-7 4V29z" fill="#CC0000" />
      </svg>
    ),
    "icon-arrows": (
      <svg width={s * 1.4} height={s} viewBox="0 0 140 80">
        <rect width="140" height="80" rx="6" fill="#F8F8FF" />
        <path d="M20 40h20M35 33l7 7-7 7" stroke={C.dark} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M75 40H55M60 33l-7 7 7 7" stroke={C.dark} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M95 50V30M88 37l7-7 7 7" stroke={C.dark} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M120 30v20M113 43l7 7 7-7" stroke={C.dark} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
    "illus-hero": (
      <svg width={s * 2} height={s} viewBox="0 0 200 80">
        <rect width="200" height="80" rx="6" fill={C.light} />
        <circle cx="150" cy="40" r="55" fill={C.primary} opacity="0.08" />
        <circle cx="160" cy="30" r="35" fill={C.accent} opacity="0.08" />
        <rect x="20" y="24" width="80" height="10" rx="5" fill={C.primary} opacity="0.7" />
        <rect x="20" y="40" width="60" height="6" rx="3" fill={C.dark} opacity="0.3" />
        <rect x="20" y="52" width="50" height="6" rx="3" fill={C.dark} opacity="0.2" />
        <rect x="130" y="20" width="50" height="40" rx="8" fill={C.primary} opacity="0.15" />
        <circle cx="155" cy="40" r="14" fill={C.primary} opacity="0.2" />
      </svg>
    ),
    "illus-empty": (
      <svg width={s * 1.4} height={s} viewBox="0 0 140 80">
        <rect width="140" height="80" rx="6" fill={C.light} />
        <circle cx="70" cy="34" r="20" fill={C.primary} opacity="0.12" />
        <rect x="50" y="20" width="40" height="28" rx="4" fill="none" stroke={C.primary} strokeWidth="1.5" strokeDasharray="4 2" />
        <path d="M60 34h20M70 24v20" stroke={C.primary} strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
        <rect x="30" y="60" width="80" height="6" rx="3" fill={C.dark} opacity="0.15" />
        <rect x="45" y="70" width="50" height="5" rx="2.5" fill={C.dark} opacity="0.1" />
      </svg>
    ),
    "illus-onboarding": (
      <svg width={s * 1.8} height={s} viewBox="0 0 180 80">
        <rect width="180" height="80" rx="6" fill={C.light} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${10 + i * 44}, 10)`}>
            <rect width="38" height="58" rx="6" fill={i === 0 ? C.primary : "#fff"} opacity={i === 0 ? 1 : 0.8} />
            {i !== 0 && <rect width="38" height="58" rx="6" stroke={C.primary} strokeWidth="1" fill="none" opacity="0.3" />}
            <circle cx="19" cy="22" r="10" fill={i === 0 ? "#fff" : C.primary} opacity={i === 0 ? 0.25 : 0.15} />
            <rect x="8" y="38" width="22" height="4" rx="2" fill={i === 0 ? "#fff" : C.dark} opacity={i === 0 ? 0.7 : 0.25} />
            <rect x="12" y="46" width="14" height="3" rx="1.5" fill={i === 0 ? "#fff" : C.dark} opacity={i === 0 ? 0.4 : 0.15} />
          </g>
        ))}
      </svg>
    ),
    "chart-bar": (
      <svg width={s * 1.6} height={s} viewBox="0 0 160 80">
        <rect width="160" height="80" rx="6" fill="#fff" />
        <line x1="20" y1="10" x2="20" y2="65" stroke="#eee" strokeWidth="1" />
        <line x1="20" y1="65" x2="150" y2="65" stroke="#eee" strokeWidth="1" />
        {[
          { x: 28, h: 40, c: C.primary },
          { x: 50, h: 55, c: C.primary },
          { x: 72, h: 30, c: C.primary },
          { x: 94, h: 48, c: C.accent },
          { x: 116, h: 36, c: C.accent },
          { x: 138, h: 52, c: C.primary },
        ].map(({ x, h, c }, i) => (
          <rect key={i} x={x} y={65 - h} width="16" height={h} rx="3" fill={c} opacity="0.8" />
        ))}
        {[20, 33, 46, 59].map((y) => (
          <line key={y} x1="18" y1={y} x2="150" y2={y} stroke="#eee" strokeWidth="0.5" />
        ))}
      </svg>
    ),
    "chart-line": (
      <svg width={s * 1.6} height={s} viewBox="0 0 160 80">
        <rect width="160" height="80" rx="6" fill="#fff" />
        <line x1="20" y1="10" x2="20" y2="65" stroke="#eee" strokeWidth="1" />
        <line x1="20" y1="65" x2="150" y2="65" stroke="#eee" strokeWidth="1" />
        {[20, 33, 46, 59].map((y) => (
          <line key={y} x1="20" y1={y} x2="150" y2={y} stroke="#f0f0f0" strokeWidth="1" />
        ))}
        <polyline
          points="28,55 50,40 72,48 94,28 116,35 138,20"
          fill="none"
          stroke={C.primary}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points="28,55 50,40 72,48 94,28 116,35 138,20"
          fill="url(#linegrad)"
          opacity="0.15"
        />
        <defs>
          <linearGradient id="linegrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={C.primary} />
            <stop offset="100%" stopColor={C.primary} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[28, 50, 72, 94, 116, 138].map((x, i) => {
          const ys = [55, 40, 48, 28, 35, 20];
          return <circle key={i} cx={x} cy={ys[i]} r="3" fill={C.primary} />;
        })}
        <polyline
          points="28,58 50,45 72,52 94,38 116,42 138,30"
          fill="none"
          stroke={C.accent}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="4 2"
        />
      </svg>
    ),
    "infographic": (
      <svg width={s * 1.2} height={s * 1.6} viewBox="0 0 120 130">
        <rect width="120" height="130" rx="6" fill={C.light} />
        <rect width="120" height="28" rx="6" fill={C.dark} />
        <rect x="0" y="22" width="120" height="6" fill={C.dark} />
        <rect x="10" y="8" width="55" height="8" rx="4" fill={C.primary} />
        <rect x="10" y="36" width="30" height="20" rx="4" fill={C.primary} opacity="0.8" />
        <text x="25" y="51" fontFamily="sans-serif" fontSize="12" fontWeight="700" fill="#fff" textAnchor="middle">87%</text>
        <rect x="46" y="36" width="30" height="20" rx="4" fill={C.accent} opacity="0.8" />
        <text x="61" y="51" fontFamily="sans-serif" fontSize="12" fontWeight="700" fill="#fff" textAnchor="middle">2.4x</text>
        <rect x="82" y="36" width="30" height="20" rx="4" fill="#27AE60" opacity="0.8" />
        <text x="97" y="51" fontFamily="sans-serif" fontSize="12" fontWeight="700" fill="#fff" textAnchor="middle">+12k</text>
        {[66, 78, 90, 102, 114].map((y) => (
          <rect key={y} x="10" y={y} width="100" height="4" rx="2" fill={C.dark} opacity="0.1" />
        ))}
        <rect x="10" y="66" width="60" height="4" rx="2" fill={C.primary} opacity="0.3" />
        <rect x="10" y="78" width="80" height="4" rx="2" fill={C.primary} opacity="0.3" />
      </svg>
    ),
  };

  const preview = previews[asset.preview];

  // If preview is an uploaded filename (has a file extension), render it directly
  const isUploadedFile = !preview && asset.preview && asset.preview.includes(".");
  const imageExts = ["png", "jpg", "jpeg", "gif", "webp", "svg", "avif"];
  const ext = asset.preview.split(".").pop()?.toLowerCase() ?? "";
  const isImage = imageExts.includes(ext);

  return (
    <div className="flex items-center justify-center w-full h-full">
      {preview ?? (
        isUploadedFile ? (
          isImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`/uploads/${asset.preview}`}
              alt={asset.name}
              style={{
                maxWidth: "100%",
                maxHeight: size === "lg" ? "200px" : "90px",
                objectFit: "contain",
                borderRadius: 6,
              }}
            />
          ) : (
            // Non-image file: show a file type badge
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
              }}
            >
              <svg width={s * 0.5} height={s * 0.6} viewBox="0 0 40 50" fill="none">
                <rect width="40" height="50" rx="6" fill="#f3f4f6" />
                <rect x="0" y="0" width="40" height="50" rx="6" stroke="#e5e7eb" strokeWidth="1" />
                <path d="M10 6h14l10 10v28H10V6z" fill="#fff" stroke="#e5e7eb" strokeWidth="1" />
                <path d="M24 6l10 10H24V6z" fill="#e5e7eb" />
                <rect x="12" y="22" width="16" height="2" rx="1" fill="#d1d5db" />
                <rect x="12" y="27" width="12" height="2" rx="1" fill="#d1d5db" />
                <rect x="12" y="32" width="14" height="2" rx="1" fill="#d1d5db" />
              </svg>
              <span style={{ fontSize: 11, fontWeight: 600, color: "#6b7280", letterSpacing: "0.05em" }}>
                {asset.fileType}
              </span>
            </div>
          )
        ) : (
          <svg
            width={s}
            height={s * 0.7}
            viewBox="0 0 100 70"
            style={{ borderRadius: 6 }}
          >
            <rect width="100" height="70" fill="#F0F0F0" rx="6" />
            <text
              x="50"
              y="40"
              textAnchor="middle"
              fill="#999"
              fontSize="13"
              fontFamily="sans-serif"
            >
              {asset.fileType}
            </text>
          </svg>
        )
      )}
    </div>
  );
}
