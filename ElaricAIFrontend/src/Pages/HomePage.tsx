// src/Pages/HomePage.tsx
"use client";

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import HeroSection from "../Components/HeroSection";
import { PromptInput } from "../Components/PromptInput";
import { useUser } from "@clerk/clerk-react";

const HomePage: React.FC = () => {

  const navigate = useNavigate();
  const [prompt, setPrompt] = useState("");
  const { user } = useUser();


  const handleNavigate = (userPrompt: string) => {
    if (!userPrompt.trim()) return;
    navigate("/ai-generated", {
      state: {
        prompt: userPrompt, user: {
          id: user?.id,
          userName: user?.fullName,
          email: user?.emailAddresses[0].emailAddress,

        }
      }
    });
  };

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-[calc(100vh-80px)] gap-10 px-4 py-10">
      {/* Hero Section */}
      <HeroSection />

      {/* Prompt Input */}
      <div className="md:max-w-4xl md:w-1/2 w-full">
        <PromptInput
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onNavigate={handleNavigate} // NEW
          className="rounded-2xl border border-gray-500 border-neutral-800 shadow-sm"
        />
      </div>
    </div>
  );
};

export default HomePage;
