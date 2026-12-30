import { Link, useLocation } from "@tanstack/react-router";
import { LogIn, Menu, Search } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAV_ITEMS } from "@/data/content";

import { Logo } from "./Logo";
import { Container } from "./primitives";
import { SearchDialog } from "./SearchDialog";
import { useLanguage } from "@/lib/language-context";

const navLinkClass =
  "relative inline-flex h-[4.25rem] items-center text-[0.9rem] font-medium text-foreground/75 transition-colors hover:text-foreground whitespace-nowrap data-[status=active]:font-semibold data-[status=active]:text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:origin-left after:scale-x-0 after:bg-brand after:transition-transform hover:after:scale-x-100 data-[status=active]:after:scale-x-100";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();

  const isActive = (to: string) => {
    if (to === "/") return location.pathname === "/";
    return location.pathname.startsWith(to);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      {/* Mobile layout: logo left, menu button right */}
      <div className="flex min-h-[4.25rem] items-center justify-between gap-x-4 px-4 lg:hidden">
        <Link
          to="/"
          aria-label={t("ISSAT, retour à l'accueil", "ISSAT, back to home")}
          className="shrink-0"
        >
          <Logo />
        </Link>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            aria-label={t("Rechercher sur le site", "Search the site")}
            onClick={() => setSearchOpen(true)}
          >
            <Search aria-hidden="true" className="size-5" />
          </Button>
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" className="h-10 gap-2 border-border px-3">
                <Menu aria-hidden="true" className="size-5" /> {t("Menu", "Menu")}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88%] overflow-y-auto sm:max-w-sm">
              <SheetHeader className="text-left">
                <SheetTitle className="font-display text-2xl font-medium">
                  {t("Menu", "Menu")}
                </SheetTitle>
                <SheetDescription className="sr-only">
                  {t("Navigation principale du site ISSAT", "ISSAT website navigation")}
                </SheetDescription>
              </SheetHeader>
              <nav aria-label="Navigation principale" className="mt-6">
                <ul className="divide-y divide-border border-y border-border">
                  <li>
                    <Link
                      to="/"
                      activeOptions={{ exact: true }}
                      onClick={closeMenu}
                      className="flex min-h-12 items-center justify-between py-3 text-base font-medium data-[status=active]:text-brand-ink"
                    >
                      {t("Accueil", "Home")}
                    </Link>
                  </li>
                  {NAV_ITEMS.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        onClick={closeMenu}
                        className="flex min-h-12 items-center justify-between py-3 text-base font-medium data-[status=active]:font-semibold data-[status=active]:text-brand-ink"
                      >
                        {t(item.label, item.labelEn)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-6 grid gap-3">
                <Button asChild variant="brand" size="xl" className="font-semibold">
                  <Link to="/admissions" onClick={closeMenu}>
                    {t("Candidater", "Apply")}
                  </Link>
                </Button>
                <Button asChild variant="brand" size="xl" className="font-semibold">
                  <Link to="/connexion" onClick={closeMenu}>
                    <LogIn aria-hidden="true" /> {t("Se connecter", "Sign in")}
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Desktop layout (lg+): logo at viewport left, centered container for nav+actions */}
      <div className="hidden lg:block relative min-h-[4.25rem]">
        {/* Logo at viewport left edge */}
        <Link
          to="/"
          aria-label={t("ISSAT, retour à l'accueil", "ISSAT, back to home")}
          className="absolute left-0 top-1/2 -translate-y-1/2 pl-6"
        >
          <Logo />
        </Link>

        {/* Centered container aligning with body content (max-w-7xl) */}
        <Container className="flex min-h-[4.25rem] items-center justify-between gap-x-4">
          {/* Navigation - aligned with body content left edge */}
          <nav aria-label={t("Navigation principale", "Main navigation")} className="flex flex-1">
            <ul className="flex items-center justify-start gap-8">
              <li>
                <Link
                  to="/"
                  className={navLinkClass}
                  data-status={isActive("/") ? "active" : undefined}
                >
                  {t("Accueil", "Home")}
                </Link>
              </li>
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={navLinkClass}
                    data-status={isActive(item.to) ? "active" : undefined}
                  >
                    {t(item.label, item.labelEn)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: Actions - aligned with body content right edge */}
          <div className="flex shrink-0 items-center gap-1.5">
            {/* Search (desktop) */}
            <Button
              variant="ghost"
              size="icon"
              aria-label={t("Rechercher sur le site", "Search the site")}
              onClick={() => setSearchOpen(true)}
              className="ml-20"
            >
              <Search aria-hidden="true" className="size-5" />
            </Button>

            {/* Language Selector */}
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger
                className="h-10 w-auto min-w-[72px] bg-transparent border-border/50 hover:border-border px-2 min-w-14 gap-1"
                aria-label={t("Sélectionner la langue", "Select language")}
              >
                <SelectValue placeholder="FR" className="text-sm font-medium justify-center" />
              </SelectTrigger>
              <SelectContent side="bottom" align="end" className="w-32">
                <SelectItem value="fr">FR</SelectItem>
                <SelectItem value="en">EN</SelectItem>
              </SelectContent>
            </Select>

            {/* Se connecter */}
            <Button variant="brand" className="h-10 gap-1.5 px-2 text-xs" asChild>
              <Link to="/connexion">
                <LogIn aria-hidden="true" className="size-4" /> {t("Se connecter", "Sign in")}
              </Link>
            </Button>
          </div>
        </Container>
      </div>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}
