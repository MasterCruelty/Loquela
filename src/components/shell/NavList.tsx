import { NavLink } from "react-router-dom";
import {
  AudioLines,
  Award,
  BookText,
  ClipboardCheck,
  Dumbbell,
  Languages,
  MessagesSquare,
  Repeat,
  Route,
  Settings as SettingsIcon,
  Shapes,
  StickyNote,
  TextCursorInput,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/browser/className";
import { useLang } from "@/languages/useLang";
import type { LanguagePack } from "@/languages/types";

/** One page link of the navigation. */
export type NavEntry = { label: string; to: string; icon: LucideIcon };

/** Links listed together under an optional heading. */
type NavGroup = { heading?: string; entries: NavEntry[] };

/** Navigation of a language, in display order. */
export function navGroups(pack: LanguagePack): NavGroup[] {
  const to = (page: string) => `/${pack.code}/${page}`;
  const study: NavEntry[] = [
    { label: "Percorso", to: to("percorso"), icon: Route },
    { label: "Grammatica", to: to("grammatica"), icon: Languages },
    { label: "Situazioni", to: to("situazioni"), icon: MessagesSquare },
    { label: "Lessico", to: to("lessico"), icon: BookText },
  ];
  const training: NavEntry[] = [
    { label: "Ripasso", to: to("ripasso"), icon: Repeat },
    { label: "Frasi", to: to("frasi"), icon: TextCursorInput },
    { label: "Forme", to: to("forme"), icon: Dumbbell },
    { label: "Verifica di livello", to: to("verifica"), icon: ClipboardCheck },
  ];
  if (pack.gender) training.splice(3, 0, { label: pack.gender.title, to: to("articoli"), icon: Shapes });
  study.push({ label: "Pronuncia", to: to("pronuncia"), icon: AudioLines }, { label: "Prontuario", to: to("prontuario"), icon: StickyNote });
  return [
    { heading: "Studio", entries: study },
    { heading: "Allenamento", entries: training },
    {
      heading: "Altro",
      entries: [
        { label: "Impostazioni", to: to("impostazioni"), icon: SettingsIcon },
        { label: "Crediti", to: to("crediti"), icon: Award },
      ],
    },
  ];
}

/**
 * Grouped primary navigation, shared by the desktop sidebar and the mobile drawer. `onNavigate`
 * lets the drawer close itself when a link is picked.
 */
export function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pack = useLang();
  return (
    <nav className="flex-1 space-y-4 p-3">
      {navGroups(pack).map((group, i) => (
        <div key={group.heading ?? i} className="space-y-1">
          {group.heading && <div className="kicker px-3 pb-0.5 text-[10px]">{group.heading}</div>}
          {group.entries.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                  isActive
                    ? "bg-primary/10 text-primary shadow-[inset_2px_0_0_0_hsl(var(--primary))]"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                )
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </div>
      ))}
    </nav>
  );
}
