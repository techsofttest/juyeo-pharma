"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const articles = [
  {
    category: "Global trade",
    title: "Understanding the evolving landscape of global pharmaceutical trade",
    description:
      "Exploring the importance of market knowledge, supplier relationships and international business coordination.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
    date: "December 12, 2026",
  },
  {
    category: "Supply chain",
    title: "Why dependable supplier networks matter in pharmaceutical sourcing",
    description:
      "How effective coordination and product-specific requirements contribute to stronger business relationships.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85",
    date: "November 28, 2026",
  },
  {
    category: "Healthcare",
    title: "Exploring opportunities across pharmaceutical product categories",
    description:
      "A closer look at the diverse product segments shaping pharmaceutical business opportunities.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85",
    date: "November 10, 2026",
  },
  {
    category: "Quality & Compliance",
    title: "Navigating international regulatory standards in pharma exports",
    description:
      "Key documentation and quality considerations when connecting manufacturers with global markets.",
    image: "/why-juyeo/product-sourcing.jpg",
    date: "October 24, 2026",
  },
];

export function BlogSection() {
  return (
    <section id="blog" className="bg-paper py-24 sm:py-32">
      <div className="container-main">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-7">
            <SectionHeading
              eyebrow="Insights & perspectives"
              title="Understanding an evolving industry."
            />
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="flex flex-col gap-5 lg:col-span-5 lg:items-end lg:pb-2 lg:text-right">
            <p className="max-w-md text-lg leading-relaxed text-muted">
              Perspectives on pharmaceutical business, sourcing, supply networks
              and international markets.
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((article, index) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <a href="#contact" className="block">
                <div className="relative aspect-[5/4] overflow-hidden rounded-lg">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-brand-ink/10 transition-colors group-hover:bg-transparent" />
                  <span className="absolute bottom-5 left-5 rounded-full bg-white px-4 py-2 font-heading text-xs font-bold text-gray-900">
                    {article.category}
                  </span>
                </div>

                <p className="mt-6 font-heading text-xs font-semibold uppercase tracking-[0.15em] text-gray-700">
                  {article.date}
                </p>

                <h3 className="mt-3 font-heading text-2xl font-bold leading-snug tracking-tight text-ink transition-colors group-hover:text-gray-700">
                  {article.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-muted">
                  {article.description}
                </p>

                <div className="mt-6 flex items-center gap-3 font-heading text-sm font-bold text-gray-900">
                  Read more
                  <ArrowUpRight size={17} />
                </div>
              </a>
            </motion.article>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Button href="#contact" variant="secondary" size="lg">
            Read more
          </Button>
        </div>
      </div>
    </section>
  );
}
