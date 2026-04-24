import { AnimatePresence, motion } from "framer-motion";
import { NavLink } from "react-router-dom";

function Navbar({
  cartCount,
  isDarkMode,
  isMenuOpen,
  onCloseMenu,
  onToggleDarkMode,
  onToggleMenu,
  onOpenCart,
}) {
  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition ${
      isActive
        ? "text-rose-600 dark:text-rose-400"
        : "text-slate-600 hover:text-rose-600 dark:text-slate-300 dark:hover:text-rose-400"
    }`;

  return (
    <motion.header
      className="sticky top-0 z-40 border-b border-rose-100 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80"
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <NavLink
          to="/"
          className="text-lg font-semibold tracking-wide text-rose-600 dark:text-rose-400"
        >
          SS Face Skin
        </NavLink>

        <nav className="hidden items-center gap-6 md:flex">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/products" className={navLinkClass}>
            Products
          </NavLink>
          <NavLink to="/routine" className={navLinkClass}>
            Routine
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={onToggleDarkMode}
            type="button"
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-rose-200 transition hover:-translate-y-0.5 dark:border-slate-700"
          >
            {isDarkMode ? (
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 text-amber-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 text-slate-700 dark:text-slate-200"
                fill="currentColor"
              >
                <path d="M21 14.6A9 9 0 1 1 9.4 3a7.5 7.5 0 1 0 11.6 11.6z" />
              </svg>
            )}
          </button>
          <button
            onClick={onOpenCart}
            className="rounded-full bg-rose-500 px-5 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-rose-600"
          >
            Cart ({cartCount})
          </button>
        </div>

        <button
          type="button"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-rose-200 md:hidden dark:border-slate-700"
          onClick={onToggleMenu}
        >
          <span className="relative block h-4 w-5">
            <span
              className={`absolute left-0 top-0 h-0.5 w-5 bg-slate-700 transition dark:bg-slate-200 ${
                isMenuOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[7px] h-0.5 w-5 bg-slate-700 transition dark:bg-slate-200 ${
                isMenuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 top-[14px] h-0.5 w-5 bg-slate-700 transition dark:bg-slate-200 ${
                isMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen ? (
        <motion.div
          className="mx-auto max-w-6xl space-y-2 px-6 pb-4 md:hidden"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <NavLink
            to="/"
            onClick={onCloseMenu}
            className="block w-full rounded-lg border border-rose-200 px-4 py-2 text-left text-sm dark:border-slate-700"
          >
            Home
          </NavLink>
          <NavLink
            to="/products"
            onClick={onCloseMenu}
            className="block w-full rounded-lg border border-rose-200 px-4 py-2 text-left text-sm dark:border-slate-700"
          >
            Products
          </NavLink>
          <NavLink
            to="/routine"
            onClick={onCloseMenu}
            className="block w-full rounded-lg border border-rose-200 px-4 py-2 text-left text-sm dark:border-slate-700"
          >
            Routine
          </NavLink>
          <NavLink
            to="/contact"
            onClick={onCloseMenu}
            className="block w-full rounded-lg border border-rose-200 px-4 py-2 text-left text-sm dark:border-slate-700"
          >
            Contact
          </NavLink>
          <button
            onClick={onToggleDarkMode}
            type="button"
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            className="flex w-full items-center justify-center rounded-lg border border-rose-200 px-4 py-2 dark:border-slate-700"
          >
            {isDarkMode ? (
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 text-amber-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 text-slate-700 dark:text-slate-200"
                fill="currentColor"
              >
                <path d="M21 14.6A9 9 0 1 1 9.4 3a7.5 7.5 0 1 0 11.6 11.6z" />
              </svg>
            )}
          </button>
          <button
            onClick={onOpenCart}
            className="block w-full rounded-lg bg-rose-500 px-4 py-2 text-left text-sm font-medium text-white"
          >
            Open Cart ({cartCount})
          </button>
        </motion.div>
      ) : null}
      </AnimatePresence>
    </motion.header>
  );
}

export default Navbar;
