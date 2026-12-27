import { Button } from "@/components/ui/button";
import { cn } from "@/lib/browser/className";

/**
 * Row of pressed buttons choosing one option, such as a page's reference or practice view or a cheatsheet tab.
 * @param props.groupLabel accessible name of the row, which then reads as a group: absent leaves a plain row
 * @param props.isWrapping true to wrap the buttons on narrow screens
 * @typeParam M id of an option
 */
export function ModeSwitch<M extends string>({
  value,
  onChange,
  options,
  groupLabel,
  isWrapping = false,
}: {
  value: M;
  onChange: (mode: M) => void;
  options: Array<{ id: M; label: string }>;
  groupLabel?: string;
  isWrapping?: boolean;
}) {
  return (
    <div
      className={cn("flex gap-2", isWrapping && "flex-wrap")}
      role={groupLabel ? "group" : undefined}
      aria-label={groupLabel}
    >
      {options.map((option) => (
        <Button
          key={option.id}
          size="sm"
          variant={value === option.id ? "default" : "outline"}
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </Button>
      ))}
    </div>
  );
}
