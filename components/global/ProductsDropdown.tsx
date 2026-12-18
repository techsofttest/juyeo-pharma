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
          className="mx-auto mt-2 hidden max-w-screen-2xl overflow-hidden rounded-2xl bg-white p-6 shadow-xl xl:block"
        >
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {productGroups.map((group) => (
              <a
                key={group.id}
                href="#products"
                onClick={onClose}
                className="group rounded-xl p-4 transition-colors hover:bg-neutral-50"
              >
                <p className="font-heading text-base font-bold text-gray-900 underline-offset-4 group-hover:text-brand group-hover:underline">
                  {group.title}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {group.description}
                </p>
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
