"use client";

import { useEffect, useState } from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const footerColumns = [
  {
    title: "About Us",
    links: [
      { label: "Who we are", href: "#about" },
      { label: "Quality & Documentation", href: "#certifications" },
      { label: "Company Brochure", href: "#brochure" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Our Focus",
    links: [
      { label: "Product Sourcing", href: "#products" },
      { label: "Manufacturer Identification", href: "#contact" },
      { label: "Supplier Coordination", href: "#contact" },
      { label: "International Trade", href: "#contact" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Nutraceuticals", href: "#products" },
      { label: "Herbal & Ayurvedic", href: "#products" },
      { label: "Pharmaceuticals", href: "#products" },
      { label: "Medical Devices", href: "#products" },
    ],
  },
  {
    title: "Stay Connected",
    links: [
      { label: "Insights & Perspectives", href: "#blog" },
      { label: "Download Brochure", href: "#brochure" },
      { label: "Contact us", href: "#contact" },
    ],
  },
];

export function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer>
      {/* Top Light Section */}
      <div className="bg-neutral-50 text-ink">
        <div className="container-main py-14">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-gray-200 pb-8">
            <div className="flex flex-wrap items-center gap-6">
              <span className="font-heading text-base font-medium text-muted">
                Follow us
              </span>
              <div className="flex items-center gap-5 text-brand-ink">
                <a
                  href="#contact"
                  aria-label="Facebook"
                  className="transition-colors hover:text-brand"
                >
                  <FaFacebook size={20} />
                </a>
                <a
                  href="#contact"
                  aria-label="YouTube"
                  className="transition-colors hover:text-brand"
                >
                  <FaYoutube size={22} />
                </a>
                <a
                  href="#contact"
                  aria-label="Instagram"
                  className="transition-colors hover:text-brand"
                >
                  <FaInstagram size={20} />
                </a>
                <a
                  href="#contact"
                  aria-label="LinkedIn"
                  className="transition-colors hover:text-brand"
                >
                  <FaLinkedin size={20} />
                </a>
              </div>
            </div>

            <a href="#home" className="shrink-0">
              <img
                src="/logo/logo.png"
                alt="JUYEO Lifesciences"
                className="h-10 w-auto object-contain sm:h-16"
              />
            </a>
          </div>

          <ScrollReveal className="mt-12 grid grid-cols-2 gap-10 lg:grid-cols-4">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="font-heading text-base font-bold text-gray-900">
                  {column.title}
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-base text-muted transition-colors hover:text-gray-900 hover:underline"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </div>

      {/* Bottom Dark Brand Bar */}
      <div className="bg-brand-ink text-white">
        <div className="container-main py-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-base font-medium text-white/90">
              <a href="#certifications" className="hover:underline">
                Quality Policy
              </a>
              <a href="#faq" className="hover:underline">
                Terms of Use
              </a>
              <a href="#contact" className="hover:underline">
                Data Privacy
              </a>
            </div>

            <p className="font-heading text-xl font-semibold italic tracking-tight text-brand">
              Building Trust. Connecting Global Pharma Markets.
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/10 pt-5 text-sm text-white/80">
            <p>
              © {currentYear} JUYEO Lifesciences Pvt. Ltd. All rights reserved.
            </p>
            <span aria-hidden="true" className="text-white/40">
              |
            </span>
            <a
              href="https://www.techsoftweb.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-normal underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Web Design Company Techsoft
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
