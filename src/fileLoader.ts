import fg from "fast-glob";
import fs from "fs";
import path from "path";

export async function loadFiles(patterns: string[]): Promise<string> {
  const files = await fg(patterns, { dot: true });

  const contents: string[] = [];

  for (const file of files) {
    try {
      const fullPath = path.resolve(file);
      const content = fs.readFileSync(fullPath, "utf-8");
      contents.push(`\n\n--- FILE: ${file} ---\n${content}`);
    } catch (err) {
      console.warn(`Failed to read file: ${file}`);
    }
  }

  return contents.join("\n");
}
