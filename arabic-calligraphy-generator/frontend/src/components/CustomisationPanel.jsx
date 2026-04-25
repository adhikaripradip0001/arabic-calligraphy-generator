export default function CustomisationPanel({ settings, onChange, canvasSizes, onReset }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="section-title text-xl text-slate-800">Customisation Panel</h2>
        <button
          type="button"
          onClick={onReset}
          className="rounded-md border border-slate-300 px-3 py-2 text-xs text-slate-700 hover:border-slate-500"
        >
          Reset
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="text-sm">
          <span className="mb-1 block text-slate-700">Font Size: {settings.fontSize}px</span>
          <input
            type="range"
            min="40"
            max="240"
            value={settings.fontSize}
            onChange={(e) => onChange("fontSize", Number(e.target.value))}
            className="w-full"
          />
        </label>

        <label className="text-sm">
          <span className="mb-1 block text-slate-700">Text Colour</span>
          <input
            type="color"
            value={settings.textColor}
            onChange={(e) => onChange("textColor", e.target.value)}
            className="h-10 w-full rounded border border-slate-300 bg-white"
          />
        </label>

        <label className="text-sm">
          <span className="mb-1 block text-slate-700">Background Colour</span>
          <input
            type="color"
            value={settings.backgroundColor}
            onChange={(e) => onChange("backgroundColor", e.target.value)}
            className="h-10 w-full rounded border border-slate-300 bg-white"
            disabled={settings.transparentBackground}
          />
        </label>

        <label className="text-sm">
          <span className="mb-1 block text-slate-700">Alignment</span>
          <select
            value={settings.alignment}
            onChange={(e) => onChange("alignment", e.target.value)}
            className="h-10 w-full rounded border border-slate-300 bg-white px-3 text-slate-700"
          >
            <option value="left">Left</option>
            <option value="center">Centre</option>
            <option value="right">Right</option>
          </select>
        </label>

        <label className="text-sm sm:col-span-2">
          <span className="mb-1 block text-slate-700">Canvas Size</span>
          <select
            value={settings.canvasSize}
            onChange={(e) => onChange("canvasSize", e.target.value)}
            className="h-10 w-full rounded border border-slate-300 bg-white px-3 text-slate-700"
          >
            {Object.entries(canvasSizes).map(([key, size]) => (
              <option key={key} value={key}>
                {size.label}
              </option>
            ))}
          </select>
        </label>

        <label className="inline-flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={settings.transparentBackground}
            onChange={(e) => onChange("transparentBackground", e.target.checked)}
          />
          Transparent Background
        </label>

        <label className="inline-flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={settings.goldEffect} onChange={(e) => onChange("goldEffect", e.target.checked)} />
          Gold Effect
        </label>

        <label className="inline-flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={settings.shadow} onChange={(e) => onChange("shadow", e.target.checked)} />
          Shadow
        </label>

        <label className="inline-flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={settings.border} onChange={(e) => onChange("border", e.target.checked)} />
          Border
        </label>
      </div>
    </section>
  );
}
