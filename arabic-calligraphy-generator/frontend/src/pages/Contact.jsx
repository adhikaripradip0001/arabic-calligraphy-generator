export default function Contact() {
  return (
    <section className="mx-auto w-full max-w-5xl rounded-2xl glass-card p-6 sm:p-10">
      <h1 className="section-title text-3xl text-gold-300">Contact</h1>
      <p className="mt-3 text-gray-300">Have feedback or partnership ideas? Send us a message.</p>

      <form className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="sm:col-span-1">
          <span className="mb-1 block text-sm text-gold-100">Name</span>
          <input
            type="text"
            className="h-11 w-full rounded-md border border-gold-700/35 bg-black/60 px-3 text-white outline-none focus:ring-1 focus:ring-gold-300"
            placeholder="Your name"
          />
        </label>

        <label className="sm:col-span-1">
          <span className="mb-1 block text-sm text-gold-100">Email</span>
          <input
            type="email"
            className="h-11 w-full rounded-md border border-gold-700/35 bg-black/60 px-3 text-white outline-none focus:ring-1 focus:ring-gold-300"
            placeholder="you@example.com"
          />
        </label>

        <label className="sm:col-span-2">
          <span className="mb-1 block text-sm text-gold-100">Message</span>
          <textarea
            rows={5}
            className="w-full rounded-md border border-gold-700/35 bg-black/60 px-3 py-2 text-white outline-none focus:ring-1 focus:ring-gold-300"
            placeholder="Write your message"
          />
        </label>

        <button
          type="button"
          className="sm:col-span-2 inline-flex w-full items-center justify-center rounded-md bg-gold-500 px-4 py-3 text-sm font-semibold text-black hover:bg-gold-300"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
