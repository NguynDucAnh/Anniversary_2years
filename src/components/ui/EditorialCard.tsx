import type { HTMLAttributes, ReactNode } from "react";
import { classNames } from "@/lib/class-names";

type EditorialCardProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  as?: "article" | "section" | "div";
  tone?: "paper" | "pink" | "lavender" | "sky";
};

const toneClasses = {
  paper: "bg-white",
  pink: "bg-[var(--color-primary-pink)]/35",
  lavender: "bg-[var(--color-accent-lavender)]/35",
  sky: "bg-[var(--color-accent-sky)]/45",
};

export function EditorialCard({
  children,
  as: Element = "article",
  tone = "paper",
  className,
  ...props
}: EditorialCardProps) {
  return (
    <Element
      className={classNames(
        "rounded-[var(--radius-lg)] border border-[var(--color-border-soft)] p-6 shadow-[var(--shadow-card)] sm:p-8",
        toneClasses[tone],
        className,
      )}
      {...props}
    >
      {children}
    </Element>
  );
}
