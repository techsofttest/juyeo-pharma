"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen bg-brand-ink pt-28">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=2400&q=90"
          alt="Healthcare research and pharmaceutical science"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/25" />
      </div>

      <div className="container-main relative z-10 flex min-h-[calc(100vh-7rem)] flex-col justify-center pb-20 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          className="max-w-4xl"
        >
          <h1 className="font-heading text-5xl font-semibold leading-[1.04] tracking-[-0.06em] text-white sm:text-7xl lg:text-6xl">
            Building trust.{" "}
            <br /><span className="text-brand">Connecting</span> global <br />pharma
            markets.
          </h1>

          <div className="mt-10">
            <Button href="#products" variant="white" size="lg">
              Explore our portfolio
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
