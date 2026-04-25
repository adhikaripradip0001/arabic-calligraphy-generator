import { useEffect, useMemo, useRef, useState } from "react";
import html2canvas from "html2canvas";
import Hero from "../components/Hero";
import TextInputBox from "../components/TextInputBox";
import TransliterationOutput from "../components/TransliterationOutput";
import StyleSelector from "../components/StyleSelector";
import CustomisationPanel from "../components/CustomisationPanel";
import PreviewCanvas from "../components/PreviewCanvas";
import DownloadButtons from "../components/DownloadButtons";
import SEOContent from "../components/SEOContent";
import FAQ from "../components/FAQ";
import { transliterateText } from "../utils/api";

const STYLE_PRESETS = {
  naskh: {
    name: "Naskh",
    fontFamily: '"Amiri", "Scheherazade New", "Noto Naskh Arabic", Arial, serif',
    letterSpacing: "0px",
    textShadow: "0 0 18px rgba(232, 194, 106, 0.35)",
    borderColor: "#7a5a1f",
  },
  thuluth: {
    name: "Thuluth",
    fontFamily: '"Scheherazade New", "Amiri", "Noto Naskh Arabic", Arial, serif',
    letterSpacing: "1px",
    textShadow: "0 0 22px rgba(243, 210, 127, 0.4)",
    borderColor: "#90661d",
  },
  diwani: {
    name: "Diwani",
    fontFamily: '"Amiri", "Noto Naskh Arabic", Arial, serif',
    letterSpacing: "1.5px",
    textShadow: "0 0 24px rgba(217, 174, 76, 0.38)",
    borderColor: "#8c5f17",
  },
  kufic: {
    name: "Kufic",
    fontFamily: '"Noto Naskh Arabic", "Amiri", Arial, serif',
    letterSpacing: "3px",
    textShadow: "0 0 10px rgba(245, 226, 175, 0.25)",
    borderColor: "#816429",
  },
  ruqah: {
    name: "Ruq'ah",
    fontFamily: '"Scheherazade New", "Amiri", Arial, serif',
    letterSpacing: "0.5px",
    textShadow: "0 0 12px rgba(237, 203, 121, 0.35)",
    borderColor: "#8d6d2e",
  },
  modern: {
    name: "Modern",
    fontFamily: '"Noto Naskh Arabic", "Amiri", Arial, serif',
    letterSpacing: "2px",
    textShadow: "0 0 18px rgba(255, 255, 255, 0.22)",
    borderColor: "#5a5a5a",
  },
  luxuryGold: {
    name: "Luxury Gold",
    fontFamily: '"Amiri", "Scheherazade New", "Noto Naskh Arabic", Arial, serif',
    letterSpacing: "1px",
    textShadow: "0 0 25px rgba(243, 210, 127, 0.5)",
    borderColor: "#b48933",
  },
  tattoo: {
    name: "Tattoo Style",
    fontFamily: '"Noto Naskh Arabic", "Amiri", Arial, serif',
    letterSpacing: "2px",
    textShadow: "0 0 8px rgba(255, 255, 255, 0.3)",
    borderColor: "#767676",
  },
  neon: {
    name: "Neon Style",
    fontFamily: '"Scheherazade New", "Amiri", Arial, serif',
    letterSpacing: "1px",
    textShadow: "0 0 5px rgba(130, 255, 245, 0.4), 0 0 16px rgba(130, 255, 245, 0.7)",
    borderColor: "#4dcfca",
    textOverride: "#87fff5",
    backgroundOverride: "#070f14",
  },
  minimalBlack: {
    name: "Minimal Black",
    fontFamily: '"Amiri", "Noto Naskh Arabic", Arial, serif',
    letterSpacing: "0px",
    textShadow: "none",
    borderColor: "#2f2f2f",
    textOverride: "#f5f5f5",
    backgroundOverride: "#111111",
  },
};

const CANVAS_SIZES = {
  square: { label: "Square 1080x1080", width: 1080, height: 1080 },
  story: { label: "Instagram Story 1080x1920", width: 1080, height: 1920 },
  banner: { label: "Banner 1600x600", width: 1600, height: 600 },
};

const DEFAULT_SETTINGS = {
  fontSize: 120,
  textColor: "#000000",
  backgroundColor: "#ffffff",
  transparentBackground: false,
  goldEffect: false,
  shadow: false,
  border: true,
  alignment: "center",
  canvasSize: "square",
};

const QUICK_PRESETS = [
  {
    id: "social-story",
    title: "Social Story",
    subtitle: "Best for Instagram stories",
    styleKey: "thuluth",
    sampleText: "Aisha",
    settings: {
      canvasSize: "story",
      fontSize: 134,
      backgroundColor: "#120d04",
      textColor: "#f3d27f",
      goldEffect: true,
      shadow: true,
      border: true,
      alignment: "center",
      transparentBackground: false,
    },
  },
  {
    id: "tattoo-clean",
    title: "Tattoo Clean",
    subtitle: "Minimal preview for tattoo concept",
    styleKey: "tattoo",
    sampleText: "Muhammad",
    settings: {
      canvasSize: "banner",
      fontSize: 108,
      backgroundColor: "#121212",
      textColor: "#f5f5f5",
      goldEffect: false,
      shadow: false,
      border: false,
      alignment: "center",
      transparentBackground: false,
    },
  },
  {
    id: "luxury-logo",
    title: "Luxury Logo",
    subtitle: "Premium square logo style",
    styleKey: "luxuryGold",
    sampleText: "Ahmed",
    settings: {
      canvasSize: "square",
      fontSize: 122,
      backgroundColor: "#070707",
      textColor: "#e9c979",
      goldEffect: true,
      shadow: true,
      border: true,
      alignment: "center",
      transparentBackground: false,
    },
  },
];

const ISLAMIC_SYMBOLS = ["﷽", "ﷲ", "ﷺ", "۞", "۩", "☪", "☾", "❁"];

const QUICK_STEPS = [
  {
    id: 1,
    title: "Enter Text",
    description: "Type your name or phrase in English or Arabic.",
  },
  {
    id: 2,
    title: "Choose Style",
    description: "Pick a calligraphy style and adjust colors or size.",
  },
  {
    id: 3,
    title: "Download PNG",
    description: "Preview the final look and export high-quality PNG.",
  },
];

const RECENT_DESIGNS_KEY = "arabic_calligraphy_recent_designs";

function hexToRgb(hex) {
  const clean = hex?.replace("#", "") || "000000";
  const normalized = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const int = Number.parseInt(normalized, 16);
  return {
    r: (int >> 16) & 255,
    g: (int >> 8) & 255,
    b: int & 255,
  };
}

function luminance({ r, g, b }) {
  const srgb = [r, g, b].map((value) => {
    const v = value / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
}

function getContrastRatio(colorA, colorB) {
  const l1 = luminance(hexToRgb(colorA));
  const l2 = luminance(hexToRgb(colorB));
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export default function Home() {
  const [inputText, setInputText] = useState("");
  const [arabicText, setArabicText] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("modern");
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(false);
  const [actionStatus, setActionStatus] = useState("");
  const [recentDesigns, setRecentDesigns] = useState([]);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState("");
  const previewRef = useRef(null);
  const paletteInputRef = useRef(null);
  const historyRef = useRef([]);
  const historyIndexRef = useRef(-1);
  const isApplyingHistoryRef = useRef(false);
  const prevSignatureRef = useRef("");

  const selectedPreset = useMemo(() => STYLE_PRESETS[selectedStyle], [selectedStyle]);
  const size = useMemo(() => CANVAS_SIZES[settings.canvasSize], [settings.canvasSize]);

  const quality = useMemo(() => {
    let score = 0;
    const tips = [];
    const trimmedText = inputText.trim();

    if (trimmedText.length > 0) {
      score += 35;
    } else {
      tips.push("Add text to generate calligraphy.");
    }

    if (trimmedText.length > 0 && trimmedText.length <= 26) {
      score += 20;
    } else if (trimmedText.length > 26) {
      tips.push("Use shorter text for cleaner calligraphy balance.");
    }

    const contrast = getContrastRatio(settings.textColor, settings.backgroundColor);
    if (contrast >= 4.5 || settings.transparentBackground) {
      score += 25;
    } else {
      tips.push("Increase contrast between text and background.");
    }

    if (settings.alignment === "center") {
      score += 10;
    }

    if (settings.canvasSize === "square" || settings.canvasSize === "story") {
      score += 10;
    }

    return {
      score: Math.min(100, score),
      tips,
    };
  }, [inputText, settings]);

  const handleTransliteration = async (value = inputText) => {
    const cleanValue = value.trim();
    if (!cleanValue) {
      setArabicText("");
      return;
    }

    setLoading(true);
    try {
      const data = await transliterateText(cleanValue);
      const generated = data.arabic || "";
      setArabicText(generated);
      if (generated) {
        pushRecentDesign("Generated", generated);
      }
    } catch {
      setArabicText(cleanValue);
    } finally {
      setLoading(false);
    }
  };

  const updateSetting = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleExampleClick = async (value) => {
    setInputText(value);
    await handleTransliteration(value);
    document.getElementById("generator")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const applyQuickPreset = async (preset) => {
    setSelectedStyle(preset.styleKey);
    setSettings((prev) => ({ ...prev, ...preset.settings }));
    setInputText(preset.sampleText);
    await handleTransliteration(preset.sampleText);
    document.getElementById("generator")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const insertSymbol = (symbol) => {
    setInputText((prev) => `${prev} ${symbol}`.trim());
  };

  const createSnapshot = () => ({
    inputText,
    arabicText,
    selectedStyle,
    settings,
  });

  const applySnapshot = (snapshot) => {
    if (!snapshot) {
      return;
    }

    isApplyingHistoryRef.current = true;
    setInputText(snapshot.inputText || "");
    setArabicText(snapshot.arabicText || "");
    setSelectedStyle(snapshot.selectedStyle || "modern");
    setSettings(snapshot.settings || DEFAULT_SETTINGS);
  };

  const pushRecentDesign = (label, arabicOverride) => {
    const text = (arabicOverride ?? arabicText).trim();
    if (!text) {
      return;
    }

    const item = {
      id: Date.now(),
      label,
      text: text.slice(0, 80),
      inputText,
      selectedStyle,
      settings,
      createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setRecentDesigns((prev) => {
      const filtered = prev.filter((entry) => !(entry.text === item.text && entry.selectedStyle === item.selectedStyle));
      const next = [item, ...filtered].slice(0, 6);
      localStorage.setItem(RECENT_DESIGNS_KEY, JSON.stringify(next));
      return next;
    });
  };

  const flashStatus = (message) => {
    setActionStatus(message);
    window.setTimeout(() => setActionStatus(""), 1800);
  };

  const copyArabicQuick = async () => {
    if (!arabicText) {
      flashStatus("Generate text first");
      return;
    }
    await navigator.clipboard.writeText(arabicText);
    flashStatus("Arabic text copied");
  };

  const undoChange = () => {
    if (historyIndexRef.current <= 0) {
      flashStatus("Nothing to undo");
      return;
    }
    historyIndexRef.current -= 1;
    applySnapshot(historyRef.current[historyIndexRef.current]);
    flashStatus("Undone");
  };

  const redoChange = () => {
    if (historyIndexRef.current >= historyRef.current.length - 1) {
      flashStatus("Nothing to redo");
      return;
    }
    historyIndexRef.current += 1;
    applySnapshot(historyRef.current[historyIndexRef.current]);
    flashStatus("Redone");
  };

  const handleDownload = async () => {
    if (!previewRef.current) {
      flashStatus("Preview not ready");
      return;
    }

    const canvas = await html2canvas(previewRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: null,
    });

    const safe = (inputText || "design")
      .toLowerCase()
      .replace(/[^a-z0-9\u0600-\u06ff]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");

    const link = document.createElement("a");
    link.download = `arabic-calligraphy-${safe || "design"}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    pushRecentDesign("Downloaded");
    flashStatus("PNG download started");
  };

  const savePreset = () => {
    const data = {
      inputText,
      arabicText,
      selectedStyle,
      settings,
    };
    localStorage.setItem("arabic_calligraphy_saved_preset", JSON.stringify(data));
    pushRecentDesign("Saved Preset");
    flashStatus("Preset saved");
  };

  const loadPreset = () => {
    const raw = localStorage.getItem("arabic_calligraphy_saved_preset");
    if (!raw) {
      flashStatus("No saved preset found");
      return;
    }

    try {
      const data = JSON.parse(raw);
      setInputText(data.inputText || "");
      setArabicText(data.arabicText || "");
      setSelectedStyle(data.selectedStyle || "modern");
      setSettings(data.settings || DEFAULT_SETTINGS);
      flashStatus("Preset loaded");
    } catch {
      flashStatus("Saved preset is invalid");
    }
  };

  const applyAutoContrast = () => {
    setSettings((prev) => ({
      ...prev,
      textColor: "#000000",
      backgroundColor: "#ffffff",
      transparentBackground: false,
      goldEffect: false,
      shadow: false,
    }));
  };

  const applySocialPreset = () => {
    setSettings((prev) => ({
      ...prev,
      canvasSize: "story",
      alignment: "center",
      border: true,
      fontSize: Math.max(prev.fontSize, 120),
    }));
  };

  const applyLogoPreset = () => {
    setSettings((prev) => ({
      ...prev,
      canvasSize: "square",
      alignment: "center",
      border: true,
      fontSize: 120,
    }));
  };

  const commandItems = useMemo(
    () => [
      { id: "generate", label: "Generate Arabic Text", hint: "G", action: () => handleTransliteration() },
      { id: "download", label: "Download PNG", hint: "D", action: handleDownload },
      { id: "copy", label: "Copy Arabic Text", hint: "C", action: copyArabicQuick },
      { id: "save", label: "Save Preset", hint: "", action: savePreset },
      { id: "load", label: "Load Preset", hint: "", action: loadPreset },
      { id: "undo", label: "Undo", hint: "Z", action: undoChange },
      { id: "redo", label: "Redo", hint: "Y", action: redoChange },
      { id: "contrast", label: "Apply Auto Contrast", hint: "", action: applyAutoContrast },
      { id: "social", label: "Apply Social Format", hint: "", action: applySocialPreset },
      { id: "logo", label: "Apply Logo Format", hint: "", action: applyLogoPreset },
      {
        id: "clear",
        label: "Clear Input and Output",
        hint: "",
        action: () => {
          setInputText("");
          setArabicText("");
          flashStatus("Cleared");
        },
      },
    ],
    [inputText, arabicText, settings]
  );

  const filteredCommands = useMemo(() => {
    const q = paletteQuery.trim().toLowerCase();
    if (!q) {
      return commandItems;
    }
    return commandItems.filter((item) => item.label.toLowerCase().includes(q));
  }, [commandItems, paletteQuery]);

  const runPaletteCommand = async (command) => {
    if (!command) {
      return;
    }
    await command.action();
    setPaletteOpen(false);
    setPaletteQuery("");
  };

  useEffect(() => {
    if (paletteOpen) {
      window.setTimeout(() => {
        paletteInputRef.current?.focus();
      }, 0);
    }
  }, [paletteOpen]);

  useEffect(() => {
    const raw = localStorage.getItem(RECENT_DESIGNS_KEY);
    if (!raw) {
      return;
    }
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        setRecentDesigns(parsed);
      }
    } catch {
      setRecentDesigns([]);
    }
  }, []);

  useEffect(() => {
    const signature = JSON.stringify({ inputText, arabicText, selectedStyle, settings });

    if (isApplyingHistoryRef.current) {
      isApplyingHistoryRef.current = false;
      prevSignatureRef.current = signature;
      return;
    }

    if (!prevSignatureRef.current) {
      historyRef.current = [createSnapshot()];
      historyIndexRef.current = 0;
      prevSignatureRef.current = signature;
      return;
    }

    if (prevSignatureRef.current === signature) {
      return;
    }

    const head = historyRef.current.slice(0, historyIndexRef.current + 1);
    const next = [...head, createSnapshot()].slice(-40);
    historyRef.current = next;
    historyIndexRef.current = next.length - 1;
    prevSignatureRef.current = signature;
  }, [inputText, arabicText, selectedStyle, settings]);

  useEffect(() => {
    const onKeyDown = (event) => {
      const tag = event.target?.tagName;
      const isEditable =
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        event.target?.isContentEditable;

      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      const key = event.key.toLowerCase();

      if (paletteOpen && key === "escape") {
        event.preventDefault();
        setPaletteOpen(false);
        setPaletteQuery("");
        return;
      }

      if (!isEditable && key === "/") {
        event.preventDefault();
        setPaletteOpen(true);
        setPaletteQuery("");
        return;
      }

      if (paletteOpen) {
        return;
      }

      if (isEditable) {
        if (key === "escape") {
          event.target.blur?.();
        }
        return;
      }

      if (key === "g") {
        event.preventDefault();
        handleTransliteration();
      }

      if (key === "d") {
        event.preventDefault();
        handleDownload();
      }

      if (key === "c") {
        event.preventDefault();
        copyArabicQuick();
      }

      if (key === "z") {
        event.preventDefault();
        undoChange();
      }

      if (key === "y") {
        event.preventDefault();
        redoChange();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [paletteOpen, inputText, arabicText, selectedStyle, settings]);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 pb-24 md:pb-0">
      <Hero onStart={() => document.getElementById("generator")?.scrollIntoView({ behavior: "smooth" })} onExampleClick={handleExampleClick} />

      <section className="order-3 rounded-2xl border border-slate-300 bg-white p-4 sm:p-5">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="section-title text-lg text-slate-800">How It Works</h2>
          <span className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">3 easy steps</span>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {QUICK_STEPS.map((step) => (
            <div key={step.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-sm font-semibold text-white">
                {step.id}
              </div>
              <h3 className="text-sm font-semibold text-slate-800">{step.title}</h3>
              <p className="mt-1 text-xs text-slate-600">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="order-4 rounded-2xl border border-slate-300 bg-slate-100 p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="section-title text-lg text-slate-800">Quick Start Templates</h2>
          <span className="text-xs text-slate-600">One tap setup</span>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {QUICK_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyQuickPreset(preset)}
              className="rounded-xl border border-slate-300 bg-white p-4 text-left transition hover:border-gold-500 hover:shadow-md"
            >
              <p className="text-sm font-semibold text-slate-800">{preset.title}</p>
              <p className="mt-1 text-xs text-slate-600">{preset.subtitle}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="order-5 rounded-2xl border border-slate-300 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="section-title text-lg text-slate-800">Smart Design Assistant</h2>
            <p className="text-xs text-slate-600">Auto-improve readability and export quality in one tap.</p>
          </div>
          <span className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
            Quality Score: {quality.score}/100
          </span>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-500" style={{ width: `${quality.score}%` }} />
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={applyAutoContrast}
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-slate-500"
          >
            Auto Contrast
          </button>
          <button
            type="button"
            onClick={applySocialPreset}
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-slate-500"
          >
            Social Format
          </button>
          <button
            type="button"
            onClick={applyLogoPreset}
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-slate-500"
          >
            Logo Format
          </button>
          <button
            type="button"
            onClick={savePreset}
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-slate-500"
          >
            Save Preset
          </button>
          <button
            type="button"
            onClick={loadPreset}
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-slate-500"
          >
            Load Preset
          </button>
          <button
            type="button"
            onClick={undoChange}
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-slate-500"
          >
            Undo
          </button>
          <button
            type="button"
            onClick={redoChange}
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-slate-500"
          >
            Redo
          </button>
        </div>

        {quality.tips.length > 0 && (
          <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-slate-600">
            {quality.tips.slice(0, 2).map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        )}

        {actionStatus && <p className="mt-3 text-xs text-slate-600">{actionStatus}</p>}
        <p className="mt-1 text-[11px] text-slate-500">Shortcuts: G generate, D download, C copy text, Z undo, Y redo</p>
      </section>

      <section className="order-6 rounded-2xl border border-slate-300 bg-white p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="section-title text-lg text-slate-800">Recent Designs</h2>
          <span className="text-xs text-slate-600">Last 6 items</span>
        </div>

        {recentDesigns.length === 0 ? (
          <p className="text-xs text-slate-500">No recent designs yet. Generate or download to create history.</p>
        ) : (
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
            {recentDesigns.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setInputText(item.inputText || "");
                  setArabicText(item.text || "");
                  setSelectedStyle(item.selectedStyle || "modern");
                  setSettings(item.settings || DEFAULT_SETTINGS);
                  flashStatus("Recent design loaded");
                }}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-left transition hover:border-slate-400"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-700">{item.label}</span>
                  <span className="text-[11px] text-slate-500">{item.createdAt}</span>
                </div>
                <p className="mt-1 font-arabic text-base text-slate-800" dir="rtl">
                  {item.text}
                </p>
              </button>
            ))}
          </div>
        )}
      </section>

      <section
        id="generator"
        className="order-2 relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-amber-50 p-4 shadow-lg sm:p-6"
      >
        <div className="pointer-events-none absolute -left-3 top-3 text-5xl text-amber-200/70">﷽</div>
        <div className="pointer-events-none absolute right-5 top-4 text-4xl text-slate-300/80">۞</div>
        <div className="pointer-events-none absolute -bottom-5 left-1/2 text-8xl text-amber-100/80">☪</div>

        <div className="relative z-10 mb-4 rounded-2xl border border-slate-200 bg-white/85 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
            <div>
              <h2 className="section-title text-lg text-slate-800">Generator Workspace</h2>
              <p className="text-xs text-slate-600">Tap symbols to insert instantly into your text.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleTransliteration()}
                className="rounded-md bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-700"
              >
                Generate
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="rounded-md bg-gold-500 px-3 py-1.5 text-xs font-semibold text-black transition hover:bg-gold-300"
              >
                Download
              </button>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-slate-300 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-600">
              Symbol Bar
            </span>
            <div className="flex flex-wrap gap-2">
              {ISLAMIC_SYMBOLS.map((symbol) => (
                <button
                  key={`toolbar-${symbol}`}
                  type="button"
                  onClick={() => insertSymbol(symbol)}
                  className="rounded-md border border-slate-300 bg-white px-2 py-1 font-arabic text-lg text-black transition hover:bg-slate-100"
                >
                  {symbol}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-6">
            <TextInputBox
              value={inputText}
              onChange={setInputText}
              onTransliterate={handleTransliteration}
              loading={loading}
              onClear={() => {
                setInputText("");
                setArabicText("");
              }}
              symbols={ISLAMIC_SYMBOLS}
              onQuickInsert={insertSymbol}
            />
            <TransliterationOutput arabicText={arabicText} />
            <StyleSelector styles={STYLE_PRESETS} selectedKey={selectedStyle} onSelect={setSelectedStyle} />
            <CustomisationPanel
              settings={settings}
              onChange={updateSetting}
              canvasSizes={CANVAS_SIZES}
              onReset={() => setSettings(DEFAULT_SETTINGS)}
            />
          </div>

          <div id="download-actions" className="space-y-6">
            <PreviewCanvas
              previewRef={previewRef}
              arabicText={arabicText}
              stylePreset={selectedPreset}
              settings={settings}
              canvasSize={size}
            />
            <DownloadButtons
              previewRef={previewRef}
              arabicText={arabicText}
              inputText={inputText}
              onDownload={handleDownload}
              statusMessage={actionStatus}
            />
          </div>
        </div>
      </section>

      <div className="order-7">
        <SEOContent />
      </div>
      <div className="order-8">
        <FAQ />
      </div>

      <div className="fixed bottom-3 left-1/2 z-30 w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 rounded-xl border border-slate-300 bg-white/95 p-2 shadow-lg backdrop-blur md:hidden">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => handleTransliteration()}
            className="rounded-lg bg-slate-800 px-3 py-2 text-sm font-semibold text-white"
          >
            Generate
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="rounded-lg bg-gold-500 px-3 py-2 text-sm font-semibold text-black"
          >
            Download
          </button>
        </div>
      </div>
    </div>
  );
}
