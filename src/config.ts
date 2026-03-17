import fs from "fs";
import path from "path";
import os from "os";

export interface PrompterConfig {
  targetUrl: string;
  model: string;
  systemPromptFiles: string[];
  userPromptFiles: string[];
}

const DEFAULT_CONFIG: PrompterConfig = {
  targetUrl: "http://localhost:11434/v1",
  model: "gpt-oss:20b",
  systemPromptFiles: ["./agents.md", "./**/*.md"],
  userPromptFiles: [],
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
  if (local) return local;

  const global = loadConfigFile(globalPath);
  if (global) return global;

  // create global config if none exists
  fs.writeFileSync(globalPath, JSON.stringify(DEFAULT_CONFIG, null, 2));
  console.log(`Created default config at ${globalPath}`);

  return DEFAULT_CONFIG;
}
