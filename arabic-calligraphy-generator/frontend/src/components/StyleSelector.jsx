export default function StyleSelector({ styles, selectedKey, onSelect }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="section-title text-xl text-slate-800">Popular Arabic Calligraphy Styles</h2>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {Object.entries(styles).map(([key, style]) => (
          <button
            key={key}
            type="button"
            onClick={() => onSelect(key)}
            className={`rounded-md border px-3 py-2 text-sm transition ${
              selectedKey === key
                ? "border-amber-400 bg-amber-50 text-amber-800"
                : "border-slate-300 bg-white text-slate-700 hover:border-amber-400"
            }`}
          >
            {style.name}
          </button>
        ))}
      </div>
    </section>
  );
}
