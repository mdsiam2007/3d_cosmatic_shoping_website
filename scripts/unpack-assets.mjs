// Binary assets ship as base64 text chunks (assets-b64/) because the GitHub
// connector push is UTF-8 text only. prebuild restores them into public/.
import fs from "node:fs";
import path from "node:path";
const dir = "assets-b64";
if (!fs.existsSync(dir)) process.exit(0);
let n = 0;
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".txt")).sort()) {
  for (const line of fs.readFileSync(path.join(dir, f), "utf8").split("\n")) {
    if (!line.trim()) continue;
    const tab = line.indexOf("\t");
    const rel = line.slice(0, tab);
    const dest = path.join("public", rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, Buffer.from(line.slice(tab + 1), "base64"));
    n++;
  }
}
console.log(`unpacked ${n} binary assets into public/`);
