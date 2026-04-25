import { Link } from "react-router-dom";

export default function ArabicTattooGenerator() {
  return (
    <section className="mx-auto w-full max-w-5xl rounded-2xl glass-card p-6 sm:p-10">
      <h1 className="section-title text-3xl text-gold-300">Arabic Tattoo Generator</h1>
      <p className="mt-4 text-gray-200">
        Build Arabic tattoo name concepts with stylish scripts and high-contrast visuals. Always verify tattoo spelling with a
        native expert before inking.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-md bg-gold-500 px-5 py-3 text-sm font-semibold text-black hover:bg-gold-300"
      >
        Start Tattoo Design
      </Link>
    </section>
  );
}
