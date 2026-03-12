"use client";

import { useState, useRef, FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { Asset, AssetType } from "@/lib/assets";
import { ALL_TYPES, TYPE_META } from "@/lib/assets";

const ASSET_TYPES = ALL_TYPES.filter((t) => t !== "all") as AssetType[];

interface AssetFormProps {
  asset?: Asset;
}

function currentMonth() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "9px 12px",
  border: "1px solid #e5e7eb",
  borderRadius: "10px",
  fontSize: "14px",
  color: "#111827",
  background: "#fff",
  outline: "none",
  boxSizing: "border-box",
  fontFamily: "inherit",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "13px",
  fontWeight: 500,
  color: "#374151",
  marginBottom: "6px",
};

export default function AssetForm({ asset }: AssetFormProps) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(asset?.name ?? "");
  const [type, setType] = useState<AssetType>(asset?.type ?? "logo");
  const [description, setDescription] = useState(asset?.description ?? "");
  const [preview, setPreview] = useState(asset?.preview ?? "");
  const [tags, setTags] = useState(asset?.tags.join(", ") ?? "");
  const [colors, setColors] = useState<string[]>(asset?.colors ?? []);
  const [date, setDate] = useState(asset?.date ?? currentMonth());
  const [fileType, setFileType] = useState(asset?.fileType ?? "");
  const [size, setSize] = useState(asset?.size ?? "");

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [uploadedFile, setUploadedFile] = useState<string>("");

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();
      setFileType(data.fileType);
      setSize(data.size);
      setUploadedFile(data.fileName);
      if (!preview) setPreview(data.fileName);
    } catch {
      setError("File upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  function addColor() {
    setColors((prev) => [...prev, "#000000"]);
  }

  function updateColor(i: number, val: string) {
    setColors((prev) => prev.map((c, idx) => (idx === i ? val : c)));
  }

  function removeColor(i: number) {
    setColors((prev) => prev.filter((_, idx) => idx !== i));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      name,
      type,
      description,
      preview,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      colors: colors.filter(Boolean),
      date,
      fileType,
      size,
    };

    try {
      const url = asset ? `/api/admin/assets/${asset.id}` : "/api/admin/assets";
      const method = asset ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error();
      router.push("/admin/assets");
      router.refresh();
    } catch {
      setError("Failed to save asset. Please try again.");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: "680px" }}>
      {error && (
        <div
          style={{
            background: "#fef2f4",
            border: "1px solid #f4a9b8",
            borderRadius: "10px",
            padding: "12px 16px",
            fontSize: "13px",
            color: "#b21d38",
            marginBottom: "20px",
          }}
        >
          {error}
        </div>
      )}

      {/* Card: Basic Info */}
      <div
        style={{
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: "16px",
          padding: "24px",
          marginBottom: "16px",
        }}
      >
        <h2 style={{ fontSize: "14px", fontWeight: 600, color: "#374151", margin: "0 0 16px 0" }}>
          Basic Information
        </h2>
        <div style={{ display: "grid", gap: "16px" }}>
          <div>
            <label style={labelStyle}>Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Asset name"
              style={inputStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>Type *</label>
            <select
              required
              value={type}
              onChange={(e) => setType(e.target.value as AssetType)}
              style={inputStyle}
            >
              {ASSET_TYPES.map((t) => (
                <option key={t} value={t}>
                  {TYPE_META[t].label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={labelStyle}>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief description of this asset…"
              rows={3}
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <label style={labelStyle}>Preview Key</label>
              <input
                type="text"
                value={preview}
                onChange={(e) => setPreview(e.target.value)}
                placeholder="e.g. logo-horizontal"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Date (YYYY-MM)</label>
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="2024-01"
                pattern="\d{4}-\d{2}"
                style={inputStyle}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Card: File */}
      <div
        style={{
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: "16px",
          padding: "24px",
          marginBottom: "16px",
        }}
      >
        <h2 style={{ fontSize: "14px", fontWeight: 600, color: "#374151", margin: "0 0 16px 0" }}>
          File
        </h2>
        <div style={{ display: "grid", gap: "16px" }}>
          <div>
            <label style={labelStyle}>Upload File</label>
            <div
              onClick={() => fileRef.current?.click()}
              style={{
                border: "2px dashed #e5e7eb",
                borderRadius: "10px",
                padding: "20px",
                textAlign: "center",
                cursor: "pointer",
                background: "#fafafa",
              }}
            >
              <input
                ref={fileRef}
                type="file"
                onChange={handleFileChange}
                style={{ display: "none" }}
              />
              {uploading ? (
                <p style={{ fontSize: "13px", color: "#6b7280", margin: 0 }}>Uploading…</p>
              ) : uploadedFile ? (
                <p style={{ fontSize: "13px", color: "#16a34a", margin: 0 }}>
                  Uploaded: {uploadedFile}
                </p>
              ) : (
                <p style={{ fontSize: "13px", color: "#9ca3af", margin: 0 }}>
                  Click to browse or drop a file here
                </p>
              )}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <label style={labelStyle}>File Type</label>
              <input
                type="text"
                value={fileType}
                onChange={(e) => setFileType(e.target.value)}
                placeholder="SVG, PNG, PDF…"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>File Size</label>
              <input
                type="text"
                value={size}
                onChange={(e) => setSize(e.target.value)}
                placeholder="24KB"
                style={inputStyle}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Card: Tags & Colors */}
      <div
        style={{
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: "16px",
          padding: "24px",
          marginBottom: "24px",
        }}
      >
        <h2 style={{ fontSize: "14px", fontWeight: 600, color: "#374151", margin: "0 0 16px 0" }}>
          Tags & Colors
        </h2>
        <div style={{ display: "grid", gap: "16px" }}>
          <div>
            <label style={labelStyle}>Tags (comma-separated)</label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="logo, brand, horizontal"
              style={inputStyle}
            />
          </div>

          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "10px",
              }}
            >
              <label style={{ ...labelStyle, margin: 0 }}>Colors</label>
              <button
                type="button"
                onClick={addColor}
                style={{
                  fontSize: "12px",
                  color: "#e94560",
                  background: "transparent",
                  border: "1px solid #fce7eb",
                  borderRadius: "6px",
                  padding: "4px 10px",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  fontWeight: 500,
                }}
              >
                + Add colour
              </button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {colors.map((color, i) => (
                <div key={i} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => updateColor(i, e.target.value)}
                    style={{
                      width: "36px",
                      height: "36px",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                      padding: "2px",
                      cursor: "pointer",
                      background: "#fff",
                    }}
                  />
                  <input
                    type="text"
                    value={color}
                    onChange={(e) => updateColor(i, e.target.value)}
                    placeholder="#000000"
                    style={{ ...inputStyle, flex: 1 }}
                  />
                  <button
                    type="button"
                    onClick={() => removeColor(i)}
                    style={{
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      color: "#9ca3af",
                      padding: "4px",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M1 1l12 12M13 1L1 13" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              ))}
              {colors.length === 0 && (
                <p style={{ fontSize: "13px", color: "#9ca3af", margin: 0 }}>
                  No colours added yet.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
        <button
          type="submit"
          disabled={saving || uploading}
          style={{
            background: "#e94560",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            padding: "10px 24px",
            fontSize: "14px",
            fontWeight: 600,
            cursor: saving || uploading ? "not-allowed" : "pointer",
            opacity: saving || uploading ? 0.6 : 1,
            fontFamily: "inherit",
          }}
        >
          {saving ? "Saving…" : asset ? "Save Changes" : "Create Asset"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/assets")}
          style={{
            background: "#fff",
            color: "#374151",
            border: "1px solid #e5e7eb",
            borderRadius: "10px",
            padding: "10px 24px",
            fontSize: "14px",
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
