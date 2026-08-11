import { classNames } from "@/lib/class-names";

type DecorativeTapeProps = {
  className?: string;
  tone?: "pink" | "lavender" | "sky" | "warm";
};

const toneClasses = {
  pink: "bg-[var(--color-primary-pink)]/75",
  lavender: "bg-[var(--color-accent-lavender)]/75",
  sky: "bg-[var(--color-accent-sky)]/85",
  warm: "bg-[var(--color-warm-light)]/85",
};

export function DecorativeTape({
  className,
  tone = "pink",
}: DecorativeTapeProps) {
  return (
    <span
      className={classNames(
        "pointer-events-none block h-5 w-20 -rotate-3 shadow-sm backdrop-blur-[1px]",
        toneClasses[tone],
        className,
      )}
      aria-hidden="true"
    />
  );
}
