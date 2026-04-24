import { motion } from "framer-motion";

function NewsletterSection() {
  return (
    <motion.section
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-500 to-orange-400 p-8 text-white shadow-xl"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/20 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-8 left-10 h-24 w-24 rounded-full bg-white/20 blur-2xl" />

      <h2 className="text-2xl font-semibold md:text-3xl">
        Get Weekly Skin Tips + 10% Off
      </h2>
      <p className="mt-2 max-w-2xl text-white/90">
        Join our newsletter for dermatologist-backed guidance, launch updates,
        and exclusive offers.
      </p>

      <form className="mt-5 flex flex-col gap-3 md:flex-row">
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full rounded-full border border-white/40 bg-white/20 px-5 py-3 text-sm text-white placeholder:text-white/80 focus:outline-none focus:ring-2 focus:ring-white/50"
        />
        <button
          type="submit"
          className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-rose-600 transition hover:-translate-y-0.5"
        >
          Subscribe
        </button>
      </form>
    </motion.section>
  );
}

export default NewsletterSection;
