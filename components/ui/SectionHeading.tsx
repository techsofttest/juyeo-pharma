import type { ReactNode } from "react";
import { Eyebrow, type EyebrowVariant } from "./Eyebrow";

export function SectionHeading({
  eyebrow,
  title,
  description,
  variant = "light",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  variant?: EyebrowVariant;
}) {
  return (
    <div>
      <Eyebrow variant={variant}>{eyebrow}</Eyebrow>
      <h2 className="font-heading text-3xl font-semibold leading-[1.15] tracking-[-0.045em] text-ink sm:text-4xl lg:text-5xl text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          {description}
        </p>
      )}
    </div>
  );
}
