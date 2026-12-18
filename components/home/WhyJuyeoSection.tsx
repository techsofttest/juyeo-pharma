"use client";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reasons = [
  {
    title: "Industry knowledge",
    description:
      "Understanding pharmaceutical markets and business requirements.",
    image: "/why-juyeo/industry-knowledge.jpg",
  },
  {
    title: "Product sourcing",
    description:
      "Connecting businesses with suitable pharmaceutical manufacturers and suppliers.",
    image: "/why-juyeo/product-sourcing.jpg",
  },
  {
    title: "Global market reach",
    description:
      "Exploring opportunities across domestic and international markets.",
    image: "/why-juyeo/global-reach.jpg",
  },
  {
    title: "Reliable network",
    description:
      "Building connections with manufacturers, exporters, importers and distributors.",
    image: "/why-juyeo/reliable-network.jpg",
  },
  {
    title: "Professional coordination",
    description:
      "Supporting supplier communication, commercial discussions and export activities.",
    image: "/why-juyeo/coordination.jpg",
  },
  {
    title: "Competitive sourcing",
    description:
      "Focusing on competitive product pricing and cost-effective sourcing solutions.",
    image: "/why-juyeo/competitive-sourcing.jpg",
  },
];

export function WhyJuyeoSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [Autoplay({ delay: 4500, stopOnInteraction: false })]
  );

  return (
    <section className="bg-neutral-50 py-24 sm:py-32">
      <div className="container-main">
        <ScrollReveal className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Why JUYEO"
              title={
                <>
                  Business relationships deserve a thoughtful approach.
                </>
              }
            />
          </div>

          <div className="flex flex-col gap-5 lg:col-span-5 lg:items-end lg:pb-2 lg:text-right">
            <p className="max-w-md text-lg leading-relaxed text-muted">
              We focus on understanding the commercial, product and market
              requirements behind every potential business opportunity.
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                aria-label="Previous slide"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 bg-white text-gray-800 transition-colors hover:bg-gray-900 hover:text-white"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                aria-label="Next slide"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 bg-white text-gray-800 transition-colors hover:bg-gray-900 hover:text-white"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </ScrollReveal>

        <div ref={emblaRef} className="mt-12 overflow-hidden">
          <div className="-ml-5 flex">
            {reasons.map((item) => (
              <div
                key={item.title}
                className="flex-[0_0_100%] pl-5 sm:flex-[0_0_50%] lg:flex-[0_0_28.5714%]"
              >
                <a href="#contact" className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden bg-neutral-200 rounded-lg">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-gray-900 underline-offset-4 group-hover:underline">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-800 sm:text-base">
                    {item.description}
                  </p>
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Button href="#contact" variant="secondary" size="lg">
            Know more
          </Button>
        </div>
      </div>
    </section>
  );
}
