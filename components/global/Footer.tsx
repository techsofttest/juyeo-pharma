"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { navigation } from "./navigation";

export function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-brand-ink text-white">
      <div className="container-main py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex rounded-xl bg-white p-3">
              <img
                src="/logo/logo.png"
                alt="JUYEO Lifesciences logo"
                className="h-14 w-auto object-contain"
              />
            </div>

            <p className="mt-7 max-w-md text-lg leading-relaxed text-white/85">
              Building Trust, Connecting Global Pharma Markets.
              Creating meaningful pharmaceutical business connections
              through sourcing, coordination and international trade.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-brand">
              Explore
            </h3>

            <div className="mt-6 flex flex-col gap-4">
              {navigation.slice(0, 4).map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-base text-white/85 transition-colors hover:text-brand"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-brand">
              Information
            </h3>

            <div className="mt-6 flex flex-col gap-4">
              {navigation.slice(4).map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-base text-white/85 transition-colors hover:text-brand"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-brand">
              Let's connect
            </h3>

            <p className="mt-6 text-base leading-relaxed text-white/85">
              Have a product requirement or a business opportunity to
              discuss? Get in touch with our team.
            </p>

            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-3 font-heading text-sm font-bold text-white transition-colors hover:text-brand"
            >
              Contact JUYEO <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-5 border-t border-white/15 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-white/80">
            © {currentYear} JUYEO Lifesciences Pvt. Ltd. All
            rights reserved.
          </p>

          <p className="font-heading text-sm font-medium text-white/90">
            Building Trust. Connecting Global Pharma Markets.
          </p>
        </div>
      </div>
    </footer>
  );
}
