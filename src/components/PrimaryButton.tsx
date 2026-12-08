import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-none px-4 py-3 text-sm font-semibold tracking-tight transition-colors disabled:cursor-not-allowed disabled:bg-[#B8BEC8] disabled:text-white";

const variants = {
  primary: "bg-primary text-white hover:bg-primary-dark",
  outline: "border border-primary bg-transparent text-primary hover:bg-primary/5",
  ghost: "bg-transparent text-primary hover:bg-primary/5",
  ice: "bg-ice text-ink hover:opacity-90",
};

export function PrimaryButton({
  children,
  variant = "primary",
  full,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
  full?: boolean;
}) {
  return (
    <button {...props} className={cn(base, variants[variant], full && "w-full", className)}>
      {children}
    </button>
  );
}

export function PrimaryLink({
  to,
  params,
  children,
  variant = "primary",
  full,
  className,
  onClick,
}: {
  to: string;
  params?: Record<string, string>;
  children: ReactNode;
  variant?: keyof typeof variants;
  full?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      to={to as "/"}
      params={params}
      onClick={onClick}
      className={cn(base, variants[variant], full && "w-full", className)}
    >
      {children}
    </Link>
  );
}
