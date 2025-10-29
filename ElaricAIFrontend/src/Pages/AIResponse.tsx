"use client";

import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion} from "framer-motion";

import { PromptInput } from "../Components/PromptInput";

import StitchGroqPreview from "../Components/LiveReactPreview";


interface UIDesign {
  id: number;
  name: string;
  files: {
    "index.html": string;
    "style.css"?: string;
    "script.js"?: string;
  };
}

interface GenerateResponse {
  message: string;
  data: {
    designs: UIDesign[];
    user_id: string;
    prompt: string;
  }[];
}

const AiGeneratedPage: React.FC = () => {
  const location = useLocation();
  const state = location.state as { prompt: string; user: any };

  const [prompt, setPrompt] = useState(state?.prompt || "");
  const [designs, setDesigns] = useState<UIDesign[]>([]);
  const [loading, setLoading] = useState(false);
  const [aiMessage, setAiMessage] = useState<string>("");

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3000/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, user: state?.user }),
      });

      const result: GenerateResponse = await res.json();

      console.log(result);

      if (res.ok && result?.data?.[0]?.designs) {
        setDesigns(result.data[0].designs);
        setAiMessage(result.message || "Your design has been generated below.");
      } else {
        console.error("❌ Invalid AI response:", result);
      }
    } catch (err) {
      console.error("Error fetching AI:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (state?.prompt) handleGenerate();
  }, [state?.prompt]);

  return (
    <div className="relative w-full h-screen text-gray-100 flex overflow-hidden">
      {/* ✨ Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(37,99,235,0.15),transparent_70%)] pointer-events-none animate-pulse border" />

      {/* 🧠 LEFT PANEL (Text + Prompt) */}
      {/* 🧠 LEFT PANEL (Text + Prompt) */}
      {/* 🧠 LEFT PANEL (Text + Prompt) */}
      <section className="relative w-[35%] min-w-[300px] max-w-[400px]   bg-neutral-950/50 backdrop-blur-2xl flex flex-col">
        {/* Scrollable AI Message Area */}
        <div className="flex-1 overflow-y-auto p-6">
          <h2 className="text-lg font-semibold mb-4 text-white">
            AI Response
          </h2>
          {loading ? (
            <motion.p
              className="text-gray-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Thinking...
            </motion.p>
          ) : aiMessage ? (
            <motion.p
              className="text-gray-300 leading-relaxed whitespace-pre-line"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {aiMessage}
            </motion.p>
          ) : (
            <p className="text-gray-500">No response yet. Try a new prompt!</p>
          )}
        </div>

        {/* Sticky Prompt Input */}
        <div className="sticky bottom-13 left-0 w-full bg-neutral-900/80 border-t border-neutral-800 p-2 backdrop-blur-xl z-20">
          <PromptInput
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onGenerate={handleGenerate}
            loading={loading}
            className="rounded-sm"
          />
        </div>
      </section>


      {/* 🎨 RIGHT PANEL (UI PREVIEW GRID) */}
      <main className="flex-1 overflow-auto w-full">
        <StitchGroqPreview
          designs={designs.map((d) => ({
            id: d.id,
            title: d.name,
            html: d.files["index.html"], // using the HTML from the AI data
          }))}
        />
      </main>
    </div>
  );
};

export default AiGeneratedPage;
