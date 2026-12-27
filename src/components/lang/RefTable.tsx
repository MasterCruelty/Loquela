import type { ReactNode } from "react";
import { SpeakButton } from "@/components/lang/bits";
import { cn } from "@/lib/browser/className";
import { useLang } from "@/languages/useLang";

/**
 * Bordered reference table: first row is the header, cells may hold nodes. The first column and
 * `speakColumn` are in the language studied; a string in `speakColumn` gets a play button.
 */
export function RefTable({ title, note, head, rows, speakColumn }: { title?: string; note?: ReactNode; head: string[]; rows: ReactNode[][]; speakColumn?: number }) {
  const { code } = useLang();
  return (
    <section className="space-y-2">
      {title ? <h3 className="font-display text-lg font-semibold">{title}</h3> : null}
      <div className="overflow-x-auto rounded-md border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              {head.map((h, i) => (
                <th key={i} className="px-3 py-1.5 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c} className={cn("px-3 py-1.5 align-top", c === 0 && "font-medium")} lang={c === 0 || c === speakColumn ? code : undefined}>
                    {c === speakColumn && typeof cell === "string" ? (
                      <span className="inline-flex items-center gap-1">
                        {cell}
                        <SpeakButton text={cell} />
                      </span>
                    ) : (
                      cell
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note ? <p className="text-xs text-muted-foreground">{note}</p> : null}
    </section>
  );
}

/** A short text in the language studied, inside an Italian table cell. */
export function T({ children }: { children: ReactNode }) {
  const { code } = useLang();
  return <span lang={code}>{children}</span>;
}
