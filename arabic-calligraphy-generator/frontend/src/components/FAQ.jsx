const faqItems = [
  {
    q: "What is an Arabic calligraphy generator?",
    a: "It is an online tool that converts text into Arabic-style script and lets you customize the visual design.",
  },
  {
    q: "Can I write my name in Arabic?",
    a: "Yes. Type your name in English or Arabic and the generator will produce an Arabic output preview.",
  },
  {
    q: "Is Arabic transliteration always accurate?",
    a: "Not always. Rule-based transliteration gives a close result, but native spelling can vary by region and context.",
  },
  {
    q: "Can I download the calligraphy as PNG?",
    a: "Yes. Use the Download PNG button to export your design as an image.",
  },
  {
    q: "Can I use this for tattoos?",
    a: "Yes. The tattoo style and customization settings are built for tattoo concept previews.",
  },
  {
    q: "What are the most popular Arabic calligraphy styles?",
    a: "Popular styles include Naskh, Thuluth, Diwani, Kufic, and Ruq'ah.",
  },
  {
    q: "Is this tool free?",
    a: "Yes. This tool is free to use.",
  },
];

export default function FAQ() {
  return (
    <section className="glass-card rounded-2xl p-6">
      <h2 className="section-title text-2xl text-gold-300">Frequently Asked Questions</h2>
      <div className="mt-4 space-y-3">
        {faqItems.map((item) => (
          <details key={item.q} className="rounded-md border border-gold-700/30 bg-black/40 p-4">
            <summary className="cursor-pointer list-none text-sm font-semibold text-gold-100">{item.q}</summary>
            <p className="mt-2 text-sm text-gray-300">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
