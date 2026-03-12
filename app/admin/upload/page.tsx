"use client";

import { useState, useRef, DragEvent, FormEvent } from "react";
import Link from "next/link";
import type { AssetType } from "@/lib/assets";
import { ALL_TYPES, TYPE_META } from "@/lib/assets";

const ASSET_TYPES = ALL_TYPES.filter((t) => t !== "all") as AssetType[];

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

export default function UploadPage() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const [name, setName] = useState("");
  const [type, setType] = useState<AssetType>("logo");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [colors, setColors] = useState<string[]>([]);

  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [successId, setSuccessId] = useState<number | null>(null);

  function handleDragOver(e: DragEvent) {
    e.preventDefault();
    setDragging(true);
  }

  function handleDragLeave() {
    setDragging(false);
  }

  function handleDrop(e: DragEvent) {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) setFileAndName(dropped);
  }

  function handleFileInput(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];
    if (selected) setFileAndName(selected);
  }

  function setFileAndName(f: File) {
    setFile(f);
    const baseName = f.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " ");
    setName(baseName);
  }

  function formatFileSize(bytes: number): string {
    if (bytes < 1024) return `${bytes}B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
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
    if (!file) {
      setError("Please select a file to upload.");
      return;
    }

    setUploading(true);
    setError("");

    try {
      // Step 1: upload the file
      const formData = new FormData();
      formData.append("file", file);
      const uploadRes = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      if (!uploadRes.ok) throw new Error("Upload failed");
      const uploadData = await uploadRes.json();

      // Step 2: save the asset
      const payload = {
        name,
        type,
        description,
        preview: uploadData.fileName,
        tags: tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        colors: colors.filter(Boolean),
        date: currentMonth(),
        fileType: uploadData.fileType,
        size: uploadData.size,
      };

      const saveRes = await fetch("/api/admin/assets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!saveRes.ok) throw new Error("Save failed");
      const saved = await saveRes.json();
      setSuccessId(saved.id);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  if (successId !== null) {
    return (
      <div style={{ padding: "32px 32px", maxWidth: "680px" }}>
        <div
          style={{
            background: "#f0fdf4",
            border: "1px solid #86efac",
            borderRadius: "16px",
            padding: "32px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              background: "#16a34a",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 16px",
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#14532d", margin: "0 0 8px 0" }}>
            Asset uploaded successfully!
          </h2>
          <p style={{ fontSize: "14px", color: "#166534", margin: "0 0 20px 0" }}>
            Your asset has been saved to the library.
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
            <Link
              href={`/admin/assets/${successId}/edit`}
              style={{
                background: "#16a34a",
                color: "#fff",
                padding: "9px 18px",
                borderRadius: "10px",
                fontSize: "13px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              View asset
            </Link>
            <button
              onClick={() => {
                setSuccessId(null);
                setFile(null);
                setName("");
                setType("logo");
                setDescription("");
                setTags("");
                setColors([]);
              }}
              style={{
                background: "#fff",
                color: "#374151",
                border: "1px solid #e5e7eb",
                borderRadius: "10px",
                padding: "9px 18px",
                fontSize: "13px",
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              Upload another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "32px 32px", maxWidth: "680px" }}>
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ fontSize: "22px", fontWeight: 700, color: "#111827", margin: "0 0 4px 0" }}>
          Quick Upload
        </h1>
        <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>
          Upload a file and save it as a new brand asset in one step.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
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

        {/* Drop zone */}
        <div
          style={{
            background: "#fff",
            border: "1px solid #e5e7eb",
            borderRadius: "16px",
            padding: "24px",
            marginBottom: "16px",
          }}
        >
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileRef.current?.click()}
            style={{
              border: `2px dashed ${dragging ? "#e94560" : "#e5e7eb"}`,
              borderRadius: "12px",
              padding: "40px 20px",
              textAlign: "center",
              cursor: "pointer",
              background: dragging ? "#fef2f4" : "#fafafa",
              transition: "all 0.15s",
            }}
          >
            <input
              ref={fileRef}
              type="file"
              onChange={handleFileInput}
              style={{ display: "none" }}
            />
            {file ? (
              <div>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    background: "#f0fdf4",
                    borderRadius: "10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 12px",
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#16a34a" strokeWidth="1.5">
                    <path d="M3 10h14M10 3l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p style={{ fontSize: "14px", fontWeight: 600, color: "#111827", margin: "0 0 4px 0" }}>
                  {file.name}
                </p>
                <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
                  {formatFileSize(file.size)} · {file.type || "Unknown type"}
                </p>
              </div>
            ) : (
              <div>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    background: "#f3f4f6",
                    borderRadius: "10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 12px",
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#9ca3af" strokeWidth="1.5">
                    <path d="M10 13V4M10 4L7 7M10 4l3 3" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M3 14v2a1 1 0 001 1h12a1 1 0 001-1v-2" strokeLinecap="round" />
                  </svg>
                </div>
                <p style={{ fontSize: "14px", fontWeight: 500, color: "#374151", margin: "0 0 4px 0" }}>
                  Drag & drop or click to browse
                </p>
                <p style={{ fontSize: "12px", color: "#9ca3af", margin: 0 }}>
                  SVG, PNG, JPG, PDF, AI, and more
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Asset details */}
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
            Asset Details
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
                placeholder="Brief description…"
                rows={2}
                style={{ ...inputStyle, resize: "vertical" }}
              />
            </div>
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

        <button
          type="submit"
          disabled={uploading || !file}
          style={{
            background: "#e94560",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            padding: "11px 28px",
            fontSize: "14px",
            fontWeight: 600,
            cursor: uploading || !file ? "not-allowed" : "pointer",
            opacity: uploading || !file ? 0.6 : 1,
            fontFamily: "inherit",
          }}
        >
          {uploading ? "Uploading & saving…" : "Upload & Save"}
        </button>
      </form>
    </div>
  );
}
