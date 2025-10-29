export function validatePrompt(prompt) {
  if (!prompt || typeof prompt !== "string") return "Prompt required";
  const trimmed = prompt.trim();
  if (trimmed.length < 3) return "Prompt is too short";
  if (trimmed.length > 10000) return "Prompt too long";
  return null;
}
