"use client";

import manifest from "@/public/manifest.json";
import type { Asset } from "@/lib/assets";
import Header from "@/components/Header";

const ALL_ASSETS: Asset[] = manifest.assets as Asset[];

export default function HeaderPreview() {
  return (
    <div className="bg-white">
      <Header assets={ALL_ASSETS} />
    </div>
  );
}
