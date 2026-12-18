import type { ReactNode } from "react";

export type EyebrowVariant = "light" | "dark";

export function Eyebrow({
  children,
  variant = "light",
  className = "",
}: {
  children: ReactNode;
  variant?: EyebrowVariant;
  className?: string;
}) {
  const textColor =
    variant === "dark" ? "text-brand-mist" : "text-brand-dark";
  const iconColor = variant === "dark" ? "text-white" : "text-brand";

  return (
    <div className={`mb-5 flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={`h-4 w-4 shrink-0 ${iconColor}`}
      >
        <path d="M6.2 3.2a3.3 3.3 0 1 0 2.6 5.3c.7.9 1.2 2 1.2 3.2v1.6c0 .9-.3 1.8-.8 2.6a3.1 3.1 0 1 0 5.6 0c-.5-.8-.8-1.7-.8-2.6v-1.6c0-1.2.5-2.3 1.2-3.2a3.3 3.3 0 1 0 2.6-5.3 3.3 3.3 0 0 0-3.2 2.5c-.6.8-1.6 1.3-2.6 1.3s-2-.5-2.6-1.3a3.3 3.3 0 0 0-3.2-2.5Z" />
      </svg>
      <span
        className={`font-heading text-sm font-semibold tracking-wide ${textColor}`}
      >
        {children}
      </span>
    </div>
  );
}
