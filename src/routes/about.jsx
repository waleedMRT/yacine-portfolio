import { createFileRoute } from "@tanstack/react-router";
import { FileText } from "lucide-react";
import portrait from "@/assets/yacin-pic.jpg";
import { useI18n } from "@/lib/i18n";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Belkadi Yacine — Video Editor" },
      {
        name: "description",
        content:
          "Learn about Belkadi Yacine: six years of video editing, color grading and sound design, plus a professional certificate.",
      },
      { property: "og:title", content: "About Belkadi Yacine — Video Editor" },
      {
        property: "og:description",
        content: "Six years of editing for brands, creators and event teams. Certificate available as PDF.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useI18n();

  return (
    <section className="container-page py-14 md:py-20">
      <h1 className="text-3xl font-bold sm:text-4xl">{t.about.title}</h1>
      <p className="mt-3 max-w-2xl text-lg text-primary">{t.about.lead}</p>

      <div className="mt-10 grid gap-10 md:grid-cols-[1fr_320px]">
        <div className="space-y-4 text-muted-foreground">
          <p>{t.about.p1}</p>
          <p>{t.about.p2}</p>

          <div className="pt-4">
            <h2 className="text-xl font-semibold text-foreground">{t.about.skills}</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {t.about.skillList.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card mt-8 p-6">
            <h2 className="flex items-center gap-2 text-xl font-semibold text-foreground">
              <FileText className="h-5 w-5 text-accent" /> {t.about.certTitle}
            </h2>
            <p className="mt-2 text-sm">{t.about.certText}</p>
            <a
              href={SITE.certificate1}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.03]"
            >
              {t.about.certBtn}
            </a>
          </div>
          <div className="surface-card mt-8 p-6">
            <h2 className="flex items-center gap-2 text-xl font-semibold text-foreground">
              <FileText className="h-5 w-5 text-accent" /> {t.about.certTitle}
            </h2>
            <p className="mt-2 text-sm">{t.about.certText2}</p>
            <a
              href={SITE.certificate2}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.03]"
            >
              {t.about.certBtn}
            </a>
          </div>
        </div>

        <img
          src={portrait}
          alt={t.hero.imgAlt}
          width={1024}
          height={1280}
          loading="lazy"
          className="h-full w-full rounded-3xl object-cover shadow-[var(--shadow-soft)]"
        />
      </div>
    </section>
  );
}
