import { motion } from "framer-motion";

const examples = ["Pradip", "Ahmed", "Sara", "Muhammad", "Aisha", "Nepal"];

export default function Hero({ onStart, onExampleClick }) {
  return (
    <section className="mx-auto max-w-6xl py-6 sm:py-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
        className="glass-card rounded-2xl p-6 sm:p-10"
      >
        <h1 className="section-title text-3xl leading-tight sm:text-4xl lg:text-5xl">
          <span className="gold-gradient">Arabic Calligraphy Generator</span>
        </h1>
        <p className="mt-4 max-w-3xl text-base text-gray-200 sm:text-lg">
          Write your name in beautiful Arabic calligraphy styles and download it as a high-quality image.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onStart}
            className="rounded-md bg-gradient-to-r from-gold-700 to-gold-300 px-5 py-3 text-sm font-semibold text-black transition hover:brightness-110"
          >
            Start Designing
          </button>
        </div>

        <div className="mt-7 flex flex-wrap gap-2">
          {examples.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => onExampleClick(item)}
              className="rounded-full border border-gold-700/40 bg-black/40 px-4 py-1.5 text-sm text-gold-100 transition hover:border-gold-300 hover:text-gold-300"
            >
              {item}
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
