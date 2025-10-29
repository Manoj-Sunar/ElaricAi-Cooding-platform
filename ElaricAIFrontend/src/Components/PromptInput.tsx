"use client";

import React from "react";

import { Button } from "../Components/Button";
import { Textarea } from "./TextArea";

interface PromptInputProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onGenerate?: () => void;
  loading?: boolean;
  onNavigate?: (prompt: string) => void;
  className?: string;
  buttonClassName?: string;
}

export const PromptInput: React.FC<PromptInputProps> = ({
  value,
  onChange,
  onGenerate,
  loading,
  onNavigate,
  className = "",
  buttonClassName = "",
}) => {
  const handleClick = () => {
    if (loading) return;
    if (onGenerate) onGenerate();
    if (onNavigate && value?.trim()) onNavigate(value);
  };

  return (
    <div className={`bg-[#151315] p-3  flex flex-col justify-end items-end gap-4 ${className} hover:border-neutral-600 transition-all duration-300 hover:shadow-sm hover:ring-1`}>
      {/* 🧠 Textarea */}
      <Textarea
        value={value}
        onChange={onChange}
        placeholder="e.g., Create a responsive login page using React and Tailwind..."
        className={`text-gray-200 placeholder:text-gray-500   focus:outline-none border-neutral-700 bg-transparent resize-none `}
        rows={4}
      />

      {/* ⚡ Button */}
      <Button
        onClick={handleClick}
        disabled={loading}
        variant="default"
        size="lg"
        className={`dark:text-gray-900  cursor-pointer drop-shadow-md bg-gray-100 ${buttonClassName}`}
      >
        {loading ? "Generating..." : "Generate UI"}
      </Button>
    </div>
  );
};
