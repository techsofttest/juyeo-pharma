import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reasons = [
  {
    title: "Industry knowledge",
    text: "Understanding pharmaceutical markets and business requirements.",
  },
  {
    title: "Product sourcing",
    text: "Connecting businesses with suitable pharmaceutical manufacturers and suppliers.",
  },
  {
    title: "Global market reach",
    text: "Exploring opportunities across domestic and international markets.",
  },
  {
    title: "Reliable network",
    text: "Building connections with manufacturers, exporters, importers and distributors.",
  },
  {
    title: "Professional coordination",
    text: "Supporting supplier communication, commercial discussions and export activities.",
  },
  {
    title: "Competitive sourcing",
    text: "Focusing on competitive product pricing and cost-effective sourcing solutions.",
  },
];

export function WhyJuyeoSection() {
  return (
    <section className="bg-neutral-50 py-24 sm:py-32">
      <div className="container-main">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Why JUYEO"
              title={
                <>
                  Business relationships deserve
                  <span className="text-brand"> a thoughtful approach.</span>
                </>
              }
            />
          </div>

          <div className="flex flex-col gap-5 lg:col-span-5 lg:items-end lg:pb-2 lg:text-right">
            <p className="max-w-md text-lg leading-relaxed text-muted">
              We focus on understanding the commercial, product and market
              requirements behind every potential business opportunity.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item, index) => (
            <div key={item.title} className="py-7">
              <div className="flex items-start justify-between">
                <h3 className="font-heading text-xl font-bold text-ink">
                  {item.title}
                </h3>
                <span className="font-heading text-sm font-bold text-brand">
                  0{index + 1}
                </span>
              </div>
              <p className="mt-3 text-lg leading-relaxed text-muted">
                {item.text}
              </p>
            </div>
          ))}

        </div>

        <div className="mt-10 flex justify-center">
          <Button href="#contact" variant="secondary" size="md">
            Know more
          </Button>
        </div>
      </div>
    </section>
  );
}
