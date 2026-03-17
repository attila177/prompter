#!/usr/bin/env node

import { getConfig } from "./config";
import { loadFiles } from "./fileLoader";
import { sendPrompt } from "./client";

async function main() {
  const mainPrompt = process.argv.slice(2).join(" ");

  if (!mainPrompt) {
    console.error('Usage: prompter "your prompt here"');
    process.exit(1);
  }

  const config = getConfig();

  // Load prompts
  const systemPrompt =
    "We are working in the context of a git repository with the following files:" +
    (await loadFiles(config.systemPromptFiles, config.ignorePatterns));
  const userFiles = await loadFiles(
    config.userPromptFiles,
    config.ignorePatterns,
  );

  const userPrompt = `${userFiles}\n\n${mainPrompt}`;

  try {
    const response = await sendPrompt(
      config.targetUrl,
      config.model,
      systemPrompt,
      userPrompt,
    );

    console.log("\n=== RESPONSE ===\n");
    console.log(response?.choices?.[0]?.message?.content || response);
  } catch (err: any) {
    console.error("Error calling AI server:");
    console.error(err?.response?.data || err.message);
  }
}

main();
