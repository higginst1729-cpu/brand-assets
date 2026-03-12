import fs from "fs";
import path from "path";
import Link from "next/link";
import type { Asset } from "@/lib/assets";
import { TYPE_META } from "@/lib/assets";

const MANIFEST_PATH = path.join(process.cwd(), "public", "manifest.json");

function readAssets(): Asset[] {
  try {
    const raw = fs.readFileSync(MANIFEST_PATH, "utf-8");
    return JSON.parse(raw).assets ?? [];
  } catch {
    return [];
  }
}

export default function AdminDashboard() {
  const assets = readAssets();

  const typeCount = new Set(assets.map((a) => a.type)).size;
  const formatCount = new Set(assets.map((a) => a.fileType)).size;

  const recent = [...assets]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 10);

  return (
    <div style={{ padding: "32px 32px", maxWidth: "1100px" }}>
      {/* Page header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "28px",
        }}
      >
        <div>
          <h1 style={{ fontSize: "22px", fontWeight: 700, color: "#111827", margin: "0 0 4px 0" }}>
            Dashboard
          </h1>
          <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>
            Overview of your brand asset library.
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

      {/* Stats row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "16px",
          marginBottom: "28px",
        }}
      >
        <StatCard label="Total Assets" value={assets.length} color="#e94560" />
        <StatCard label="Asset Types" value={typeCount} color="#7c3aed" />
        <StatCard label="File Formats" value={formatCount} color="#0891b2" />
      </div>

      {/* Recent assets */}
      <div
        style={{
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: "16px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "16px 20px",
            borderBottom: "1px solid #f3f4f6",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <h2 style={{ fontSize: "15px", fontWeight: 600, color: "#111827", margin: 0 }}>
            Recent Assets
          </h2>
          <Link
            href="/admin/assets"
            style={{ fontSize: "13px", color: "#e94560", textDecoration: "none", fontWeight: 500 }}
          >
            View all →
          </Link>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f9fafb" }}>
              {["Name", "Type", "Format", "Size", "Date", "Actions"].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "10px 16px",
                    textAlign: "left",
                    fontSize: "11px",
                    fontWeight: 600,
                    color: "#6b7280",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    borderBottom: "1px solid #f3f4f6",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recent.map((asset, i) => (
              <tr
                key={asset.id}
                style={{
                  borderBottom: i < recent.length - 1 ? "1px solid #f3f4f6" : "none",
                }}
              >
                <td style={{ padding: "12px 16px" }}>
                  <div style={{ fontSize: "14px", fontWeight: 500, color: "#111827" }}>
                    {asset.name}
                  </div>
                  {asset.tags.length > 0 && (
                    <div style={{ fontSize: "11px", color: "#9ca3af", marginTop: "2px" }}>
                      {asset.tags.slice(0, 3).join(", ")}
                      {asset.tags.length > 3 ? " …" : ""}
                    </div>
                  )}
                </td>
                <td style={{ padding: "12px 16px" }}>
                  <TypeBadge type={asset.type} />
                </td>
                <td style={{ padding: "12px 16px", fontSize: "13px", color: "#6b7280" }}>
                  {asset.fileType}
                </td>
                <td style={{ padding: "12px 16px", fontSize: "13px", color: "#6b7280" }}>
                  {asset.size}
                </td>
                <td style={{ padding: "12px 16px", fontSize: "13px", color: "#6b7280" }}>
                  {asset.date}
                </td>
                <td style={{ padding: "12px 16px" }}>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <Link
                      href={`/admin/assets/${asset.id}/edit`}
                      style={{
                        fontSize: "12px",
                        color: "#374151",
                        textDecoration: "none",
                        border: "1px solid #e5e7eb",
                        borderRadius: "6px",
                        padding: "4px 10px",
                        fontWeight: 500,
                      }}
                    >
                      Edit
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: "16px",
        padding: "20px 24px",
      }}
    >
      <div style={{ fontSize: "28px", fontWeight: 700, color, lineHeight: 1.1 }}>
        {value}
      </div>
      <div style={{ fontSize: "13px", color: "#6b7280", marginTop: "4px" }}>{label}</div>
    </div>
  );
}

function TypeBadge({ type }: { type: string }) {
  const meta = TYPE_META[type as keyof typeof TYPE_META] ?? TYPE_META.all;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "5px",
        background: "#f3f4f6",
        borderRadius: "999px",
        padding: "2px 8px",
        fontSize: "11px",
        fontWeight: 500,
        color: "#374151",
        textTransform: "capitalize",
      }}
    >
      <span
        style={{
          width: "6px",
          height: "6px",
          borderRadius: "50%",
          background: meta.dot,
          flexShrink: 0,
        }}
      />
      {meta.label}
    </span>
  );
}
