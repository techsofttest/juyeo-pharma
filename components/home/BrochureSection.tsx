import { Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function BrochureSection() {
  return (
    <section id="brochure" className="bg-paper py-24 sm:py-32">
      <div className="container-main">
        <div className="relative overflow-hidden rounded-[2rem] bg-neutral-900 p-8 sm:p-14 lg:p-20">
          <video
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          >
            <source src="/banner-video/b2.mp4" type="video/mp4" />
          </video>
          <div className="pointer-events-none absolute inset-0 bg-neutral-900/60" />

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SectionLabel variant="dark">Company profile</SectionLabel>

              <h2 className="font-heading text-3xl font-semibold leading-tight tracking-[-0.045em] text-white sm:text-4xl lg:text-5xl">
                Discover the JUYEO approach.
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl">
                Explore our business activities, product portfolio and
                approach to pharmaceutical business development.
              </p>

              <div className="mt-9">
                <Button
                  href="/brochure/juyeo-company-profile.pdf"
                  download
                  variant="white"
                  size="lg"
                >
                  Download company brochure
                  <Download
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-y-0.5"
                  />
                </Button>
              </div>
            </div>
{/* 
            <div className="relative mx-auto flex h-64 w-48 rotate-[-6deg] items-center justify-center rounded-2xl bg-white p-5 shadow-none sm:h-80 sm:w-60">
              <div className="flex h-full w-full flex-col justify-between bg-brand-pale p-5">
                <div>
                  <img
                    src="/logo/logo.png"
                    alt="JUYEO logo"
                    className="h-12 w-auto object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-bold leading-tight text-gray-900">
                    Connecting global pharma markets.
                  </h3>
                  <div className="mt-4 h-1 w-12 bg-brand" />
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
