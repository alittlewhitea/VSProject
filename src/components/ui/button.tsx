import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "dark";
type Size = "md" | "lg";

function cn(...parts: Array<string | undefined | false>) {
  return parts.filter(Boolean).join(" ");
}

const variantMap: Record<Variant, string> = {
  primary: "bg-[#e9c46a] text-[#0f1c22] shadow-[0_14px_30px_rgba(233,196,106,0.28)] hover:bg-[#edd086]",
  secondary: "border border-[var(--ob-line)] bg-[var(--ob-chip-bg)] text-[var(--ob-fg)] hover:border-[#e9c46a]",
  dark: "bg-[#2a9d8f] text-[#081f1d] shadow-[0_12px_26px_rgba(42,157,143,0.24)] hover:bg-[#3acbba]"
};

const sizeMap: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base"
};

const base =
  "inline-flex items-center justify-center rounded-full font-semibold transition-transform duration-150 active:scale-[0.98]";

export function AppButton({
  href,
  children,
  variant = "primary",
  size = "lg",
  className,
  ...buttonProps
}: {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const classes = cn(base, variantMap[variant], sizeMap[size], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
