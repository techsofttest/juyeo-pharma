import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export function ArrowLink({
  href,
  children,
  light = false,
}: {
  href: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-3 font-heading text-sm font-bold transition-colors ${
        light
          ? "text-white hover:text-brand-mist"
          : "text-brand-dark hover:text-brand"
      }`}
    >
      {children}
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft transition-all duration-300 group-hover:translate-x-1 group-hover:bg-brand group-hover:text-white">
        <ArrowUpRight size={18} />
      </span>
    </a>
  );
}
