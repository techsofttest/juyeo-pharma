import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

const documentationItems = [
  {
    title: "FSSAI",
    subtitle: "Food safety documentation",
    logo: "/qa-documentation/fssai.png",
  },
  {
    title: "IEC",
    subtitle: "Import Export Code",
    logo: "/qa-documentation/iec.png",
  },
  {
    title: "ISO",
    subtitle: "Quality management standards",
    logo: "/qa-documentation/iso.png",
  },
  {
    title: "Company registration",
    subtitle: "Corporate documentation",
    logo: "/qa-documentation/gst.png",
  },
];

export function CertificationsSection() {
  return (
    <section id="certifications" className="bg-white py-24 sm:py-32">
      <div className="container-main">
        <ScrollReveal className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionLabel>Quality & documentation</SectionLabel>

            <h2 className="font-heading text-3xl font-semibold leading-[1.15] tracking-[-0.045em] text-ink sm:text-4xl lg:text-5xl">
              Trust begins with transparency.
            </h2>

            <p className="mt-7 text-xl leading-relaxed text-muted">
              We work with qualified Indian manufacturers whose product-specific
              certifications, quality systems and regulatory approvals are
              evaluated for each destination market.
            </p>

            <div className="mt-8">
              <Button href="#contact" variant="secondary" size="md">
                Know more
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            {documentationItems.map((item) => (
              <div
                key={item.title}
                className="flex min-h-52 flex-col justify-between rounded-[1.5rem] border border-brand/25 bg-white p-6 text-gray-900 sm:p-8"
              >
                <img
                  src={item.logo}
                  alt={`${item.title} logo`}
                  className="h-12 w-auto self-start object-contain rounded-sm"
                />
                <div>
                  <h3 className="font-heading text-xl font-bold sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* <div className="mt-10 rounded-2xl bg-brand-pale p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <ShieldCheck className="mt-1 shrink-0 text-gray-800" size={25} />
            <p className="text-base leading-relaxed text-gray-800 sm:text-lg">
              <strong>Important:</strong> The documents listed here represent
              the documentation categories mentioned in the company brief.
              Display actual certificate scans, registration details and
              certificate numbers only after verification. Manufacturer
              certifications must be identified as manufacturer-specific,
              not as JUYEO's own certifications.
            </p>
          </div>
        </div> */}
      </div>
    </section>
  );
}
