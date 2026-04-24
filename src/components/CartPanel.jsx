import { AnimatePresence, motion } from "framer-motion";

function CartPanel({
  isOpen,
  cartEntries,
  totalAmount,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
}) {
  return (
    <AnimatePresence>
      {isOpen ? (
    <motion.aside
      className="fixed inset-0 z-50 bg-black/40 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="ml-auto h-full w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900"
        initial={{ x: 64, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 64, opacity: 0 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
      >
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-xl font-semibold">Your Cart</h3>
          <button
            onClick={onClose}
            className="rounded-lg border border-rose-200 px-3 py-1 text-sm dark:border-slate-700"
          >
            Close
          </button>
        </div>

        {cartEntries.length === 0 ? (
          <p className="text-slate-600 dark:text-slate-300">Your cart is empty.</p>
        ) : (
          <>
            <ul className="space-y-4">
              {cartEntries.map((entry) => (
                <li
                  key={entry.product.id}
                  className="rounded-xl border border-rose-100 p-4 dark:border-slate-800"
                >
                  <p className="font-medium">{entry.product.name}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    ${entry.product.price} each
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onDecrease(entry.product.id)}
                        className="rounded-md border border-rose-200 px-2 dark:border-slate-700"
                      >
                        -
                      </button>
                      <span className="min-w-6 text-center">{entry.quantity}</span>
                      <button
                        onClick={() => onIncrease(entry.product.id)}
                        className="rounded-md border border-rose-200 px-2 dark:border-slate-700"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => onRemove(entry.product.id)}
                      className="text-sm text-rose-600"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-rose-100 pt-4 dark:border-slate-800">
              <p className="flex items-center justify-between text-lg font-semibold">
                <span>Total</span>
                <span>${totalAmount.toFixed(2)}</span>
              </p>
              <button className="mt-4 w-full rounded-full bg-rose-500 px-4 py-2 font-semibold text-white hover:bg-rose-600">
                Checkout
              </button>
            </div>
          </>
        )}
      </motion.div>
    </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}

export default CartPanel;
