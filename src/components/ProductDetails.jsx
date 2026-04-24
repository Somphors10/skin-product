import { motion } from "framer-motion";

function ProductDetails({ product, onClose, onAddToCart }) {
  if (!product) {
    return (
      <motion.section
        className="rounded-2xl border border-dashed border-rose-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h3 className="text-xl font-semibold">Product Detail</h3>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Select a product to see ingredient list and key benefits.
        </p>
      </motion.section>
    );
  }

  return (
    <motion.section
      className="rounded-2xl border border-rose-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      key={product.id}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-medium text-rose-500">{product.type}</p>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full border border-rose-200 px-3 py-1 text-xs font-medium text-slate-700 transition hover:bg-rose-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Close
        </button>
      </div>
      <img
        src={product.image}
        alt={product.name}
        className="mb-4 h-64 w-full rounded-xl object-cover"
      />
      <h3 className="mt-1 text-2xl font-semibold">{product.name}</h3>
      <p className="mt-3 text-slate-600 dark:text-slate-300">{product.description}</p>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div>
          <h4 className="font-semibold">Benefits</h4>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
            {product.benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Ingredients</h4>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
            {product.ingredients.map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <p className="text-xl font-semibold text-rose-600">${product.price}</p>
        <button
          onClick={() => onAddToCart(product.id)}
          className="rounded-full bg-rose-500 px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-rose-600"
        >
          Add to Cart
        </button>
      </div>
    </motion.section>
  );
}

export default ProductDetails;
