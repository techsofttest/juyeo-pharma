"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const articles = [
  {
    category: "Global trade",
    title: "Understanding the evolving landscape of global pharmaceutical trade",
    description:
      "Exploring the importance of market knowledge, supplier relationships and international business coordination.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
    date: "Industry insights",
  },
  {
    category: "Supply chain",
    title: "Why dependable supplier networks matter in pharmaceutical sourcing",
    description:
      "How effective coordination and product-specific requirements contribute to stronger business relationships.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85",
    date: "Business perspectives",
  },
  {
    category: "Healthcare",
    title: "Exploring opportunities across pharmaceutical product categories",
    description:
      "A closer look at the diverse product segments shaping pharmaceutical business opportunities.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85",
    date: "Market overview",
  },
];

export function BlogSection() {
  return (
    <section id="blog" className="bg-paper py-24 sm:py-32">
      <div className="container-main">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Insights & perspectives"
            title={
              <>
                Understanding an
                <span className="text-brand"> evolving industry.</span>
              </>
            }
            description="Perspectives on pharmaceutical business, sourcing, supply networks and international markets."
          />

          <Button href="#contact" variant="secondary" size="md">
            Read more
          </Button>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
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
                <div className="relative aspect-[5/4] overflow-hidden rounded-[1.5rem]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-brand-ink/10 transition-colors group-hover:bg-transparent" />
                  <span className="absolute bottom-5 left-5 rounded-full bg-white px-4 py-2 font-heading text-xs font-bold text-brand-deep">
                    {article.category}
                  </span>
                </div>

                <p className="mt-6 font-heading text-xs font-semibold uppercase tracking-[0.15em] text-brand-dark">
                  {article.date}
                </p>

                <h3 className="mt-3 font-heading text-2xl font-bold leading-snug tracking-tight text-ink transition-colors group-hover:text-brand-dark">
                  {article.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-muted">
                  {article.description}
                </p>

                <div className="mt-6 flex items-center gap-3 font-heading text-sm font-bold text-brand-dark">
                  Read more
                  <ArrowUpRight size={17} />
                </div>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
