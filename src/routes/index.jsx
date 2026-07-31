import { createFileRoute, Link } from "@tanstack/react-router";
import { 
  UserCheck,     // 1. Personal Brand Strategy
  FileText,      // 2. Content Strategy
  Clapperboard,  // 3. Video Production
  TrendingUp,     // 4. Social Media Growth
  ArrowRight,
} from "lucide-react";
import portrait from "@/assets/yacin-pic.jpg";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Belkadi Yacine — Video Editor" },
      {
        name: "description",
        content:
          "Portfolio of Belkadi Yacine, video editor and colorist: cinematic commercials, wedding films, social reels and documentary edits.",
      },
      { property: "og:title", content: "Belkadi Yacine — Video Editor & Colorist" },
      {
        property: "og:description",
        content: "Cinematic video editing, color grading and sound design by Belkadi Yacine.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const icons = [UserCheck , FileText , Clapperboard , TrendingUp];

function HomePage() {
  const { t } = useI18n();

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-primary/25 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="container-page relative grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              {t.hero.kicker}
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              <span className="text-gradient">{t.hero.title}</span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              {t.hero.lead}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.03]"
              >
                {t.hero.cta} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:bg-secondary"
              >
                {t.hero.ctaAlt}
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-4">
              {t.stats.map((s) => (
                <div key={s.l}>
                  <dt className="text-2xl font-bold text-primary sm:text-3xl">{s.v}</dt>
                  <dd className="text-xs text-muted-foreground sm:text-sm">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-[20rem]">
            <div
              className="absolute inset-0 -rotate-3 rounded-3xl border border-primary/40"
              aria-hidden="true"
            />
            <img
              src={portrait} // المصدر لا يتغير، الحجم هو ما يتم التحكم فيه
              alt={t.hero.imgAlt}
              width={1024}
              height={1280}
              className="relative w-full rounded-3xl object-cover shadow-[var(--shadow-soft)]"
            />
          </div>
        </div>
      </section>

      <section className="container-page py-8 md:py-16">
        <h2 className="text-2xl font-bold sm:text-3xl">{t.services.title}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {t.services.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <article key={item.t} className="surface-card p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{item.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.d}</p>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
