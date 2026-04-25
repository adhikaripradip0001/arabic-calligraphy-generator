export default function TextInputBox({ value, onChange, onTransliterate, loading, onClear, symbols = [], onQuickInsert }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="section-title text-xl text-slate-800">Write Your Name in Arabic Calligraphy</h2>
      <p className="mt-2 text-sm text-slate-600">
        Type English or Arabic text, then generate Arabic-style calligraphy instantly.
      </p>

      {symbols.length > 0 && (
        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <p className="mb-2 text-xs text-slate-600">Quick Islamic Symbols</p>
          <div className="flex flex-wrap gap-2">
            {symbols.map((symbol) => (
              <button
                key={symbol}
                type="button"
                onClick={() => onQuickInsert?.(symbol)}
                className="rounded-md border border-slate-300 bg-white px-2 py-1 font-arabic text-lg text-black transition hover:bg-slate-100"
              >
                {symbol}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4 flex flex-col gap-3">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          placeholder="Enter your name or phrase..."
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-800 outline-none ring-amber-300 transition focus:ring"
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-500">Tip: Use short phrases for best calligraphy balance.</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClear}
              className="rounded-md border border-slate-300 px-3 py-2 text-xs text-slate-700 transition hover:border-slate-500"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={onTransliterate}
              disabled={loading}
              className="rounded-md bg-gold-500 px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-gold-300 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Generating..." : "Generate Arabic Text"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
