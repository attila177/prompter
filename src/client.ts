import axios from "axios";
import { appendFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const logFolder = path.join(__dirname, "..", "log");

export async function sendPrompt(
  baseUrl: string,
  model: string,
  systemPrompt: string,
  userPrompt: string,
) {
  const url = `${baseUrl}/chat/completions`;
  const messages = [
    { role: "system", content: systemPrompt },
    { role: "user", content: userPrompt },
  ];

  if (!existsSync(logFolder)) {
    mkdirSync(logFolder);
  }
  const logFile = path.join(
    logFolder,
    `request-${new Date().toISOString().replace(/:/g, "_").replace(/[.]/g, "_")}.log`,
  );
  writeFileSync(
    logFile,
    `Sending to ${model} @ ${url}:\n\n${JSON.stringify(messages, null, 2)}`,
  );
  const startDate = new Date().getTime();

  const response = await axios.post(url, {
    model,
    messages,
  });
  const endDate = new Date().getTime();
  const diff = (endDate - startDate) / 1000.0;
  console.log(`Got response in ${diff} seconds for ${logFile}`);
  appendFileSync(
    logFile,
    `\n\n==========\n\nResponse after ${diff} seconds:\n\n${JSON.stringify(response.data, null, 2)}`,
  );
  return response.data;
}
