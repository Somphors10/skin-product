import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function ProductCard({ product, onAddToCart }) {
  return (
    <motion.article
      className="rounded-2xl border border-rose-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      variants={{
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
      }}
      whileHover={{ y: -6, boxShadow: "0 20px 30px rgba(15,23,42,0.12)" }}
    >
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="h-44 w-full rounded-xl object-cover transition duration-500 hover:scale-[1.02]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-rose-600 shadow-sm dark:bg-slate-900/90">
          {product.badge}
        </span>
      </div>
      <p className="text-sm font-medium text-rose-500">{product.type}</p>
      <h3 className="mt-2 text-xl font-semibold">{product.name}</h3>
      <p className="mt-2 text-slate-600 dark:text-slate-300">{product.description}</p>
      <p className="mt-2 text-sm font-medium text-amber-500">
        {"★".repeat(5)}{" "}
        <span className="text-slate-500 dark:text-slate-400">
          {product.rating} ({product.reviews})
        </span>
      </p>
      <p className="mt-4 text-lg font-semibold text-rose-600">${product.price}</p>
      <div className="mt-4 flex gap-2">
        <Link
          to={`/products/${product.id}`}
          className="rounded-full border border-rose-200 px-4 py-2 text-sm transition hover:-translate-y-0.5 dark:border-slate-700"
        >
          View Details
        </Link>
        <button
          onClick={() => onAddToCart(product.id)}
          className="rounded-full bg-rose-500 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-rose-600"
        >
          Add to Cart
        </button>
      </div>
    </motion.article>
  );
}

export default ProductCard;
