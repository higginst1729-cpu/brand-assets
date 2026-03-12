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

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!requireAuth()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = parseInt(params.id, 10);
  const manifest = readManifest();
  const asset = manifest.assets.find((a: { id: number }) => a.id === id);

  if (!asset) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(asset);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!requireAuth()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = parseInt(params.id, 10);
  const body = await req.json();
  const manifest = readManifest();

  const index = manifest.assets.findIndex((a: { id: number }) => a.id === id);
  if (index === -1) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  manifest.assets[index] = {
    ...manifest.assets[index],
    name: body.name ?? manifest.assets[index].name,
    type: body.type ?? manifest.assets[index].type,
    tags: body.tags ?? manifest.assets[index].tags,
    colors: body.colors ?? manifest.assets[index].colors,
    preview: body.preview ?? manifest.assets[index].preview,
    fileType: body.fileType ?? manifest.assets[index].fileType,
    size: body.size ?? manifest.assets[index].size,
    date: body.date ?? manifest.assets[index].date,
    description: body.description ?? manifest.assets[index].description,
  };

  writeManifest(manifest);

  return NextResponse.json(manifest.assets[index]);
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!requireAuth()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = parseInt(params.id, 10);
  const manifest = readManifest();

  const index = manifest.assets.findIndex((a: { id: number }) => a.id === id);
  if (index === -1) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  manifest.assets.splice(index, 1);
  writeManifest(manifest);

  return NextResponse.json({ ok: true });
}
