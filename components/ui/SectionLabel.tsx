import type { ReactNode } from "react";
import { Eyebrow, type EyebrowVariant } from "./Eyebrow";

export function SectionLabel({
  children,
  variant = "light",
}: {
  children: ReactNode;
  variant?: EyebrowVariant;
}) {
  return <Eyebrow variant={variant}>{children}</Eyebrow>;
}
