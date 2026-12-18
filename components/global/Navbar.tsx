"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { navigation } from "./navigation";
import { ProductsDropdown } from "./ProductsDropdown";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  return (
    <header
      onMouseLeave={() => setProductsOpen(false)}
      className="fixed inset-x-0 top-0 z-50 px-6 pt-3 sm:px-12 sm:pt-5"
    >
      <nav className="mx-auto flex max-w-screen-2xl items-center justify-between rounded-2xl bg-white/95 px-5 py-3 shadow-sm backdrop-blur-xl sm:px-7">
        <a href="#home" className="flex shrink-0 items-center">
          <img
            src="/logo/logo.png"
            alt="JUYEO Lifesciences"
            className="h-12 w-auto object-contain sm:h-14"
          />
        </a>

        <div className="hidden items-center gap-5 xl:flex">
          {navigation.map((item) =>
            item.label === "Products" ? (
              <button
                key={item.label}
                type="button"
                onClick={() => setProductsOpen((prev) => !prev)}
                onMouseEnter={() => setProductsOpen(true)}
                aria-expanded={productsOpen}
                className="inline-flex items-center gap-1.5 whitespace-nowrap font-heading text-md font-semibold text-ink underline-offset-4 transition-colors hover:!text-brand hover:!underline"
              >
                {item.label}
                <Plus
                  size={15}
                  className={`transition-transform duration-200 ${
                    productsOpen ? "rotate-45 text-brand" : ""
                  }`}
                />
              </button>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className={`whitespace-nowrap font-heading text-md font-semibold underline-offset-4 transition-colors hover:!text-brand hover:!underline ${
                  item.label === "Home" ? "text-brand-dark" : "text-ink"
                }`}
              >
                {item.label}
              </a>
            )
          )}
        </div>

        <Button
          href="#contact"
          variant="primary"
          size="md"
          className="hidden xl:inline-flex"
        >
          Let's connect
          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Button>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={mobileMenuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-soft text-brand-deep xl:hidden"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <ProductsDropdown
        open={productsOpen}
        onClose={() => setProductsOpen(false)}
      />

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mx-auto mt-2 max-w-screen-2xl rounded-2xl bg-white p-5 shadow-lg xl:hidden"
          >
            <div className="flex flex-col">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="border-b border-line py-4 font-heading text-base font-semibold text-ink transition-colors hover:text-brand"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
