import { Copy } from "lucide-react";

export default function TransliterationOutput({ arabicText }) {
  const onCopy = async () => {
    if (!arabicText) {
      return;
    }
    await navigator.clipboard.writeText(arabicText);
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="section-title text-xl text-slate-800">Transliteration Output</h2>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-xs text-slate-700 transition hover:border-slate-500"
        >
          <Copy size={14} />
          Copy Arabic Text
        </button>
      </div>

      <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4" dir="rtl">
        <p className="min-h-12 font-arabic text-2xl text-slate-800">{arabicText || "..."}</p>
      </div>
    </section>
  );
}
