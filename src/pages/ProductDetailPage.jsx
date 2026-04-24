import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { products } from "../data/products";
import { pageTransition } from "../lib/animations";

function ProductDetailPage({ onAddToCart }) {
  const navigate = useNavigate();
  const { productId } = useParams();
  const product = products.find((item) => String(item.id) === productId);
  const galleryImages = useMemo(() => {
    if (!product) return [];
    if (Array.isArray(product.gallery) && product.gallery.length > 0) {
      return product.gallery;
    }
    return [
      product.image,
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=900&q=80",
    ];
  }, [product]);
  const [activeImage, setActiveImage] = useState("");

  useEffect(() => {
    setActiveImage(galleryImages[0] || "");
  }, [galleryImages]);

  if (!product) {
    return (
      <motion.main
        className="mx-auto max-w-6xl px-6 pb-20 pt-10"
        initial={pageTransition.initial}
        animate={pageTransition.animate}
        exit={pageTransition.exit}
        transition={pageTransition.transition}
      >
        <h1 className="text-3xl font-bold">Product not found</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          This product does not exist.
        </p>
        <Link
          to="/products"
          className="mt-5 inline-flex rounded-full bg-rose-500 px-5 py-2 text-sm font-medium text-white"
        >
          Back to Products
        </Link>
      </motion.main>
    );
  }

  return (
    <motion.main
      className="mx-auto max-w-6xl px-6 pb-20 pt-10"
      initial={pageTransition.initial}
      animate={pageTransition.animate}
      exit={pageTransition.exit}
      transition={pageTransition.transition}
    >
      <div className="mb-6 flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="rounded-full border border-rose-200 bg-white/80 px-4 py-2 text-sm font-medium shadow-sm transition hover:bg-rose-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
        >
          Back to Products
        </button>
        <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700 dark:bg-rose-900/40 dark:text-rose-300">
          {product.type}
        </span>
      </div>

      <section className="overflow-hidden rounded-3xl border border-white/70 bg-white/80 p-5 shadow-xl backdrop-blur md:p-8 dark:border-slate-800 dark:bg-slate-900/80">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <motion.div
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-rose-100 via-orange-50 to-white p-3 dark:from-slate-800 dark:via-slate-900 dark:to-slate-950"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <img
                src={activeImage || product.image}
                alt={product.name}
                className="h-[440px] w-full rounded-xl object-cover transition duration-700 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-x-4 bottom-4 rounded-xl bg-black/30 p-3 text-sm text-white backdrop-blur">
                Clean formula. Daily glow. Skin barrier support.
              </div>
            </motion.div>

            <div className="mt-3 grid grid-cols-3 gap-3">
              {galleryImages.map((image, idx) => (
                <button
                  key={`${product.id}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(image)}
                  className={`overflow-hidden rounded-xl border bg-white/80 p-1 transition dark:bg-slate-900 ${
                    activeImage === image
                      ? "border-rose-500 ring-2 ring-rose-200 dark:border-rose-400 dark:ring-rose-900"
                      : "border-rose-100 dark:border-slate-800"
                  }`}
                  aria-label={`View product image ${idx + 1}`}
                >
                  <img
                    src={image}
                    alt={`${product.name} preview ${idx + 1}`}
                    className="h-20 w-full rounded-lg object-cover opacity-90"
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h1 className="text-3xl font-bold leading-tight md:text-4xl">
              {product.name}
            </h1>
            <div className="mt-2 flex items-center gap-3">
              <p className="text-sm font-medium text-amber-500">
                {"★".repeat(5)} {product.rating}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                ({product.reviews} reviews)
              </p>
            </div>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              {product.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                Dermatologist tested
              </span>
              <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
                Cruelty free
              </span>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
                pH balanced
              </span>
            </div>

            <div className="mt-6 grid gap-4">
              <div className="rounded-2xl border border-rose-100 bg-rose-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/70">
                <h2 className="font-semibold">Key Benefits</h2>
                <ul className="mt-2 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {product.benefits.map((benefit) => (
                    <li key={benefit} className="flex gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-rose-500" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-rose-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <h2 className="font-semibold">Hero Ingredients</h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.ingredients.map((ingredient) => (
                    <span
                      key={ingredient}
                      className="rounded-full border border-rose-200 px-3 py-1 text-xs font-medium dark:border-slate-700"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 flex items-center justify-between rounded-2xl bg-slate-900 px-5 py-4 text-white dark:bg-slate-800">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-300">
                  Price
                </p>
                <p className="text-3xl font-bold text-rose-300">${product.price}</p>
              </div>
              <button
                type="button"
                onClick={() => onAddToCart(product.id)}
                className="rounded-full bg-rose-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-rose-600"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-rose-100 bg-white/95 p-3 shadow-2xl backdrop-blur md:hidden dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Price</p>
            <p className="text-lg font-bold text-rose-600">${product.price}</p>
          </div>
          <button
            type="button"
            onClick={() => onAddToCart(product.id)}
            className="rounded-full bg-rose-500 px-6 py-2.5 text-sm font-semibold text-white"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </motion.main>
  );
}

export default ProductDetailPage;
