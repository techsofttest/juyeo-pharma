"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";

const leadershipPhotos = [
  {
    src: "/leadership/Together Business Photo.JPG",
    alt: "JUYEO Lifesciences leadership team",
  },
  {
    src: "/leadership/Shibu business photo.JPG",
    alt: "Shibu - JUYEO Lifesciences leadership",
  },
  {
    src: "/leadership/Sonali Business Photo.JPG",
    alt: "Sonali - JUYEO Lifesciences leadership",
  },
];

export function LeadershipSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 4500, stopOnInteraction: false }),
  ]);
  const [activeIndex, setActiveIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setActiveIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="bg-neutral-100 py-24 sm:py-32">
      <div className="container-main">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="relative min-h-[32rem] overflow-hidden rounded-[2rem] bg-brand-ink lg:col-span-5">
            <div ref={emblaRef} className="h-full min-h-[32rem] overflow-hidden">
              <div className="flex h-full min-h-[32rem]">
                {leadershipPhotos.map((photo) => (
                  <div
                    key={photo.src}
                    className="relative h-full min-h-[32rem] flex-[0_0_100%]"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="absolute inset-0 h-full w-full object-cover object-top"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-ink/70 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 right-7 z-10 flex items-end justify-between gap-4">
              <div className="text-white">
                <span className="font-heading text-sm uppercase tracking-[0.16em] text-brand-mist">
                  Leadership
                </span>
                <p className="mt-1.5 font-heading text-2xl font-semibold">
                  Company Directors
                </p>

                <div className="mt-3 flex items-center gap-2">
                  {leadershipPhotos.map((photo, index) => (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => emblaApi?.scrollTo(index)}
                      aria-label={`View leadership photo ${index + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        activeIndex === index
                          ? "w-6 bg-white"
                          : "w-1.5 bg-white/45 hover:bg-white/75"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => emblaApi?.scrollPrev()}
                  aria-label="Previous photo"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/20 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-brand-ink"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => emblaApi?.scrollNext()}
                  aria-label="Next photo"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/20 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-brand-ink"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SectionLabel>Leadership</SectionLabel>

            <h2 className="font-heading text-3xl font-semibold leading-tight tracking-[-0.045em] text-brand-ink sm:text-4xl lg:text-5xl">
              Strong partnerships start with a clear purpose.
            </h2>

            <p className="mt-7 text-xl leading-relaxed text-brand-deep">
              At JUYEO Lifesciences, our approach is centred on transparent
              communication, dependable coordination and long-term mutual
              growth across international markets.
            </p>

            <div className="mt-8">
              <Button href="#contact" variant="secondary" size="md">
                Know more
              </Button>
            </div>

            <div className="mt-9 pt-7">
              <div className="flex flex-wrap gap-x-8 gap-y-2">
                <p className="font-heading text-base font-bold text-brand-ink">
                  Shibu Baby Varughese
                </p>
                <p className="font-heading text-base font-bold text-brand-ink">
                  Sonali Shibu Varughese
                </p>
              </div>
              <p className="mt-2 text-base text-muted">
                Directors, JUYEO Lifesciences Pvt. Ltd.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
