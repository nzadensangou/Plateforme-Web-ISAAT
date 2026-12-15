import Link from "next/link";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, home = "Accueil" }: { items: Crumb[]; home?: string }) {
  return (
    <nav aria-label={home === "Home" ? "Breadcrumb" : "Fil d’Ariane"} className="breadcrumbs">
      <ol>
        <li><Link href="/">{home}</Link></li>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} aria-current={last ? "page" : undefined}>
              {item.href && !last ? <Link href={item.href}>{item.label}</Link> : <span>{item.label}</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
