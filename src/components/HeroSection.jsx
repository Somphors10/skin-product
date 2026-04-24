import { motion } from "framer-motion";

function HeroSection() {
  return (
    <section id="home" className="grid gap-10 py-12 md:grid-cols-2 md:items-center">
      <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <p className="mb-3 inline-block rounded-full bg-rose-100 px-4 py-1 text-sm font-medium text-rose-700 dark:bg-rose-900/30 dark:text-rose-300 animate-float">
          Dermatologist-inspired face skincare
        </p>
        <h1 className="text-4xl font-bold leading-tight md:text-5xl">
          Build a simple face routine that actually works.
        </h1>
        <p className="mt-5 max-w-xl text-slate-600 dark:text-slate-300">
          Discover clean, effective face products crafted for hydration,
          brightening, and barrier support. Designed for all face skin types.
        </p>
        <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-300">
          <span className="rounded-full bg-white/80 px-4 py-2 shadow-sm dark:bg-slate-800">
            50K+ Happy Customers
          </span>
          <span className="rounded-full bg-white/80 px-4 py-2 shadow-sm dark:bg-slate-800">
            4.9 Average Rating
          </span>
        </div>
      </motion.div>
      <motion.div
        className="rounded-3xl bg-gradient-to-br from-rose-200 to-orange-100 p-8 shadow-lg dark:from-rose-900/40 dark:to-orange-900/30"
        initial={{ opacity: 0, x: 26 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, delay: 0.1 }}
      >
        <div className="rounded-2xl bg-white p-6 dark:bg-slate-900">
          <h2 className="text-xl font-semibold">Skin Quiz</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            Tell us your concerns and we will recommend the ideal routine in
            under 2 minutes.
          </p>
          <button className="mt-5 rounded-full bg-rose-500 px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-rose-600">
            Start Quiz
          </button>
        </div>
      </motion.div>
    </section>
  );
}

export default HeroSection;
