import axios from "axios";

export async function sendPrompt(
  url: string,
  model: string,
  systemPrompt: string,
  userPrompt: string,
) {
  const response = await axios.post(`${url}/chat/completions`, {
    model,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
  });

  return response.data;
}
