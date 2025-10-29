"use client";
import { useEffect, useState } from "react";
import * as esbuild from "esbuild-wasm";

export const useEsbuild = () => {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let initialized = false;

    const init = async () => {
      if (initialized) return;
      initialized = true;
      try {
        await esbuild.initialize({
          wasmURL: "https://unpkg.com/esbuild-wasm@0.25.11/esbuild.wasm",
          worker: true,
        });
        console.log("✅ esbuild initialized successfully");
        setReady(true);
      } catch (err: any) {
        console.error("❌ esbuild init failed:", err);
        setError(err?.message || "Initialization failed");
      }
    };

    init();
  }, []);

  return { esbuild, ready, error };
};
