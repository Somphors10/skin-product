import { motion } from "framer-motion";
import RoutineSection from "../components/RoutineSection";
import { routineSteps } from "../data/products";
import { pageTransition } from "../lib/animations";

function RoutinePage() {
  return (
    <motion.main
      className="mx-auto max-w-6xl px-6 pb-20 pt-10"
      initial={pageTransition.initial}
      animate={pageTransition.animate}
      exit={pageTransition.exit}
      transition={pageTransition.transition}
    >
      <h1 className="text-3xl font-bold">Skincare Routine</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">
        Follow this daily face routine for balanced and healthy skin.
      </p>

      <div className="mt-8">
        <RoutineSection routineSteps={routineSteps} />
      </div>
    </motion.main>
  );
}

export default RoutinePage;
