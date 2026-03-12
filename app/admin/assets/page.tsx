import fs from "fs";
import path from "path";
import Link from "next/link";
import type { Asset } from "@/lib/assets";
import AssetsTable from "./AssetsTable";

const MANIFEST_PATH = path.join(process.cwd(), "public", "manifest.json");

function readAssets(): Asset[] {
  try {
    const raw = fs.readFileSync(MANIFEST_PATH, "utf-8");
    return JSON.parse(raw).assets ?? [];
  } catch {
    return [];
  }
}

export default function AssetsPage() {
  const assets = readAssets();

  return (
    <div style={{ padding: "32px 32px", maxWidth: "1100px" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "24px",
        }}
      >
        <div>
          <h1 style={{ fontSize: "22px", fontWeight: 700, color: "#111827", margin: "0 0 4px 0" }}>
            Assets
          </h1>
          <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>
            {assets.length} assets in your library.
          </p>
        </div>
        <Link
          href="/admin/assets/new"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            background: "#e94560",
            color: "#fff",
            padding: "9px 18px",
            borderRadius: "10px",
            fontSize: "13px",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 1v12M1 7h12" strokeLinecap="round" />
          </svg>
          Add Asset
        </Link>
      </div>

      <AssetsTable assets={assets} />
    </div>
  );
}
