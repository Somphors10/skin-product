import { motion } from "framer-motion";
import { useState } from "react";
import ProductGrid from "../components/ProductGrid";
import { products } from "../data/products";
import { pageTransition } from "../lib/animations";

function ProductsPage({ onAddToCart }) {
  const INITIAL_VISIBLE_PRODUCTS = 6;
  const LOAD_MORE_COUNT = 3;
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_PRODUCTS);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [sortBy, setSortBy] = useState("featured");

  const productTypes = ["All", ...new Set(products.map((item) => item.type))];

  const filteredProducts = products
    .filter((item) => {
      const matchesSearch = item.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesType = selectedType === "All" || item.type === selectedType;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return a.id - b.id;
    });

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMoreProducts = visibleCount < filteredProducts.length;

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedType("All");
    setSortBy("featured");
    setVisibleCount(INITIAL_VISIBLE_PRODUCTS);
  };

  return (
    <motion.main
      className="mx-auto max-w-6xl px-6 pb-20 pt-10"
      initial={pageTransition.initial}
      animate={pageTransition.animate}
      exit={pageTransition.exit}
      transition={pageTransition.transition}
    >
      <h1 className="text-3xl font-bold">Our Products</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">
        Explore targeted face skincare for cleansing, treatment, and hydration.
      </p>

      <section className="mt-6 rounded-2xl border border-rose-100 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
        <div className="grid gap-3 md:grid-cols-4">
          <input
            type="text"
            value={searchTerm}
            onChange={(event) => {
              setSearchTerm(event.target.value);
              setVisibleCount(INITIAL_VISIBLE_PRODUCTS);
            }}
            placeholder="Search products..."
            className="rounded-xl border border-rose-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 dark:border-slate-700 dark:bg-slate-950"
          />

          <select
            value={selectedType}
            onChange={(event) => {
              setSelectedType(event.target.value);
              setVisibleCount(INITIAL_VISIBLE_PRODUCTS);
            }}
            className="rounded-xl border border-rose-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 dark:border-slate-700 dark:bg-slate-950"
          >
            {productTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(event) => {
              setSortBy(event.target.value);
              setVisibleCount(INITIAL_VISIBLE_PRODUCTS);
            }}
            className="rounded-xl border border-rose-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 dark:border-slate-700 dark:bg-slate-950"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name: A-Z</option>
          </select>

          <button
            type="button"
            onClick={resetFilters}
            className="rounded-xl border border-rose-200 px-3 py-2 text-sm font-medium transition hover:bg-rose-50 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            Reset
          </button>
        </div>

        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          Showing {visibleProducts.length} of {filteredProducts.length} results
        </p>
      </section>

      <div className="mt-8">
        <ProductGrid products={visibleProducts} onAddToCart={onAddToCart} />
      </div>

      {filteredProducts.length === 0 ? (
        <p className="mt-4 text-center text-sm text-slate-500 dark:text-slate-400">
          No products found. Try another keyword or filter.
        </p>
      ) : null}

      {hasMoreProducts ? (
        <div className="-mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + LOAD_MORE_COUNT)}
            className="rounded-full bg-rose-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-rose-600"
          >
            Load More Products
          </button>
        </div>
      ) : null}
    </motion.main>
  );
}

export default ProductsPage;
