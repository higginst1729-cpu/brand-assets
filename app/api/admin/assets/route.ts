import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import fs from "fs";
import path from "path";

const MANIFEST_PATH = path.join(process.cwd(), "public", "manifest.json");

function requireAuth(): boolean {
  const cookieStore = cookies();
  return cookieStore.get("admin-auth")?.value === "1";
}

function readManifest() {
  const raw = fs.readFileSync(MANIFEST_PATH, "utf-8");
  return JSON.parse(raw);
}

function writeManifest(data: object) {
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(data, null, 2), "utf-8");
}

export async function GET() {
  if (!requireAuth()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const manifest = readManifest();
  return NextResponse.json(manifest);
}

export async function POST(req: NextRequest) {
  if (!requireAuth()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const manifest = readManifest();

  const maxId: number = manifest.assets.reduce(
    (max: number, a: { id: number }) => (a.id > max ? a.id : max),
    0
  );

  const newAsset = {
    id: maxId + 1,
    name: body.name ?? "Untitled",
    type: body.type ?? "logo",
    tags: body.tags ?? [],
    colors: body.colors ?? [],
    preview: body.preview ?? "",
    fileType: body.fileType ?? "SVG",
    size: body.size ?? "0KB",
    date: body.date ?? new Date().toISOString().split("T")[0],
    description: body.description ?? "",
  };

  manifest.assets.push(newAsset);
  writeManifest(manifest);

  return NextResponse.json(newAsset, { status: 201 });
}
