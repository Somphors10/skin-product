import { motion } from "framer-motion";
import ProductCard from "./ProductCard";
import { fadeInUp, staggerContainer } from "../lib/animations";

function ProductGrid({ products, onAddToCart }) {
  return (
    <motion.section
      id="products"
      className="mb-14 scroll-mt-24"
      initial={fadeInUp.initial}
      whileInView={fadeInUp.whileInView}
      viewport={fadeInUp.viewport}
      transition={fadeInUp.transition}
    >
      <h2 className="text-2xl font-semibold md:text-3xl">Featured Skin Products</h2>
      <motion.div
        className="mt-6 grid gap-5 md:grid-cols-3"
        variants={staggerContainer}
        initial="hidden"
        animate="show"
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </motion.div>
    </motion.section>
  );
}

export default ProductGrid;
