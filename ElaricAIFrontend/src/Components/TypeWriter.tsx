"use client";

import React, { useEffect, useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";

interface TypewriterCodePreviewProps {
  code: string;
  onTypingComplete?: () => void;
}

/**
 * Types code out character-by-character like ChatGPT.
 */
const TypewriterCodePreview: React.FC<TypewriterCodePreviewProps> = ({
  code,
  onTypingComplete,
}) => {
  const [displayedCode, setDisplayedCode] = useState("");

  useEffect(() => {
    setDisplayedCode("");
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedCode((prev) => prev + code.charAt(i));
      i++;
      if (i >= code.length) {
        clearInterval(interval);
        onTypingComplete?.();
      }
    }, 10); // typing speed (ms per char)
    return () => clearInterval(interval);
  }, [code]);

  return (
    <SyntaxHighlighter
      language="jsx"
      style={atomDark}
      showLineNumbers
      wrapLines
      customStyle={{
        background: "#0e0f14",
        padding: "1rem",
        borderRadius: "0.75rem",
        margin: 0,
        minHeight: "300px",
        fontSize: "0.9rem",
      }}
    >
      {displayedCode || "// Generating React code..."}
    </SyntaxHighlighter>
  );
};

export default TypewriterCodePreview;
