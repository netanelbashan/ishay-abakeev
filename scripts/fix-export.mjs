// Next on Windows writes prefetch files as "__next.a/b/__PAGE__.txt", but the browser asks for "__next.a.b.__PAGE__.txt".
// Flatten them after the export. On other systems there is nothing to do.
import { readdirSync, renameSync, rmSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";

const all = readdirSync("out", { recursive: true, withFileTypes: true });
const dirs = all.filter((d) => d.isDirectory() && d.name.startsWith("__next.")).map((d) => join(d.parentPath, d.name));
let moved = 0;
for (const dir of dirs) {
  for (const f of readdirSync(dir, { recursive: true, withFileTypes: true }).filter((x) => x.isFile())) {
    const from = join(f.parentPath, f.name);
    renameSync(from, join(dirname(dir), relative(dirname(dir), from).split(sep).join(".")));
    moved++;
  }
  rmSync(dir, { recursive: true });
}
console.log(`fix-export: ${moved} files`);
