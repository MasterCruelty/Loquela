import { BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDictionary } from "@/components/dictionary/useDictionary";
import { MobileNav } from "@/components/shell/MobileNav";
import { LanguagePicker } from "@/components/shell/LanguagePicker";
import { modifierLabel } from "@/lib/browser/platform";

/** Header bar over every page: the mobile menu below `md`, and the dictionary button with its shortcut. */
export function TopBar() {
  const dictionary = useDictionary();
  const shortcut = modifierLabel("k", true);

  return (
    <header className="h-16 border-b bg-background/70 backdrop-blur-md flex items-center px-4 sm:px-6 gap-3">
      <MobileNav />
      <LanguagePicker />
      <div className="ml-auto flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={dictionary.toggle}
          className="gap-1.5"
          title={`Dizionario (${shortcut})`}
        >
          <BookOpen className="h-4 w-4" />
          <span className="hidden md:inline">Dizionario</span>
          <kbd className="hidden md:inline rounded border border-border px-1 py-0.5 text-[9px] font-mono text-muted-foreground ml-1">
            {shortcut}
          </kbd>
        </Button>
      </div>
    </header>
  );
}
