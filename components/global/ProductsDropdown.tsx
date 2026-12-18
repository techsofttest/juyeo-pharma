"use client";

import { motion, AnimatePresence } from "framer-motion";
import { productGroups } from "@/components/home/ProductsSection";

export function ProductsDropdown({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="mx-auto mt-2 hidden max-w-screen-2xl overflow-hidden rounded-2xl bg-white shadow-xl xl:block"
        >
          <div className="max-h-[72vh] overflow-y-auto p-7">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {productGroups.map((group) => (
              <div key={group.id}>
                <a
                  href="#products"
                  onClick={onClose}
                  className="font-heading text-sm font-bold text-brand-deep transition-colors hover:text-brand"
                >
                  {group.title}
                </a>
                <ul className="mt-3 space-y-1.5">
                  {group.products.map((product) => (
                    <li key={product.name}>
                      <a
                        href="#products"
                        onClick={onClose}
                        className="inline-block text-xs leading-relaxed text-muted underline-offset-4 transition-colors hover:text-brand-deep hover:!underline"
                      >
                        {product.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
