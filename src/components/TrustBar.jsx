import { motion } from "framer-motion";

function TrustBar({ highlights }) {
  return (
    <motion.section
      className="mb-12 grid gap-3 rounded-2xl border border-white/60 bg-white/70 p-4 shadow-sm backdrop-blur md:grid-cols-4 dark:border-slate-800 dark:bg-slate-900/70"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      {highlights.map((item) => (
        <div
          key={item}
          className="rounded-xl bg-rose-50/70 px-4 py-3 text-center text-sm font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          {item}
        </div>
      ))}
    </motion.section>
  );
}

export default TrustBar;
