import Link from "next/link";
import type {
  ButtonHTMLAttributes,
  ComponentPropsWithoutRef,
  ReactNode,
} from "react";
import { classNames } from "@/lib/class-names";

type ButtonVariant = "primary" | "secondary" | "ghost";

type CommonProps = {
  children: ReactNode;
  className?: string;
  variant?: ButtonVariant;
};

export type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>;

export type ButtonLinkProps = CommonProps &
  Omit<
    ComponentPropsWithoutRef<typeof Link>,
    "children" | "className" | "href"
  > & {
  href: string;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-text-primary)] text-white hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)]",
  secondary:
    "border border-[var(--color-border-strong)] bg-white text-[var(--color-text-primary)] hover:bg-[var(--color-background-page)]",
  ghost:
    "text-[var(--color-text-primary)] underline-offset-4 hover:bg-[var(--color-primary-pink)]/35 hover:underline",
};

function getButtonClasses(
  variant: ButtonVariant,
  className?: string,
) {
  return classNames(
    "inline-flex min-h-12 items-center justify-center rounded-[var(--radius-pill)] px-6 py-3 text-center text-sm font-semibold transition-[transform,background-color,box-shadow] duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-standard)] disabled:cursor-not-allowed disabled:opacity-50",
    variantClasses[variant],
    className,
  );
}

export function Button({
  children,
  className,
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={getButtonClasses(variant, className)}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  children,
  className,
  variant = "primary",
  href,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      {...props}
      href={href}
      className={getButtonClasses(variant, className)}
    >
      {children}
    </Link>
  );
}
