import { MoveUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function AboutSection() {
  return (
    <section id="about" className="bg-paper py-24 sm:py-32">
      <div className="container-main">
        <div className="grid items-start gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel>Who we are</SectionLabel>

            <h2 className="font-heading text-3xl font-semibold leading-[1.15] tracking-[-0.045em] text-ink sm:text-4xl lg:text-5xl">
              Connecting businesses.
              <span className="text-brand">
                {" "}Creating opportunities.
              </span>
            </h2>
          </div>

          <div className="pt-3 lg:col-span-5">
            <p className="text-xl leading-relaxed text-ink sm:text-2xl">
              JUYEO Lifesciences connects pharmaceutical manufacturers,
              suppliers and global buyers through dependable sourcing and
              international trade.
            </p>

            <div className="mt-8">
              <Button href="#about-details" variant="secondary" size="md">
                Know more
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-4 md:grid-cols-12">
          <div className="relative min-h-[26rem] overflow-hidden rounded-[2rem] md:col-span-7">
            <img
              src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1500&q=85"
              alt="Healthcare professionals in a modern clinical environment"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/75 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 max-w-lg text-white sm:bottom-10 sm:left-10">
              <h3 className="mt-3 font-heading text-3xl font-semibold leading-tight sm:text-4xl">
                Meaningful connections for a connected healthcare world.
              </h3>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[2rem] bg-brand-soft p-8 sm:p-10 md:col-span-5">
            <div>
              <span className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-brand-dark">
                Our purpose
              </span>
              <h3 className="mt-7 font-heading text-3xl font-semibold leading-tight tracking-tight text-brand-ink sm:text-4xl">
                Better connections begin with better understanding.
              </h3>
              <p className="mt-5 text-lg leading-relaxed text-brand-deep">
                Understanding market requirements, identifying suitable
                partners and coordinating business opportunities with a
                market-oriented approach.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
