import { SupabaseConnection } from "../Database/SupabaseClient.js";
import { generateWithGroq } from "../Services/aiServices.js";


/**
 * Safely parses JSON even if the AI adds noise
 */
function extractJSONArray(rawText) {
  try {
    const cleaned = rawText
      .replace(/```json|```/g, "")
      .trim();

    const start = cleaned.indexOf("[");
    const end = cleaned.lastIndexOf("]");
    if (start === -1 || end === -1) throw new Error("No JSON array found");

    const jsonText = cleaned.slice(start, end + 1);
    return JSON.parse(jsonText);
  } catch (err) {
    console.error("❌ extractJSONArray parse error:", err.message);
    return null;
  }
}

/**
 * Always force HTML/Tailwind stack
 */
function detectFramework(prompt) {
  return "html"; // Always HTML + Tailwind only
}

export const CreateUI = async (req, res) => {
  try {
    const { prompt, options = {}, user } = req.body;
    if (!prompt?.trim()) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const framework = detectFramework(prompt);

    // 👇 This is the crucial prompt structure
const structuredPrompt = `
You are a professional UI/UX designer and frontend developer.

Your job: Generate **8–10 completely different responsive UI screens** for the user’s idea.

Each screen must be written in **pure HTML with Tailwind CSS** (loaded via <script src="https://cdn.tailwindcss.com"></script>) and must be **ready to open in a browser**.

---

## 🧭 INSTRUCTIONS (Follow step by step)

### STEP 1 — Understand the app
Think carefully about what kind of app the user described in this request:
"${prompt}"

Decide what pages or screens the app needs.  
For example:
- If user says “social media app”, create pages like Landing, Signup, Login, Feed, Profile, Messages, Notifications, Reels, Post Creator.
- If user says “admin panel”, create pages like Login, Dashboard, Analytics, Orders, Users, Settings, Reports, Sidebar Layout.

### STEP 2 — Create at least **8 full screens**
Each screen must be unique in layout and purpose.  
Do NOT just recolor or restyle the same page.  
Every screen should look like it serves a different function inside one product.

### STEP 3 — Build each screen
Each screen must:
- Be a **standalone HTML page**
- Start with \`<!DOCTYPE html>\` and include \`<html>\`, \`<head>\`, and \`<body>\`
- Load Tailwind from the CDN
- Be **mobile-first responsive**
- Include meaningful elements (buttons, headers, cards, forms, lists, etc.)
- Use **modern Tailwind CSS utilities**:
  - Layouts: \`flex\`, \`grid\`, \`gap\`, \`justify-between\`, \`items-center\`
  - Gradients: \`bg-gradient-to-r from-indigo-500 to-pink-500\`
  - Glassmorphism: \`backdrop-blur-lg bg-white/10 border border-white/20\`
  - Neumorphism: \`shadow-inner rounded-3xl bg-gray-900/90\`
  - Animations: \`animate-bounce animate-pulse transition-all duration-300\`
  - Responsive design: \`sm:\`, \`md:\`, \`lg:\`, \`xl:\`
  - Typography: \`font-inter text-2xl font-bold tracking-tight\`
- Use **realistic placeholder content**, like:
  - “John Doe”
  - “Your Feed”
  - “Welcome back”
  - Sample cards, icons, and buttons
- Avoid lorem ipsum — use short, real-sounding UI text

### STEP 4 — Output format (VERY IMPORTANT)
You must return a **valid JSON array only**, nothing else.
No markdown, no commentary, no code fences.

Format your result exactly like this:

[
  {
    "id": 1,
    "name": "Landing Page",
    "files": {
      "index.html": "<!DOCTYPE html><html>...</html>",
      "style.css": "",
      "script.js": ""
    }
  },
  {
    "id": 2,
    "name": "Dashboard Page",
    "files": {
      "index.html": "<!DOCTYPE html><html>...</html>",
      "style.css": "",
      "script.js": ""
    }
  }
]

### STEP 5 — Diversity and Visual Quality
Make sure:
- All pages look **visually beautiful and different**
- Use **different layouts** (cards, grids, feeds, forms, lists, navbars, sidebars)
- Use **different color palettes**
- Each page should look like part of one app, but with its own design purpose
- Mobile-first first, then adapt for desktop using Tailwind breakpoints

---

⚠️ **IMPORTANT RULES**
- Do NOT wrap JSON in backticks or markdown
- Do NOT add explanations
- Do NOT repeat the prompt
- Just output a clean JSON array

Now generate the 8–10 screens for:
"${prompt}"
`;



    const aiResponse = await generateWithGroq(structuredPrompt, {
      maxTokens: options.maxTokens || 7000,
      temperature: options.temperature ?? 0.5,
    });

    console.log("🧠 AI raw output:\n", aiResponse);

    const parsed = extractJSONArray(aiResponse);
    if (!parsed || !Array.isArray(parsed)) {
      return res.status(500).json({
        error: "❌ Failed to parse AI output or no valid array found.",
        raw: aiResponse,
      });
    }

    // 🧩 Save to Supabase
    const { data, error } = await SupabaseConnection
      .from("ui_designs")
      .insert([
        {
          prompt,
          framework,
          designs: parsed,
          ai_provider: "groq",
          user_data: user,
        },
      ])
      .select();

    if (error) {
      console.error("❌ Supabase insert error:", error.message);
      return res.status(500).json({ error: "Failed to store generated designs" });
    }

    return res.status(201).json({
      message: "✅ Successfully generated and stored UI designs",
      data,
    });

  } catch (err) {
    console.error("❌ CreateUI error:", err);
    res.status(500).json({ error: err.message || "Server error" });
  }
};
