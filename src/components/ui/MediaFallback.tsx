import { classNames } from "@/lib/class-names";

type MediaFallbackProps = {
  message?: string;
  className?: string;
};

export function MediaFallback({
  message = "Hình ảnh đang được cập nhật",
  className,
}: MediaFallbackProps) {
  return (
    <div
      className={classNames(
        "grid h-full min-h-48 place-items-center bg-[linear-gradient(135deg,var(--color-primary-pink),var(--color-accent-lavender),var(--color-accent-sky))] p-6 text-center",
        className,
      )}
      role="img"
      aria-label={message}
    >
      <span className="rounded-[var(--radius-pill)] bg-white/80 px-4 py-2 text-sm font-semibold text-[var(--color-text-primary)] shadow-sm">
        {message}
      </span>
    </div>
  );
}
