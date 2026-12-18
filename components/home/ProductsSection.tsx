"use client";

import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const nutraceuticalImg =
  "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80";
const herbalImg =
  "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80";
const pharmaImg =
  "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=80";
const deviceImg =
  "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=800&q=80";

export const productGroups = [
  {
    id: "nutraceuticals",
    shortTitle: "Nutraceuticals",
    title: "Nutraceuticals & Health Supplements",
    description:
      "A broad portfolio of nutritional formulations designed to support everyday wellness and specialised nutritional needs.",
    products: [
      { name: "Vitamin C (1000 mg) + Zinc Effervescent Tablets", price: "$12.50 / pack", image: nutraceuticalImg },
      { name: "Vitamin D3 + K2 Tablets/Capsules", price: "$14.00 / pack", image: nutraceuticalImg },
      { name: "Sambucus (Elderberry) Syrups", price: "$13.50 / bottle", image: nutraceuticalImg },
      { name: "Omega-3 Fish Oil Softgels (Triple Strength 1000 mg)", price: "$18.00 / bottle", image: nutraceuticalImg },
      { name: "Hydrolyzed Marine/Bovine Collagen Powder", price: "$22.00 / jar", image: nutraceuticalImg },
      { name: "Biotin Gummies", price: "$15.00 / jar", image: nutraceuticalImg },
      { name: "Collagen + Biotin Formulations", price: "$19.50 / jar", image: nutraceuticalImg },
      { name: "One-a-Day Multivitamin & Mineral Capsules (Men/Women)", price: "$13.00 / pack", image: nutraceuticalImg },
      { name: "Economy-Grade Multivitamin & Multimineral Tablets/Capsules", price: "$9.50 / pack", image: nutraceuticalImg },
      { name: "Multivitamin Syrups", price: "$9.80 / bottle", image: nutraceuticalImg },
      { name: "Ferrous Ascorbate (Iron) Syrups", price: "$10.20 / bottle", image: nutraceuticalImg },
      { name: "Calcium + Vitamin D3 Syrups", price: "$10.50 / bottle", image: nutraceuticalImg },
      { name: "Lysine Syrups", price: "$11.00 / bottle", image: nutraceuticalImg },
      { name: "Kids Multivitamin Pectin Gummies", price: "$14.50 / jar", image: nutraceuticalImg },
      { name: "Folic Acid & L-Methylfolate", price: "$12.00 / pack", image: nutraceuticalImg },
      { name: "Iron + Folic Acid Capsules", price: "$11.50 / pack", image: nutraceuticalImg },
      { name: "Iron + L-Methylfolate", price: "$13.80 / pack", image: nutraceuticalImg },
      { name: "Calcium + Magnesium + Vitamin D3", price: "$14.20 / pack", image: nutraceuticalImg },
      { name: "Myo-Inositol + D-Chiro Inositol", price: "$18.50 / pack", image: nutraceuticalImg },
      { name: "Ashwagandha KSM-66 (Standardized Extract)", price: "$17.00 / bottle", image: nutraceuticalImg },
      { name: "Curcumin 95% + Piperine", price: "$16.50 / bottle", image: nutraceuticalImg },
      { name: "Boswellia Serrata Extract", price: "$15.80 / bottle", image: nutraceuticalImg },
      { name: "Standardized Ashwagandha Extract", price: "$14.80 / bottle", image: nutraceuticalImg },
      { name: "Silymarin (Milk Thistle 80%) + Artichoke + Dandelion", price: "$17.50 / bottle", image: nutraceuticalImg },
      { name: "Dual-Release Probiotic (30 Billion CFU) + Prebiotic (Inulin/FOS)", price: "$21.00 / pack", image: nutraceuticalImg },
      { name: "Vitamin D3 (2000–5000 IU) Softgels", price: "$12.80 / bottle", image: nutraceuticalImg },
      { name: "Gelatin-Free Pectin Gummies", price: "$15.50 / jar", image: nutraceuticalImg },
      { name: "Adult Melatonin Pectin Gummies", price: "$16.00 / jar", image: nutraceuticalImg },
      { name: "Effervescent Tablets", price: "$11.80 / tube", image: nutraceuticalImg },
      { name: "Dual-Release Probiotic Formulations", price: "$20.50 / pack", image: nutraceuticalImg },
    ],
  },
  {
    id: "herbal",
    shortTitle: "Herbal & Ayurvedic",
    title: "Ayurvedic & Herbal Health Supplements",
    description:
      "Traditional botanical ingredients and herbal wellness products across a diverse range of applications.",
    products: [
      { name: "Herbal Cough & Cold Lozenges", price: "$6.50 / box", image: herbalImg },
      { name: "Herbal Respiratory Relief Remedies", price: "$11.50 / bottle", image: herbalImg },
      { name: "Sore Throat Relief Products", price: "$8.20 / box", image: herbalImg },
      { name: "Licorice Root Powder", price: "$12.00 / pack", image: herbalImg },
      { name: "Licorice Root Extract", price: "$14.00 / pack", image: herbalImg },
      { name: "Standardized Licorice Concentrates", price: "$16.50 / pack", image: herbalImg },
      { name: "Milk Thistle Extract (Silybum marianum)", price: "$17.50 / bottle", image: herbalImg },
      { name: "Sea Buckthorn Extract", price: "$18.00 / bottle", image: herbalImg },
      { name: "Sea Buckthorn Oil", price: "$21.00 / bottle", image: herbalImg },
      { name: "Sea Buckthorn Wellness Supplements", price: "$19.00 / bottle", image: herbalImg },
      { name: "Herbal Teas and Tisanes", price: "$8.90 / box", image: herbalImg },
      { name: "Ayurvedic Herbal Tea Blends", price: "$9.50 / box", image: herbalImg },
      { name: "Dietary & Wellness Tea Products", price: "$9.80 / box", image: herbalImg },
      { name: "Herbal Extracts", price: "$14.50 / pack", image: herbalImg },
      { name: "Chamomile Extract", price: "$13.80 / bottle", image: herbalImg },
      { name: "Calendula Extract", price: "$14.20 / bottle", image: herbalImg },
      { name: "Echinacea Extract", price: "$15.00 / bottle", image: herbalImg },
      { name: "Echinacea-Based Immunity Supplements", price: "$16.20 / bottle", image: herbalImg },
      { name: "Ginkgo Biloba Extract", price: "$15.80 / pack", image: herbalImg },
      { name: "Ginkgo Biloba Supplements", price: "$16.50 / bottle", image: herbalImg },
      { name: "Ginseng Extract", price: "$17.80 / bottle", image: herbalImg },
      { name: "Adaptogenic Root Extracts", price: "$16.90 / bottle", image: herbalImg },
      { name: "Herbal Vitality & Energy Tonics", price: "$14.50 / bottle", image: herbalImg },
      { name: "Aloe Vera Extract", price: "$12.50 / bottle", image: herbalImg },
      { name: "Herbal Shampoos and Conditioners", price: "$11.00 / bottle", image: herbalImg },
      { name: "Herbal Soaps", price: "$5.80 / pack", image: herbalImg },
      { name: "Aloe Vera Wellness Drinks", price: "$10.50 / bottle", image: herbalImg },
    ],
  },
  {
    id: "pharmaceuticals",
    shortTitle: "Pharmaceuticals",
    title: "Pharmaceuticals",
    description:
      "Pharmaceutical product sourcing across key therapeutic areas, with attention to product specifications and applicable market requirements.",
    products: [
      { name: "Enoxaparin Sodium", price: "$26.00 / syringe", image: pharmaImg },
      { name: "Rivaroxaban", price: "$24.00 / strip", image: pharmaImg },
      { name: "Apixaban", price: "$24.50 / strip", image: pharmaImg },
      { name: "Dapagliflozin", price: "$19.50 / strip", image: pharmaImg },
      { name: "Sitagliptin", price: "$18.80 / strip", image: pharmaImg },
      { name: "Budesonide + Formoterol", price: "$22.00 / unit", image: pharmaImg },
      { name: "Montelukast + Levocetirizine", price: "$14.50 / strip", image: pharmaImg },
      { name: "Tiotropium", price: "$21.00 / unit", image: pharmaImg },
      { name: "Levetiracetam", price: "$16.80 / strip", image: pharmaImg },
      { name: "Pregabalin", price: "$15.50 / strip", image: pharmaImg },
      { name: "Meropenem", price: "$28.50 / vial", image: pharmaImg },
      { name: "Piperacillin + Tazobactam", price: "$23.00 / vial", image: pharmaImg },
    ],
  },
  {
    id: "medical-devices",
    shortTitle: "Medical Devices",
    title: "Medical Devices & Consumables",
    description:
      "Essential medical consumables and healthcare supplies sourced through suitable manufacturing and supply partners.",
    products: [
      { name: "Disposable Syringes", price: "$14.00 / box", image: deviceImg },
      { name: "Examination Gloves", price: "$9.50 / box", image: deviceImg },
      { name: "IV Cannula", price: "$16.00 / box", image: deviceImg },
      { name: "IV Infusion Sets", price: "$15.50 / box", image: deviceImg },
      { name: "Blood Collection Tubes", price: "$18.20 / rack", image: deviceImg },
      { name: "Surgical Gloves", price: "$12.80 / box", image: deviceImg },
      { name: "Urine Collection Bags", price: "$12.00 / pack", image: deviceImg },
      { name: "Foley Catheters", price: "$17.50 / box", image: deviceImg },
      { name: "Medical Face Masks", price: "$8.00 / box", image: deviceImg },
      { name: "Disposable Medical Gowns", price: "$22.50 / pack", image: deviceImg },
    ],
  },
];

export function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const activeGroup = productGroups[activeCategory];
  const visibleProducts = showAll
    ? activeGroup.products
    : activeGroup.products.slice(0, 8);

  return (
    <section id="products" className="bg-neutral-100 py-24 sm:py-32">
      <div className="container-main">
        {/* Header */}
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Product portfolio"
              title={
                <>
                  A diverse portfolio.
                  <br />
                  <span className="text-brand">Connected possibilities.</span>
                </>
              }
            />
          </div>

          <div className="flex flex-col gap-5 lg:col-span-5 lg:items-end lg:pb-2 lg:text-right">
            <p className="max-w-md text-lg leading-relaxed text-muted">
              Explore our pharmaceutical, nutraceutical, herbal and medical
              supply categories.
            </p>
          </div>
        </div>

        {/* Category Switcher */}
        <div
          role="tablist"
          aria-label="Product categories"
          className="mt-12 flex flex-wrap gap-1.5"
        >
          {productGroups.map((group, index) => {
            const isActive = activeCategory === index;
            return (
              <button
                key={group.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(index);
                  setShowAll(false);
                }}
                className={`rounded-t-xl px-5 py-3 font-heading text-sm font-semibold transition-all ${isActive
                  ? "relative z-10 bg-white text-brand-deep shadow-[0_-4px_14px_rgba(0,0,0,0.08)]"
                  : "bg-brand-ink text-white/80 hover:bg-brand-deep hover:text-white"
                  }`}
              >
                {group.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Category Details Box + Product Cards */}
        <div className="rounded-b-2xl rounded-tr-2xl bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 pb-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {activeGroup.title}
              </h3>
            </div>
            <span className="shrink-0 font-heading text-sm font-semibold text-brand-dark">
              {activeGroup.products.length} products
            </span>
          </div>

          {/* Product Cards Grid (4 per row, max 2 rows by default) */}
          <div className="mt-6 grid grid-cols-1 gap-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {visibleProducts.map((product) => (
              <div
                key={product.name}
                className="group flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 rounded-md"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between pt-4">
                  <h4 className="font-heading text-base font-bold leading-snug text-ink underline-offset-4 group-hover:underline sm:text-lg">
                    {product.name}
                  </h4>

                  <div className="mt-4 flex items-center justify-between gap-2 pt-3">
                    {(() => {
                      const [amount, unit] = product.price.split(" / ");
                      return (
                        <span className="font-heading text-brand-ink">
                          <span className="text-lg font-bold">{amount}</span>
                          {unit && (
                            <span className="ml-1 text-xs font-medium text-muted">
                              / {unit}
                            </span>
                          )}
                        </span>
                      );
                    })()}

                    <Button
                      href="#contact"
                      variant="primary"
                      size="sm"
                      className="shrink-0"
                    >
                      <ShoppingBag size={13} />
                      Place Order
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            {activeGroup.products.length > 8 ? (
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={() => setShowAll((prev) => !prev)}
              >
                {showAll ? "Show fewer products" : "View all products"}
              </Button>
            ) : (
              <Button href="#contact" variant="secondary" size="md">
                View all products
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
