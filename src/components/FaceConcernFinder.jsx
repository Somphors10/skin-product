import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { faceConcerns, products } from "../data/products";

function FaceConcernFinder({ onAddToCart }) {
  const [activeConcernId, setActiveConcernId] = useState(faceConcerns[0].id);

  const activeConcern = useMemo(
    () => faceConcerns.find((item) => item.id === activeConcernId),
    [activeConcernId]
  );

  const recommendedProducts = useMemo(() => {
    if (!activeConcern) return [];
    return activeConcern.recommendedProductIds
      .map((id) => products.find((item) => item.id === id))
      .filter(Boolean);
  }, [activeConcern]);

  return (
    <motion.section
      className="mb-12 rounded-3xl border border-rose-100 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/80"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-2xl font-semibold md:text-3xl">Face Concern Finder</h2>
      <p className="mt-2 text-slate-600 dark:text-slate-300">
        Pick your main face concern and get a simple product shortlist.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {faceConcerns.map((concern) => (
          <button
            key={concern.id}
            type="button"
            onClick={() => setActiveConcernId(concern.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              concern.id === activeConcernId
                ? "bg-rose-500 text-white"
                : "border border-rose-200 bg-white text-slate-700 hover:bg-rose-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            }`}
          >
            {concern.label}
          </button>
        ))}
      </div>

      <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
        {activeConcern?.description}
      </p>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {recommendedProducts.map((product) => (
          <article
            key={product.id}
            className="rounded-2xl border border-rose-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-32 w-full rounded-xl object-cover"
            />
            <p className="mt-3 text-sm font-medium text-rose-500">{product.type}</p>
            <h3 className="mt-1 font-semibold">{product.name}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              ${product.price}
            </p>
            <div className="mt-3 flex gap-2">
              <Link
                to={`/products/${product.id}`}
                className="rounded-full border border-rose-200 px-3 py-1.5 text-xs font-medium dark:border-slate-700"
              >
                View
              </Link>
              <button
                type="button"
                onClick={() => onAddToCart(product.id)}
                className="rounded-full bg-rose-500 px-3 py-1.5 text-xs font-medium text-white"
              >
                Add
              </button>
            </div>
          </article>
        ))}
      </div>
    </motion.section>
  );
}

export default FaceConcernFinder;
