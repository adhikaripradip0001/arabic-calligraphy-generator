import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Minus, Plus, RefreshCw } from "lucide-react";

export default function PreviewCanvas({ previewRef, arabicText, stylePreset, settings, canvasSize }) {
  const [zoom, setZoom] = useState(100);
  const [compareMode, setCompareMode] = useState("after");

  const resolvedTextColor = settings.goldEffect ? "#f3d27f" : settings.textColor;
  const resolvedBackground = settings.transparentBackground ? "transparent" : settings.backgroundColor;
  const borderStyle = settings.border ? `2px solid ${stylePreset.borderColor}` : "2px solid transparent";
  const textShadow = settings.shadow ? stylePreset.textShadow : "none";

  const fitScalePercent = useMemo(() => {
    const viewportWidth = typeof window !== "undefined" ? window.innerWidth : 1280;
    const previewSpace = Math.max(viewportWidth - 120, 260);
    const ratio = Math.min(1, previewSpace / canvasSize.width);
    return Math.max(25, Math.round(ratio * 100));
  }, [canvasSize.width]);

  const displayScale = Math.max(25, Math.min(150, zoom));

  const isBefore = compareMode === "before";
  const effectiveTextColor = isBefore ? "#111111" : stylePreset.textOverride || resolvedTextColor;
  const effectiveBackground = isBefore ? "#ffffff" : stylePreset.backgroundOverride || resolvedBackground;
  const effectiveShadow = isBefore ? "none" : textShadow;
  const effectiveBorderColor = isBefore ? "#cbd5e1" : stylePreset.borderColor;

  const zoomIn = () => setZoom((prev) => Math.min(prev + 10, 150));
  const zoomOut = () => setZoom((prev) => Math.max(prev - 10, 25));
  const fitToScreen = () => setZoom(fitScalePercent);
  const resetView = () => setZoom(100);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="section-title text-xl text-slate-800">Live Preview</h2>
        <div className="flex items-center gap-2">
          <div className="mr-1 inline-flex overflow-hidden rounded-md border border-slate-300">
            <button
              type="button"
              onClick={() => setCompareMode("before")}
              className={`px-2 py-1 text-xs ${isBefore ? "bg-slate-800 text-white" : "bg-white text-slate-700"}`}
            >
              Before
            </button>
            <button
              type="button"
              onClick={() => setCompareMode("after")}
              className={`px-2 py-1 text-xs ${!isBefore ? "bg-slate-800 text-white" : "bg-white text-slate-700"}`}
            >
              After
            </button>
          </div>
          <button
            type="button"
            onClick={zoomOut}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-700 hover:border-slate-500"
            aria-label="Zoom out"
          >
            <Minus size={16} />
          </button>
          <div className="min-w-14 text-center text-xs font-semibold text-slate-700">{displayScale}%</div>
          <button
            type="button"
            onClick={zoomIn}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-700 hover:border-slate-500"
            aria-label="Zoom in"
          >
            <Plus size={16} />
          </button>
          <button
            type="button"
            onClick={fitToScreen}
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-700 hover:border-slate-500"
          >
            Fit
          </button>
          <button
            type="button"
            onClick={resetView}
            className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-700 hover:border-slate-500"
          >
            <RefreshCw size={13} />
            Reset
          </button>
        </div>
      </div>

      <p className="mt-2 text-xs text-slate-600">Use Fit for phone screens. Export keeps full original resolution.</p>

      <div className="mt-4 overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-3">
        <motion.div
          key={`${settings.canvasSize}-${arabicText}`}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="mx-auto origin-top"
          style={{
            width: `${canvasSize.width}px`,
            maxWidth: "none",
            transform: `scale(${displayScale / 100})`,
            transformOrigin: "top center",
            marginBottom: `${Math.max(0, canvasSize.height * ((displayScale - 100) / 100))}px`,
          }}
        >
          <div
            ref={previewRef}
            style={{
              width: `${canvasSize.width}px`,
              height: `${canvasSize.height}px`,
              background: effectiveBackground,
              border: settings.border ? `2px solid ${effectiveBorderColor}` : borderStyle,
              borderRadius: "24px",
              boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.03), 0 10px 35px rgba(0,0,0,0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent:
                settings.alignment === "left" ? "flex-start" : settings.alignment === "right" ? "flex-end" : "center",
              padding: "5%",
              overflow: "hidden",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: "14px",
                borderRadius: "18px",
                border: settings.border ? `1px solid ${isBefore ? "rgba(100,116,139,0.45)" : "rgba(243,210,127,0.45)"}` : "none",
                pointerEvents: "none",
              }}
            />
            <p
              dir="rtl"
              style={{
                width: "100%",
                margin: 0,
                fontFamily: stylePreset.fontFamily,
                color: effectiveTextColor,
                fontSize: `${settings.fontSize}px`,
                letterSpacing: stylePreset.letterSpacing,
                textShadow: effectiveShadow,
                textAlign: settings.alignment,
                lineHeight: 1.25,
                wordBreak: "break-word",
              }}
            >
              {arabicText || "اكتب نصك هنا"}
            </p>
          </div>
        </motion.div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
        <span>
          Canvas: {canvasSize.width} x {canvasSize.height}
        </span>
        <span>
          Style: {stylePreset.name} ({isBefore ? "Before" : "After"})
        </span>
      </div>
    </section>
  );
}
