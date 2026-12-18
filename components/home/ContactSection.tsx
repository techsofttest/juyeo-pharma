"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function ContactSection() {
  const [formMessage, setFormMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormMessage(
      "This is a frontend preview. Connect your enquiry API or email service before accepting live enquiries."
    );
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-brand-ink py-24 text-white sm:py-32"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15"
      >
        <source src="/banner-video/b1.mp4" type="video/mp4" />
      </video>
      <div className="pointer-events-none absolute inset-0 bg-neutral-900/60" />

      <div className="container-main relative z-10">
        <div className="grid gap-16 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-5">
            <SectionLabel variant="dark">Let's connect</SectionLabel>

            <h2 className="font-heading text-3xl font-semibold leading-[1.12] tracking-[-0.045em] text-white sm:text-4xl lg:text-5xl">
              Let's create opportunities through strong partnerships.
            </h2>

            <p className="mt-8 text-xl leading-relaxed text-white/90">
              Whether you are a healthcare buyer looking for reliable
              suppliers or a manufacturer seeking international market
              opportunities, our team is ready to discuss your requirements.
            </p>

            <div className="mt-12 space-y-7 pt-9">
              <div className="flex items-start gap-5">
                <Mail className="mt-1 text-white" size={22} />
                <div>
                  <p className="font-heading text-sm font-semibold text-white/80">
                    Email
                  </p>
                  <p className="mt-1 text-lg font-medium">
                    Official email to be added
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <Phone className="mt-1 text-white" size={22} />
                <div>
                  <p className="font-heading text-sm font-semibold text-white/80">
                    Phone / WhatsApp
                  </p>
                  <p className="mt-1 text-lg font-medium">
                    Official number to be added
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <MapPin className="mt-1 text-white" size={22} />
                <div>
                  <p className="font-heading text-sm font-semibold text-white/80">
                    Registered office
                  </p>
                  <p className="mt-1 text-lg font-medium leading-relaxed">
                    Official business address to be confirmed
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="rounded-[2rem] bg-white p-7 text-ink sm:p-10 lg:col-span-7">
            <div className="mb-9">

              <h3 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Let's start a conversation.
              </h3>

            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block font-heading text-sm font-bold text-ink">
                    Full name *
                  </label>
                  <input
                    required
                    name="fullName"
                    placeholder="Your full name"
                    className="w-full rounded-xl bg-surface px-5 py-4 text-base text-ink outline-none transition-all placeholder:text-muted focus:bg-brand-soft focus:ring-2 focus:ring-brand"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-heading text-sm font-bold text-ink">
                    Company name
                  </label>
                  <input
                    name="company"
                    placeholder="Your company"
                    className="w-full rounded-xl bg-surface px-5 py-4 text-base text-ink outline-none transition-all placeholder:text-muted focus:bg-brand-soft focus:ring-2 focus:ring-brand"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-heading text-sm font-bold text-ink">
                    Email address *
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="name@company.com"
                    className="w-full rounded-xl bg-surface px-5 py-4 text-base text-ink outline-none transition-all placeholder:text-muted focus:bg-brand-soft focus:ring-2 focus:ring-brand"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-heading text-sm font-bold text-ink">
                    WhatsApp / Phone *
                  </label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    placeholder="+00 000 000 0000"
                    className="w-full rounded-xl bg-surface px-5 py-4 text-base text-ink outline-none transition-all placeholder:text-muted focus:bg-brand-soft focus:ring-2 focus:ring-brand"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block font-heading text-sm font-bold text-ink">
                    Message *
                  </label>
                  <textarea
                    required
                    name="message"
                    rows={4}
                    placeholder="How can we help you?"
                    className="w-full resize-none rounded-xl bg-surface px-5 py-4 text-base text-ink outline-none transition-all placeholder:text-muted focus:bg-brand-soft focus:ring-2 focus:ring-brand"
                  />
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                Submit enquiry
                <Send
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </Button>

              {formMessage && (
                <p
                  role="status"
                  className="rounded-xl bg-brand-soft p-4 text-sm leading-relaxed text-brand-deep"
                >
                  {formMessage}
                </p>
              )}

            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
