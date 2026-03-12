"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Asset } from "@/lib/assets";
import { TYPE_META } from "@/lib/assets";

export default function AssetsTable({ assets: initialAssets }: { assets: Asset[] }) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const [bulkConfirm, setBulkConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const filtered = useMemo(() => {
    if (!search.trim()) return initialAssets;
    const q = search.toLowerCase();
    return initialAssets.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.type.toLowerCase().includes(q) ||
        a.fileType.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [initialAssets, search]);

  function toggleSelect(id: number) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAll() {
    if (selected.size === filtered.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(filtered.map((a) => a.id)));
    }
  }

  async function deleteSingle(id: number) {
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/assets/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      setDeleteConfirm(null);
      router.refresh();
    } catch {
      alert("Failed to delete asset.");
    } finally {
      setDeleting(false);
    }
  }

  async function deleteBulk() {
    setDeleting(true);
    try {
      await Promise.all(
        Array.from(selected).map((id) => fetch(`/api/admin/assets/${id}`, { method: "DELETE" }))
      );
      setSelected(new Set());
      setBulkConfirm(false);
      router.refresh();
    } catch {
      alert("Failed to delete some assets.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div>
      {/* Search + bulk actions bar */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          marginBottom: "16px",
          alignItems: "center",
        }}
      >
        <div style={{ position: "relative", flex: 1, maxWidth: "360px" }}>
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="#9ca3af"
            strokeWidth="1.5"
            style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)" }}
          >
            <circle cx="6" cy="6" r="4.5" />
            <path d="M9.5 9.5L13 13" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            placeholder="Search assets…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              paddingLeft: "32px",
              paddingRight: "12px",
              paddingTop: "9px",
              paddingBottom: "9px",
              border: "1px solid #e5e7eb",
              borderRadius: "10px",
              fontSize: "13px",
              color: "#111827",
              background: "#fff",
              outline: "none",
              boxSizing: "border-box",
              fontFamily: "inherit",
            }}
          />
        </div>

        {selected.size > 0 && (
          <>
            <span style={{ fontSize: "13px", color: "#6b7280" }}>
              {selected.size} selected
            </span>
            {bulkConfirm ? (
              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  onClick={deleteBulk}
                  disabled={deleting}
                  style={{
                    background: "#ef4444",
                    color: "#fff",
                    border: "none",
                    borderRadius: "8px",
                    padding: "7px 14px",
                    fontSize: "13px",
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  {deleting ? "Deleting…" : `Delete ${selected.size}`}
                </button>
                <button
                  onClick={() => setBulkConfirm(false)}
                  style={{
                    background: "#fff",
                    color: "#374151",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                    padding: "7px 14px",
                    fontSize: "13px",
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setBulkConfirm(true)}
                style={{
                  background: "#fef2f4",
                  color: "#b21d38",
                  border: "1px solid #f4a9b8",
                  borderRadius: "8px",
                  padding: "7px 14px",
                  fontSize: "13px",
                  fontWeight: 500,
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                Delete selected
              </button>
            )}
          </>
        )}
      </div>

      {/* Table */}
      <div
        style={{
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: "16px",
          overflow: "hidden",
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f9fafb" }}>
              <th style={{ padding: "10px 16px", width: "40px" }}>
                <input
                  type="checkbox"
                  checked={filtered.length > 0 && selected.size === filtered.length}
                  onChange={toggleAll}
                  style={{ cursor: "pointer" }}
                />
              </th>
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
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  style={{
                    padding: "40px 16px",
                    textAlign: "center",
                    fontSize: "14px",
                    color: "#9ca3af",
                  }}
                >
                  No assets found.
                </td>
              </tr>
            ) : (
              filtered.map((asset, i) => {
                const meta = TYPE_META[asset.type] ?? TYPE_META.all;
                return (
                  <tr
                    key={asset.id}
                    style={{
                      borderBottom: i < filtered.length - 1 ? "1px solid #f3f4f6" : "none",
                      background: selected.has(asset.id) ? "#fef9ff" : "transparent",
                    }}
                  >
                    <td style={{ padding: "10px 16px" }}>
                      <input
                        type="checkbox"
                        checked={selected.has(asset.id)}
                        onChange={() => toggleSelect(asset.id)}
                        style={{ cursor: "pointer" }}
                      />
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <div style={{ fontSize: "13px", fontWeight: 500, color: "#111827" }}>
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
                      <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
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
                            whiteSpace: "nowrap",
                          }}
                        >
                          Edit
                        </Link>
                        {deleteConfirm === asset.id ? (
                          <div style={{ display: "flex", gap: "4px" }}>
                            <button
                              onClick={() => deleteSingle(asset.id)}
                              disabled={deleting}
                              style={{
                                fontSize: "12px",
                                color: "#fff",
                                background: "#ef4444",
                                border: "none",
                                borderRadius: "6px",
                                padding: "4px 10px",
                                cursor: "pointer",
                                fontFamily: "inherit",
                                fontWeight: 600,
                              }}
                            >
                              Confirm
                            </button>
                            <button
                              onClick={() => setDeleteConfirm(null)}
                              style={{
                                fontSize: "12px",
                                color: "#374151",
                                background: "#fff",
                                border: "1px solid #e5e7eb",
                                borderRadius: "6px",
                                padding: "4px 10px",
                                cursor: "pointer",
                                fontFamily: "inherit",
                              }}
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setDeleteConfirm(asset.id)}
                            style={{
                              fontSize: "12px",
                              color: "#b21d38",
                              background: "transparent",
                              border: "1px solid #f4a9b8",
                              borderRadius: "6px",
                              padding: "4px 10px",
                              cursor: "pointer",
                              fontFamily: "inherit",
                              whiteSpace: "nowrap",
                            }}
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
