import { classNames } from "@/lib/class-names";

type ProgressMarkerProps = {
  label: string;
  active?: boolean;
  completed?: boolean;
  onSelect?: () => void;
};

export function ProgressMarker({
  label,
  active = false,
  completed = false,
  onSelect,
}: ProgressMarkerProps) {
  const marker = (
    <span
      className={classNames(
        "block size-3 rounded-full border-2 transition-[transform,background-color] duration-[var(--motion-duration-fast)]",
        active
          ? "scale-125 border-[var(--color-text-primary)] bg-[var(--color-text-primary)]"
          : completed
            ? "border-[var(--color-accent-pink)] bg-[var(--color-accent-pink)]"
            : "border-[var(--color-border-strong)] bg-white",
      )}
      aria-hidden="true"
    />
  );

  if (!onSelect) {
    return (
      <div
        className="flex items-center gap-3 text-sm text-[var(--color-text-secondary)]"
        aria-current={active ? "step" : undefined}
      >
        {marker}
        <span>{label}</span>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-current={active ? "step" : undefined}
      className="group flex min-h-11 items-center gap-3 rounded-[var(--radius-sm)] px-2 text-left text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
    >
      {marker}
      <span>{label}</span>
    </button>
  );
}
