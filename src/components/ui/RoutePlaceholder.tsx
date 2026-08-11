import { ButtonLink } from "./Button";

type RoutePlaceholderProps = {
  eyebrow: string;
  title: string;
  description: string;
  action: { href: string; label: string };
};

export function RoutePlaceholder({
  eyebrow,
  title,
  description,
  action,
}: RoutePlaceholderProps) {
  return (
    <main className="grid min-h-screen place-items-center px-6 py-16 sm:px-10">
      <section className="w-full max-w-3xl rounded-[var(--radius-lg)] border border-[var(--color-border-soft)] bg-surface/90 px-6 py-16 text-center shadow-[var(--shadow-soft)] sm:px-12 sm:py-24">
        <p className="font-[family-name:var(--font-handwritten)] text-2xl text-[var(--color-text-secondary)] sm:text-3xl">
          {eyebrow}
        </p>
        <h1 className="mt-3 font-serif text-5xl leading-tight text-foreground sm:text-7xl">
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-[var(--content-reading)] text-base leading-8 text-[var(--color-text-secondary)] sm:text-lg">
          {description}
        </p>
        <ButtonLink
          href={action.href}
          className="mt-10"
        >
          {action.label}
        </ButtonLink>
      </section>
    </main>
  );
}
