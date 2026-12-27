// Pack public/** binary files into assets-b64/chunk-*.txt.
// Format per line: path<TAB>offset<TAB>base64-segment (60k max, connector-safe).
import fs from "node:fs";
import path from "node:path";
const out = "assets-b64";
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p); else files.push(p);
  }
})("public");
let chunk = [], size = 0, idx = 0;
const flush = () => { if (chunk.length) fs.writeFileSync(`${out}/chunk-${String(idx++).padStart(3, "0")}.txt`, chunk.join("\n") + "\n"); chunk = []; size = 0; };
for (const f of files.sort()) {
  const rel = path.relative("public", f);
  const b64 = fs.readFileSync(f).toString("base64");
  for (let off = 0; off < Math.max(b64.length, 1); off += 60000) {
    const line = rel + "\t" + off + "\t" + b64.slice(off, off + 60000);
    if (size + line.length > 100_000) flush();
    chunk.push(line); size += line.length;
  }
}
flush();
fs.writeFileSync(path.join(out,"manifest.json"),JSON.stringify({chunks:Array.from({length:idx},(_,i)=>`chunk-${String(i).padStart(3,"0")}.txt`),files:files.map(f=>path.relative("public",f)).sort()},null,2)+"\n");
console.log(`packed ${files.length} files into ${idx} chunks`);
