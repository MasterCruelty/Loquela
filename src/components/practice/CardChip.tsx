import { cn } from "@/lib/browser/className";

/** Small toggle chip for one card in a setup list. */
export function CardChip({
  isActive,
  onToggle,
  label,
  sub,
}: {
  isActive: boolean;
  onToggle: () => void;
  label: string;
  sub?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onToggle}
      className={cn(
        "inline-flex min-w-11 flex-col items-center rounded-md border px-2 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isActive ? "bg-primary text-primary-foreground border-primary" : "hover:bg-muted/60",
      )}
    >
      <span className="text-base leading-tight">{label}</span>
      {sub ? <span className={cn("text-[10px] leading-none", isActive ? "opacity-80" : "text-muted-foreground")}>{sub}</span> : null}
    </button>
  );
}
