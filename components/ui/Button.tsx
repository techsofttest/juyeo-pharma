import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "white" | "secondary" | "tertiary";
type ButtonSize = "sm" | "md" | "lg";

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
};

type AnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonProps = AnchorProps | NativeButtonProps;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-deep border border-brand-deep shadow-sm hover:shadow-md hover:shadow-brand-deep/20 before:bg-brand-ink",
  white:
    "bg-white border border-white shadow-sm hover:shadow-md hover:shadow-black/20 before:bg-brand",
  secondary:
    "bg-brand-soft/5 border border-brand-deep/80 hover:border-brand-deep before:bg-brand-deep",
  tertiary:
    "bg-transparent border border-line hover:border-brand-deep/40 hover:bg-brand-soft/50 before:bg-brand-soft/60",
};

const variantTextStyles: Record<ButtonVariant, string> = {
  primary: "text-white",
  white: "text-brand-ink group-hover:text-white",
  secondary: "text-brand-deep group-hover:text-white",
  tertiary: "text-brand-deep",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-xs gap-1.5 rounded-lg",
  md: "px-5 py-3 text-sm gap-2.5 rounded-xl",
  lg: "px-7 py-4 text-sm gap-3 rounded-xl",
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    children,
    className = "",
    ...rest
  } = props;

  const baseClasses =
    "group relative inline-flex items-center justify-center overflow-hidden font-heading font-bold tracking-tight transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 before:pointer-events-none before:absolute before:inset-0 before:z-0 before:origin-left before:scale-x-0 before:transition-transform before:duration-300 before:ease-out hover:before:scale-x-100";

  const combinedClasses = `${baseClasses} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  const content = (
    <span
      className={`relative z-10 inline-flex items-center justify-center gap-[inherit] transition-colors duration-300 ${variantTextStyles[variant]}`}
    >
      {children}
    </span>
  );

  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorProps } = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a href={href} className={combinedClasses} {...anchorProps}>
        {content}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={combinedClasses} {...buttonProps}>
      {content}
    </button>
  );
}
