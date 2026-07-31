import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Moon, Sun, Globe } from "lucide-react";
import { useI18n, LANGS } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

const linkBase =
  "rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";

export default function Header() {
  const { t, lang, setLang } = useI18n();
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  const items = [
    { to: "/", label: t.nav.home },
    { to: "/about", label: t.nav.about },
    { to: "/work", label: t.nav.work },
    { to: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="container-page grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3">
        <Link to="/" className="flex min-w-0 items-center gap-2" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">
            BY
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold">{t.brand}</span>
            <span className="block truncate text-xs text-muted-foreground">{t.role}</span>
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <nav className="hidden items-center gap-1 md:flex">
            {items.map((i) => (
              <Link
                key={i.to}
                to={i.to}
                className={linkBase}
                activeOptions={{ exact: i.to === "/" }}
                activeProps={{ className: "bg-secondary text-foreground" }}
              >
                {i.label}
              </Link>
            ))}
          </nav>

          <div className="relative flex items-center gap-1 rounded-full border border-border p-1">
            <Globe className="mx-1 h-4 w-4 text-muted-foreground" aria-hidden="true" />
            {Object.keys(LANGS).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-label={LANGS[code].name}
                aria-pressed={lang === code}
                className={`rounded-full px-2 py-1 text-xs font-semibold transition-colors ${
                  lang === code
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {LANGS[code].label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? t.theme.light : t.theme.dark}
            className="grid h-9 w-9 place-items-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
            className="grid h-9 w-9 place-items-center rounded-full border border-border md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav className="container-page grid gap-1 pb-4 md:hidden">
          {items.map((i) => (
            <Link
              key={i.to}
              to={i.to}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
              activeOptions={{ exact: i.to === "/" }}
              activeProps={{ className: "bg-secondary text-foreground" }}
            >
              {i.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
