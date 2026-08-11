type ChapterHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  chapterNumber: number;
};

export function ChapterHeading({
  eyebrow,
  title,
  description,
  chapterNumber,
}: ChapterHeadingProps) {
  return (
    <header className="relative mx-auto max-w-3xl py-12 text-center sm:py-16">
      <span
        className="absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 font-serif text-[8rem] leading-none text-[var(--color-primary-pink)]/25 sm:text-[11rem]"
        aria-hidden="true"
      >
        {chapterNumber.toString().padStart(2, "0")}
      </span>
      <p className="font-[family-name:var(--font-handwritten)] text-2xl text-[var(--color-text-secondary)]">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-balance font-serif text-5xl leading-tight sm:text-6xl">
        {title}
      </h2>
      {description ? (
        <p className="mx-auto mt-4 max-w-[var(--content-reading)] leading-7 text-[var(--color-text-secondary)]">
          {description}
        </p>
      ) : null}
    </header>
  );
}
