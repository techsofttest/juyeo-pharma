import { Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const faqs = [
  {
    question: "What does JUYEO Lifesciences specialise in?",
    answer:
      "Pharmaceutical business development and international trade — including product sourcing, manufacturer identification, supplier coordination and export facilitation.",
  },
  {
    question: "What product categories do you work with?",
    answer:
      "Nutraceuticals and health supplements, Ayurvedic and herbal supplements, pharmaceuticals, and medical devices and consumables.",
  },
  {
    question: "How can manufacturers or buyers partner with JUYEO?",
    answer:
      "Submit your company details, product specifications or sourcing requirements through our enquiry form and our team will coordinate next steps.",
  },
  {
    question: "How are certifications and quality requirements handled?",
    answer:
      "We work with qualified Indian manufacturers whose product-specific certifications and quality systems are evaluated for each destination market.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="bg-neutral-50 py-24 sm:py-32">
      <div className="container-main">
        <div className="grid gap-14 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Frequently asked questions"
              title={
                <>
                  Questions worth answering.
                </>
              }
              description="A little more information about our business, product portfolio and approach to partnerships."
            />

            <div className="mt-8">
              <Button href="#contact" variant="secondary" size="md">
                Know more
              </Button>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-7">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                name="faq-accordion"
                className="group py-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6">
                  <span className="flex items-start gap-5">
                    <span className="font-heading text-sm font-bold text-gray-700">
                      0{index + 1}
                    </span>
                    <span className="font-heading text-lg font-bold leading-snug text-ink sm:text-xl">
                      {faq.question}
                    </span>
                  </span>

                  <span className="shrink-0 text-gray-800 transition-transform duration-200 group-open:rotate-45">
                    <Plus size={20} />
                  </span>
                </summary>

                <div className="pb-2 pl-10 pr-12 pt-5">
                  <p className="text-base leading-relaxed text-muted sm:text-lg">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
