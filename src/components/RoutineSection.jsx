import { motion } from "framer-motion";
import { fadeInUp } from "../lib/animations";

function RoutineSection({ routineSteps }) {
  return (
    <motion.section
      id="routine"
      className="rounded-3xl bg-white p-8 shadow-sm dark:bg-slate-900 scroll-mt-24"
      initial={fadeInUp.initial}
      whileInView={fadeInUp.whileInView}
      viewport={fadeInUp.viewport}
      transition={fadeInUp.transition}
    >
      <h2 className="text-2xl font-semibold md:text-3xl">3-Step Daily Routine</h2>
      <p className="mt-3 text-slate-600 dark:text-slate-300">
        Keep it consistent with a minimal routine tailored for healthy, radiant
        skin.
      </p>
      <ol className="mt-5 space-y-3">
        {routineSteps.map((step, idx) => (
          <motion.li
            key={step}
            className="flex items-start gap-3 rounded-xl bg-rose-50 p-4 dark:bg-slate-800"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: idx * 0.08 }}
          >
            <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-rose-500 text-sm font-semibold text-white">
              {idx + 1}
            </span>
            <p className="text-slate-700 dark:text-slate-200">{step}</p>
          </motion.li>
        ))}
      </ol>
    </motion.section>
  );
}

export default RoutineSection;
