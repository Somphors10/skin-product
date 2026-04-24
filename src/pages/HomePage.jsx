import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import FaceConcernFinder from "../components/FaceConcernFinder";
import HeroSection from "../components/HeroSection";
import NewsletterSection from "../components/NewsletterSection";
import ProductGrid from "../components/ProductGrid";
import RoutineSection from "../components/RoutineSection";
import TestimonialsSection from "../components/TestimonialsSection";
import TrustBar from "../components/TrustBar";
import {
  products,
  routineSteps,
  testimonials,
  trustHighlights,
} from "../data/products";
import { pageTransition } from "../lib/animations";

function HomePage({ onAddToCart }) {
  return (
    <motion.main
      className="mx-auto max-w-6xl px-6 pb-20"
      initial={pageTransition.initial}
      animate={pageTransition.animate}
      exit={pageTransition.exit}
      transition={pageTransition.transition}
    >
      <HeroSection />
      <TrustBar highlights={trustHighlights} />
      <ProductGrid products={products.slice(0, 3)} onAddToCart={onAddToCart} />
      <div className="-mt-8 mb-12 flex justify-center">
        <Link
          to="/products"
          className="rounded-full border border-rose-200 bg-white/80 px-6 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-rose-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          See All Products
        </Link>
      </div>
      <FaceConcernFinder onAddToCart={onAddToCart} />
      <RoutineSection routineSteps={routineSteps} />
      <TestimonialsSection testimonials={testimonials} />
      <NewsletterSection />
    </motion.main>
  );
}

export default HomePage;
