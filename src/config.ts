import fs from "fs";
import path from "path";
import os from "os";

export interface PrompterConfig {
  targetUrl: string;
  model: string;
  systemPromptFiles: string[];
  userPromptFiles: string[];
  ignorePatterns: string[];
}

const DEFAULT_CONFIG: PrompterConfig = {
  targetUrl: "http://localhost:11434/v1",
  model: "gpt-oss:20b",
  systemPromptFiles: ["agents.md", `**${path.sep}*.md`],
  userPromptFiles: [],
  ignorePatterns: [
    `node_modules${path.sep}**`,
    `.git${path.sep}**`,
    `dist${path.sep}**`,
    `build${path.sep}**`,
  ],
};

function loadConfigFile(filePath: string): PrompterConfig | null {
  if (fs.existsSync(filePath)) {
    return JSON.parse(fs.readFileSync(filePath, "utf-8"));
  }
  return null;
}

export function getConfig(): PrompterConfig {
  const localPath = path.resolve(process.cwd(), ".prompter.json");
  const globalPath = path.join(os.homedir(), ".prompter.json");

  const local = loadConfigFile(localPath);
  if (local) {
    console.log("Using local config", local);
    return local;
  }

  const global = loadConfigFile(globalPath);
  if (global) {
    console.log("Using global config", global);
    return global;
  }

  // create global config if none exists
  fs.writeFileSync(globalPath, JSON.stringify(DEFAULT_CONFIG, null, 2));
  console.log(`Created default config at ${globalPath}`, DEFAULT_CONFIG);

  return DEFAULT_CONFIG;
}
