"use client";
import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface DesignItem {
  id: number;
  title: string;
  html: string;
}

interface Point {
  x: number;
  y: number;
}

export default function StitchGroqPreview({ designs }: { designs: DesignItem[] }) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [translate, setTranslate] = useState<Point>({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);
  const [fullscreenId, setFullscreenId] = useState<number | null>(null);
  const [positions, setPositions] = useState<Record<number, Point>>({});
  const [isPanning, setIsPanning] = useState(false);
  const lastPointer = useRef<Point>({ x: 0, y: 0 });

  // Initialize positions
  useEffect(() => {
    const newPositions: Record<number, Point> = {};
    designs.forEach((d, i) => {
      if (!positions[d.id]) {
        newPositions[d.id] = { x: (i % 3) * 400, y: Math.floor(i / 3) * 700 };
      }
    });
    setPositions((p) => ({ ...newPositions, ...p }));
  }, [designs]);

  /** Inject Tailwind and viewport meta into HTML **/
  const buildHTML = (design?: DesignItem): string => {
    if (!design || !design.html)
      return `<html><body style="display:flex;justify-content:center;align-items:center;color:red;font-family:sans-serif;height:100vh;">⚠️ Missing design</body></html>`;

    let html = design.html;
    if (!html.includes("cdn.tailwindcss.com"))
      html = html.replace("</head>", `<script src="https://cdn.tailwindcss.com"></script></head>`);
    if (!html.includes("viewport"))
      html = html.replace(
        "<head>",
        `<head><meta name="viewport" content="width=device-width, initial-scale=1.0">`
      );
    return html.replace("<body", '<body style="margin:0;overflow:hidden;min-height:100vh;"');
  };

  /** Zoom logic **/
  const zoomAt = (px: number, py: number, factor: number) => {
    const newScale = Math.max(0.25, Math.min(6, scale * factor));
    const wx = (px - translate.x) / scale;
    const wy = (py - translate.y) / scale;
    setScale(newScale);
    setTranslate({ x: px - wx * newScale, y: py - wy * newScale });
  };

  /** Canvas Panning **/
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest(".draggable-frame")) return; // don't pan when dragging a frame
    setIsPanning(true);
    lastPointer.current = { x: e.clientX, y: e.clientY };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPanning) return;
    const dx = e.clientX - lastPointer.current.x;
    const dy = e.clientY - lastPointer.current.y;
    lastPointer.current = { x: e.clientX, y: e.clientY };
    setTranslate((t) => ({ x: t.x + dx, y: t.y + dy }));
  };

  const onPointerUp = () => setIsPanning(false);

  const zoomIn = () => {
    const rect = viewportRef.current?.getBoundingClientRect();
    if (rect) zoomAt(rect.width / 2, rect.height / 2, 1.2);
  };
  const zoomOut = () => {
    const rect = viewportRef.current?.getBoundingClientRect();
    if (rect) zoomAt(rect.width / 2, rect.height / 2, 1 / 1.2);
  };
  const resetView = () => {
    setScale(1);
    setTranslate({ x: 0, y: 0 });
  };

  return (
    <div className="w-full h-screen flex flex-col bg-neutral-950 text-white">
      {/* Toolbar */}
      <div className="p-3 flex items-center gap-3 bg-neutral-900/70 backdrop-blur-md border-b border-neutral-800">
        <button onClick={zoomIn} className="px-3 py-1 rounded bg-indigo-600 hover:bg-indigo-500">
          Zoom +
        </button>
        <button onClick={zoomOut} className="px-3 py-1 rounded bg-indigo-600 hover:bg-indigo-500">
          Zoom -
        </button>
        <button onClick={resetView} className="px-3 py-1 rounded bg-stone-700 hover:bg-stone-600">
          Reset
        </button>
        <div className="ml-4 text-sm opacity-70">🖱️ Drag background to pan • 🧩 Drag card to move</div>
        <div className="ml-auto text-sm opacity-60">Scale {scale.toFixed(2)}</div>
      </div>

      {/* Infinite Canvas */}
      <div
        ref={viewportRef}
        className="relative flex-1 overflow-hidden touch-none bg-neutral-950"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        onWheel={(e) => {
          if (e.ctrlKey) return;
          e.preventDefault();
          const rect = viewportRef.current?.getBoundingClientRect();
          if (!rect) return;
          const pointerX = e.clientX - rect.left;
          const pointerY = e.clientY - rect.top;
          const factor = e.deltaY < 0 ? 1.08 : 1 / 1.08;
          zoomAt(pointerX, pointerY, factor);
        }}
      >
        {/* Grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 40px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Scaled Container */}
        <motion.div
          style={{
            transform: `translate(${translate.x}px, ${translate.y}px) scale(${scale})`,
            transformOrigin: "0 0",
          }}
          className="absolute left-0 top-0 p-10"
        >
          {designs.map((design) => (
            <motion.div
              key={design.id}
              drag
              dragMomentum={false}
              className="draggable-frame absolute border border-white/10 bg-neutral-900/80 backdrop-blur-sm shadow-lg hover:shadow-indigo-500/10 transition"
              style={{
                x: positions[design.id]?.x || 0,
                y: positions[design.id]?.y || 0,
                width: 320,
                height: 640,
                borderRadius: "1.5rem",
              }}
              onDragStart={(e) => e.stopPropagation()}
              onDragEnd={(_, info) => {
                setPositions((prev) => ({
                  ...prev,
                  [design.id]: {
                    x: (prev[design.id]?.x || 0) + info.offset.x,
                    y: (prev[design.id]?.y || 0) + info.offset.y,
                  },
                }));
              }}
            >
              <iframe
                srcDoc={buildHTML(design)}
                sandbox="allow-scripts allow-same-origin"
                className="w-full h-full border-none rounded-2xl"
                style={{ background: "white" }}
                scrolling="no"
              />

              <button
                aria-label="Expand"
                className="absolute bottom-2 right-2 text-xs px-2 py-1 rounded bg-neutral-700 hover:bg-neutral-600 text-white"
                onClick={(ev) => {
                  ev.stopPropagation();
                  setFullscreenId(design.id);
                }}
              >
                Expand
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Fullscreen Preview */}
      <AnimatePresence>
        {fullscreenId !== null && (
          <motion.div
            className="fixed inset-0 bg-black/90 backdrop-blur-lg z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreenId(null)}
          >
            <motion.div
              layoutId={`preview-${fullscreenId}`}
              className="bg-white rounded-2xl overflow-hidden shadow-2xl relative w-[380px] h-[780px]"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                srcDoc={buildHTML(designs.find((d) => d.id === fullscreenId))}
                className="w-full h-full border-none"
                scrolling="no"
              />
              <button
                onClick={() => setFullscreenId(null)}
                className="absolute top-3 right-3 px-3 py-1 rounded bg-black/60 hover:bg-black/80 text-white text-sm"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
