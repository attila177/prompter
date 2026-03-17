import fg from "fast-glob";
import fs from "fs";
import path from "path";

export async function loadFiles(patterns: string[], ignore: string[]) {
  const cwd = process.cwd();

  const files = await fg(patterns, {
    cwd,
    ignore,
    onlyFiles: true,
    dot: true,
    absolute: false, // ✅ important
    followSymbolicLinks: false,
  });

  /*
  const hardFilter = ignore
    .filter((i) => i.startsWith("**") && i.endsWith("**"))
    .map((i) => i.replace("**", ""));

  // 🔥 HARD FILTER (guaranteed safety)
  const safeFiles = files.filter(
    (f) => !hardFilter.some((hf) => f.includes(hf)),
  );
  */

  console.log("trying to load files:", files);

  return files
    .map((file) => {
      const fullPath = path.join(cwd, file);
      try {
        const content = fs.readFileSync(fullPath, "utf-8");
        return `\n\n--- FILE: ${file} ---\n${content}`;
      } catch {
        return "";
      }
    })
    .join("\n");
}