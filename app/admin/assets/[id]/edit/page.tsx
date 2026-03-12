import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import type { Asset } from "@/lib/assets";
import AssetForm from "../../AssetForm";

const MANIFEST_PATH = path.join(process.cwd(), "public", "manifest.json");

function readAssets(): Asset[] {
  try {
    const raw = fs.readFileSync(MANIFEST_PATH, "utf-8");
    return JSON.parse(raw).assets ?? [];
  } catch {
    return [];
  }
}

export default function EditAssetPage({ params }: { params: { id: string } }) {
  const id = parseInt(params.id, 10);
  const assets = readAssets();
  const asset = assets.find((a) => a.id === id);

  if (!asset) notFound();

  return (
    <div style={{ padding: "32px 32px", maxWidth: "760px" }}>
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ fontSize: "22px", fontWeight: 700, color: "#111827", margin: "0 0 4px 0" }}>
          Edit Asset
        </h1>
        <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>
          Update the details for <strong>{asset.name}</strong>.
        </p>
      </div>
      <AssetForm asset={asset} />
    </div>
  );
}
