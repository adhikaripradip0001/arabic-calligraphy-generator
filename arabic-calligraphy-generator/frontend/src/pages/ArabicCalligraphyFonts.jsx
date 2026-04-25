import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Share2 } from "lucide-react";

const relatedStyles = ["Decorative", "Kids", "Hand Drawn", "Islamic", "Ramadhan", "Display", "Arab", "Dingbats", "Ramadan"];

const symbolFonts = [
  { id: 1, name: "Islamic Icons Collection", license: "Personal Use Free", sample: "﷽ ﷲ ﷺ ۞ ۩ ☪" },
  { id: 2, name: "Quranic Symbols Set", license: "Personal Use Free", sample: "۝ ۞ ۩ ﷲ ٱ" },
  { id: 3, name: "Arabic Ornament Pro", license: "Commercial-use", sample: "✦ ❁ ✶ ✹ ۞" },
];

export default function ArabicCalligraphyFonts() {
  const [query, setQuery] = useState("");
  const [size, setSize] = useState(58);
  const [color, setColor] = useState("#111111");
  const [commercialOnly, setCommercialOnly] = useState(false);
  const [sortBy, setSortBy] = useState("popular");

  const rows = useMemo(() => {
    let data = [...symbolFonts];

    if (commercialOnly) {
      data = data.filter((item) => item.license === "Commercial-use");
    }

    if (sortBy === "new") {
      data = [...data].reverse();
    }

    return data;
  }, [commercialOnly, sortBy]);

  return (
    <section className="mx-auto w-full max-w-6xl rounded-3xl bg-[#dedede] p-4 sm:p-6 lg:p-8">
      <div className="rounded-[28px] bg-[#c8ccd1] p-4 sm:p-6">
        <div className="rounded-[24px] bg-gradient-to-r from-slate-700 to-slate-500 px-6 py-10 text-center sm:px-10 sm:py-14">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Arabic Fonts</h1>
          <p className="mt-4 text-lg text-slate-100">380 free fonts</p>
        </div>

        <div className="mt-5 rounded-2xl bg-[#d8d8d8] p-4">
          <p className="mb-2 text-sm font-semibold text-slate-500">Related Styles</p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {relatedStyles.map((style) => (
              <button
                key={style}
                type="button"
                className="whitespace-nowrap rounded-full bg-[#c6c6c6] px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-[#b9b9b9]"
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-2xl bg-[#d8d8d8] p-4">
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type your own text..."
              className="h-11 rounded-xl border border-[#cfcfcf] bg-[#ececec] px-4 text-sm text-slate-700 outline-none focus:border-slate-500 lg:col-span-4"
            />

            <div className="rounded-xl border border-[#cfcfcf] bg-[#ececec] px-3 py-2 lg:col-span-3">
              <input
                type="range"
                min="32"
                max="96"
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="rounded-xl border border-[#cfcfcf] bg-[#ececec] px-3 py-2 lg:col-span-1">
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="h-7 w-full rounded border border-slate-300"
              />
            </div>

            <label className="flex items-center gap-2 rounded-xl border border-[#cfcfcf] bg-[#ececec] px-3 py-2 text-sm text-slate-700 lg:col-span-2">
              <input type="checkbox" checked={commercialOnly} onChange={(e) => setCommercialOnly(e.target.checked)} />
              Commercial-use
            </label>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-11 rounded-xl border border-[#cfcfcf] bg-[#ececec] px-3 text-sm text-slate-700 outline-none lg:col-span-1"
            >
              <option value="popular">Popular</option>
              <option value="new">New</option>
            </select>

            <button
              type="button"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[#cfcfcf] bg-[#ececec] text-slate-700 lg:col-span-1"
            >
              <Share2 size={16} />
            </button>
          </div>
        </div>

        <div className="mt-4 rounded-2xl bg-[#d8d8d8] p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-slate-700">Islamic Symbols Bar</h2>
            <span className="text-xs text-slate-500">Ad-free clean view</span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
            {["﷽", "ﷲ", "ﷺ", "۞", "۩", "☪", "☾", "❁"].map((symbol) => (
              <button
                key={symbol}
                type="button"
                onClick={() => setQuery((prev) => `${prev} ${symbol}`.trim())}
                className="rounded-xl border border-[#cfcfcf] bg-[#ececec] px-3 py-3 text-center text-2xl text-slate-800 transition hover:bg-white"
              >
                {symbol}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {rows.map((row) => (
            <article key={row.id} className="rounded-2xl bg-[#efefef] p-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <p className="text-lg font-semibold text-slate-700">{row.name}</p>
                <span className="text-sm text-slate-500">{row.license}</span>
              </div>
              <div className="flex items-center gap-3">
                <p
                  dir="rtl"
                  className="flex-1 rounded-xl border border-[#d3d3d3] bg-white px-4 py-4"
                  style={{ color, fontSize: `${size}px`, lineHeight: 1.2 }}
                >
                  {query.trim() || row.sample}
                </p>
                <button type="button" className="rounded-full bg-[#d6d6d6] p-3 text-slate-700 hover:bg-[#cbcbcb]">
                  <Plus size={20} />
                </button>
              </div>
            </article>
          ))}

          {rows.length === 0 && (
            <div className="rounded-2xl bg-[#efefef] p-6 text-center text-slate-600">No commercial fonts found in this demo set.</div>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#d8d8d8] p-4">
          <p className="text-sm text-slate-600">Want to convert names and download PNG calligraphy?</p>
          <Link to="/" className="rounded-full bg-slate-800 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-700">
            Open Generator
          </Link>
        </div>
      </div>
    </section>
  );
}
