import { classNames } from "@/lib/class-names";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <header
      className={classNames(
        "max-w-[var(--content-reading)]",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="font-[family-name:var(--font-handwritten)] text-2xl text-[var(--color-text-secondary)] sm:text-3xl">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-2 text-balance font-serif text-4xl leading-tight sm:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-pretty leading-7 text-[var(--color-text-secondary)]">
          {description}
        </p>
      ) : null}
    </header>
  );
}
