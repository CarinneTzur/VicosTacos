import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "action" | "actionCompact";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "border-red bg-red text-cream hover:bg-orange",
  secondary: "border-teal bg-ink text-cream hover:bg-teal hover:text-ink",
  action: "border-ink bg-cream text-ink hover:bg-yellow",
  actionCompact: "border-ink bg-cream text-ink hover:bg-yellow px-6",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2 border-2 px-5 py-3 text-center font-black uppercase transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}
