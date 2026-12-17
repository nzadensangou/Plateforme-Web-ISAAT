import { useNavigate } from "@tanstack/react-router";
import { CalendarDays, FileText, GraduationCap } from "lucide-react";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { NAV_ITEMS, NEWS, PROGRAMMES } from "@/data/content";
import { useLanguage } from "@/lib/language-context";

/** Recherche rapide dans les pages, les formations et les actualités. */
export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const go = (action: () => void) => {
    onOpenChange(false);
    action();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden p-0">
        <DialogTitle className="sr-only">
          {t("Rechercher sur le site", "Search the site")}
        </DialogTitle>
        <DialogDescription className="sr-only">
          {t(
            "Saisissez un mot-clé, puis choisissez un résultat avec les flèches et la touche Entrée.",
            "Enter a keyword, then choose a result with the arrow keys and Enter.",
          )}
        </DialogDescription>
        <Command>
          <CommandInput
            placeholder={t(
              "Rechercher une page, une formation, une actualité…",
              "Search pages, programs and news…",
            )}
            className="h-12"
          />
          <CommandList>
            <CommandEmpty>
              {t(
                "Aucun résultat. Essayez un autre mot-clé, par exemple « master ».",
                "No results. Try another keyword, such as “master”.",
              )}
            </CommandEmpty>
            <CommandGroup heading={t("Pages", "Pages")}>
              <CommandItem onSelect={() => go(() => void navigate({ to: "/" }))}>
                <FileText aria-hidden="true" /> {t("Accueil", "Home")}
              </CommandItem>
              {NAV_ITEMS.map((item) => (
                <CommandItem
                  key={item.to}
                  onSelect={() => go(() => void navigate({ to: item.to }))}
                >
                  <FileText aria-hidden="true" /> {t(item.label, item.labelEn)}
                </CommandItem>
              ))}
              <CommandItem onSelect={() => go(() => void navigate({ to: "/espace-etudiant" }))}>
                <FileText aria-hidden="true" /> {t("Espace étudiant", "Student space")}
              </CommandItem>
            </CommandGroup>
            <CommandGroup heading={t("Formations", "Programs")}>
              {PROGRAMMES.map((p) => (
                <CommandItem
                  key={p.slug}
                  keywords={["licence", "master", "master 1", "master 2", "diplôme"]}
                  onSelect={() =>
                    go(() => void navigate({ to: "/formations/$slug", params: { slug: p.slug } }))
                  }
                >
                  <GraduationCap aria-hidden="true" /> {t(p.name, p.nameEn)} —{" "}
                  {t("Licence, Master 1, Master 2", "Bachelor's, Master's 1, Master's 2")}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading={t("Actualités et événements", "News and events")}>
              {NEWS.map((n) => (
                <CommandItem
                  key={n.slug}
                  onSelect={() =>
                    go(() => void navigate({ to: "/actualites/$slug", params: { slug: n.slug } }))
                  }
                >
                  <CalendarDays aria-hidden="true" /> {t(n.title, n.titleEn)}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
