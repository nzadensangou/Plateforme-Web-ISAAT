import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/language-context";

/** Monogramme et nom de l'institut. `tone="inverse"` pour les fonds sombres. */
export function Logo({
  tone = "default",
  className,
}: {
  tone?: "default" | "inverse";
  className?: string;
}) {
  const { t } = useLanguage();
  const inverse = tone === "inverse";
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg viewBox="0 0 64 64" aria-hidden="true" className="size-9 shrink-0">
        <rect
          width="64"
          height="64"
          rx="6"
          className={inverse ? "fill-ink-foreground" : "fill-ink"}
        />
        {/* I avec deux barres horizontales réduites et trait vertical épaissi */}
        <path
          d="M23 18H41V24H37V40H41V46H23V40H27V24H23Z"
          className={inverse ? "fill-ink" : "fill-ink-foreground"}
        />
        <circle cx="50" cy="52" r="4" className="fill-brand" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-medium tracking-tight">ISSAT</span>
        <span
          className={cn(
            "mt-1 hidden font-mono text-[0.4rem] uppercase tracking-[0.12em] leading-tight sm:block whitespace-nowrap",
            inverse ? "text-ink-muted" : "text-muted-foreground",
          )}
        >
          <span className="block">
            {t("Institut Supérieur des Sciences", "Institute of Applied")}
          </span>
          <span className="block">
            {t("Appliquées et de Technologie", "Sciences and Technology")}
          </span>
        </span>
      </span>
    </span>
  );
}
