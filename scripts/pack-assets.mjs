// Pack public/** binary files into assets-b64/chunk-*.txt (path<TAB>base64).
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
const flush = () => { if (chunk.length) fs.writeFileSync(`${out}/chunk-${String(idx++).padStart(2, "0")}.txt`, chunk.join("\n") + "\n"); chunk = []; size = 0; };
for (const f of files.sort()) {
  const rel = path.relative("public", f);
  const line = rel + "\t" + fs.readFileSync(f).toString("base64");
  if (size + line.length > 900_000) flush();
  chunk.push(line); size += line.length;
}
flush();
console.log(`packed ${files.length} files into ${idx} chunks`);
