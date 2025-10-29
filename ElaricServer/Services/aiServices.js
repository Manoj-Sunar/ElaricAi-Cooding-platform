import axios from "axios";
import { GROQ_API_KEY, GROQ_MODEL } from "../Config/Config.js";

const BASE = "https://api.groq.com/openai/v1/chat/completions";

// Clean markdown or accidental backticks
function stripCodeBlocks(text) {
  return text.replace(/```(?:json|js|jsx|html|tsx|css)?/g, "").trim();
}

export async function generateWithGroq(prompt, opts = {}) {
  const body = {
    model: GROQ_MODEL,
    messages: [{ role: "system", content: prompt }],
    max_tokens: opts.maxTokens || 4000,
    temperature: opts.temperature ?? 0.3,
    n: 1,
  };

  try {
    const res = await axios.post(BASE, body, {
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${GROQ_API_KEY}`,
        "OpenAI-Beta": "groq-beta",
      },
      timeout: 180_000,
    });

    const raw = res.data?.choices?.[0]?.message?.content || "{}";
    return stripCodeBlocks(raw);
  } catch (err) {
    console.error("Groq AI error:", err.response?.data || err.message);
    throw new Error(
      `Groq request failed: ${err.response?.status || "unknown"} ${
        err.response?.data?.error?.message || err.message
      }`
    );
  }
}
