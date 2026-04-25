import { Link } from "react-router-dom";

export default function ArabicNameGenerator() {
  return (
    <section className="mx-auto w-full max-w-5xl rounded-2xl glass-card p-6 sm:p-10">
      <h1 className="section-title text-3xl text-gold-300">Arabic Name Generator</h1>
      <p className="mt-4 text-gray-200">
        Use our Arabic Name Generator to convert your English name into elegant Arabic-style calligraphy. Pick your favorite
        style, adjust colors and layout, then export as PNG.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-md bg-gold-500 px-5 py-3 text-sm font-semibold text-black hover:bg-gold-300"
      >
        Open Generator
      </Link>
    </section>
  );
}
