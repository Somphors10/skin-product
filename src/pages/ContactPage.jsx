import { motion } from "framer-motion";
import { pageTransition } from "../lib/animations";

function ContactPage() {
  return (
    <motion.main
      className="mx-auto max-w-6xl px-6 pb-20 pt-10"
      initial={pageTransition.initial}
      animate={pageTransition.animate}
      exit={pageTransition.exit}
      transition={pageTransition.transition}
    >
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-500 via-rose-500 to-orange-400 p-8 text-white shadow-xl md:p-10">
        <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-14 left-10 h-36 w-36 rounded-full bg-white/20 blur-3xl" />
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/80">
          DermaBloom Support
        </p>
        <h1 className="mt-2 text-3xl font-bold md:text-4xl">Contact Our Face Care Team</h1>
        <p className="mt-3 max-w-2xl text-white/90">
          Need routine advice, product guidance, or order help? Send us a
          message and our skincare team will get back to you quickly.
        </p>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <motion.div
          className="space-y-4 rounded-2xl border border-rose-100 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/80"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
        >
          <div className="rounded-xl bg-rose-50 p-4 dark:bg-slate-800">
            <p className="text-xs font-semibold uppercase tracking-wide text-rose-500">
              Email
            </p>
            <p className="mt-1 font-medium">support@dermabloom.com</p>
          </div>
          <div className="rounded-xl bg-rose-50 p-4 dark:bg-slate-800">
            <p className="text-xs font-semibold uppercase tracking-wide text-rose-500">
              Phone
            </p>
            <p className="mt-1 font-medium">+1 (555) 010-7890</p>
          </div>
          <div className="rounded-xl bg-rose-50 p-4 dark:bg-slate-800">
            <p className="text-xs font-semibold uppercase tracking-wide text-rose-500">
              Working Hours
            </p>
            <p className="mt-1 font-medium">Mon - Fri, 9:00 AM - 6:00 PM</p>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Typical response time: within 24 hours.
          </p>
        </motion.div>

        <motion.form
          className="rounded-2xl border border-rose-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: 0.05 }}
        >
          <h2 className="text-xl font-semibold">Send Us a Message</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Fill out the form and we will contact you shortly.
          </p>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <input
              type="text"
              placeholder="Full name"
              className="rounded-xl border border-rose-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 dark:border-slate-700 dark:bg-slate-950"
            />
            <input
              type="email"
              placeholder="Email address"
              className="rounded-xl border border-rose-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 dark:border-slate-700 dark:bg-slate-950"
            />
          </div>

          <input
            type="text"
            placeholder="Subject"
            className="mt-3 w-full rounded-xl border border-rose-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 dark:border-slate-700 dark:bg-slate-950"
          />

          <textarea
            rows="5"
            placeholder="Tell us how we can help..."
            className="mt-3 w-full rounded-xl border border-rose-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 dark:border-slate-700 dark:bg-slate-950"
          />

          <button
            type="submit"
            className="mt-4 rounded-full bg-rose-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-rose-600"
          >
            Send Message
          </button>
        </motion.form>
      </section>
    </motion.main>
  );
}

export default ContactPage;
