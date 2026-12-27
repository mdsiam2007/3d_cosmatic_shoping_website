// Binary assets ship as base64 text chunks (assets-b64/) because the GitHub
// connector push is UTF-8 text only. prebuild restores them into public/.
// Line format: path<TAB>offset<TAB>base64-segment (legacy path<TAB>base64 also read).
import fs from "node:fs";
import path from "node:path";
const dir = "assets-b64";
if (!fs.existsSync(dir)) process.exit(0);
const parts = new Map();
const manifestPath = path.join(dir, "manifest.json");
const chunkFiles = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, "utf8")).chunks
  : fs.readdirSync(dir).filter((x) => x.endsWith(".txt")).sort();
for (const f of chunkFiles) {
  for (const line of fs.readFileSync(path.join(dir, f), "utf8").split("\n")) {
    if (!line.trim()) continue;
    const seg = line.split("\t");
    const rel = seg[0];
    const off = seg.length > 2 ? Number(seg[1]) : 0;
    const data = seg.length > 2 ? seg[2] : seg[1];
    if (!parts.has(rel)) parts.set(rel, []);
    parts.get(rel).push([off, data]);
  }
}
for (const [rel, segs] of parts) {
  const dest = path.join("public", rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, Buffer.from(segs.sort((a, b) => a[0] - b[0]).map((s) => s[1]).join(""), "base64"));
}
for (const stale of ["assets/site/founder.webp","assets/site/bridal.webp","assets/site/outlet.webp","assets/site/bouquet.webp"]) {
  fs.rmSync(path.join("public", stale), { force: true });
}
console.log(`unpacked ${parts.size} binary assets into public/`);
