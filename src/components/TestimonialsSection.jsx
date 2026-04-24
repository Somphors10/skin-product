import { motion } from "framer-motion";
import { staggerContainer } from "../lib/animations";

function TestimonialsSection({ testimonials }) {
  return (
    <section className="mb-12">
      <motion.div
        className="mb-5"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35 }}
      >
        <h2 className="text-2xl font-semibold md:text-3xl">What Customers Say</h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Real feedback from people using DermaBloom daily.
        </p>
      </motion.div>

      <motion.div
        className="grid gap-4 md:grid-cols-3"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {testimonials.map((item) => (
          <motion.article
            key={item.name}
            className="rounded-2xl border border-white/70 bg-white/80 p-5 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/75"
            variants={{
              hidden: { opacity: 0, y: 18 },
              show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
            }}
            whileHover={{ y: -4 }}
          >
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              "{item.quote}"
            </p>
            <p className="mt-4 font-semibold">{item.name}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{item.role}</p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

export default TestimonialsSection;
