import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <motion.footer
      className="border-t border-rose-100 py-8 dark:border-slate-800"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 text-sm text-slate-600 md:flex-row md:items-center md:justify-between dark:text-slate-300">
        <p>© 2026 DermaBloom. Skincare made simple.</p>
        <div className="flex flex-wrap gap-4">
          <Link to="/" className="transition hover:-translate-y-0.5 hover:text-rose-600">
            About
          </Link>
          <Link
            to="/contact"
            className="transition hover:-translate-y-0.5 hover:text-rose-600"
          >
            Contact
          </Link>
          <Link
            to="/routine"
            className="transition hover:-translate-y-0.5 hover:text-rose-600"
          >
            Privacy
          </Link>
        </div>
      </div>
    </motion.footer>
  );
}

export default Footer;
