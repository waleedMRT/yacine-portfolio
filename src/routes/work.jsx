import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Play } from "lucide-react";
import cover1 from "@/assets/work-1.jpg";
import cover2 from "@/assets/work-2.jpg";
import cover3 from "@/assets/work-3.jpg";
import cover4 from "@/assets/work-4.jpg";
import VideoModal from "@/components/site/VideoModal";
import { useI18n } from "@/lib/i18n";
import { WORKS } from "@/lib/site";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "My Work — Belkadi Yacine Video Editing Showreel" },
      {
        name: "description",
        content:
          "Selected video editing projects by Belkadi Yacine: brand commercial, wedding film, sports reel and documentary cut.",
      },
      { property: "og:title", content: "My Work — Belkadi Yacine" },
      { property: "og:description", content: "Four selected video edits. Click a cover to watch." },
      { property: "og:url", content: "/work" },
    ],
    links: [{ rel: "canonical", href: "/work" }],
  }),
  component: WorkPage,
});

const covers = [cover1, cover2, cover3, cover4];

function WorkPage() {
  const { t } = useI18n();
  const [active, setActive] = useState(null);

  return (
    <section className="container-page py-14 md:py-20">
      <h1 className="text-3xl font-bold sm:text-4xl">{t.work.title}</h1>
      <p className="mt-3 text-muted-foreground">{t.work.lead}</p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {WORKS.map((w, i) => {
          const meta = t.work.items[i];
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => setActive({ ...w, title: meta.t })}
              aria-label={`${t.work.play}: ${meta.t}`}
              className="group surface-card overflow-hidden text-start transition-transform hover:-translate-y-1"
            >
              <span className="relative block aspect-video overflow-hidden">
                <img
                  src={covers[i]}
                  alt={meta.t}
                  width={1280}
                  height={720}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 grid place-items-center bg-foreground/30 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-accent text-accent-foreground">
                    <Play className="h-6 w-6" />
                  </span>
                </span>
              </span>
              <span className="block p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">{meta.c}</span>
                <span className="mt-1 block text-lg font-semibold">{meta.t}</span>
              </span>
            </button>
          );
        })}
      </div>

      <VideoModal video={active} onClose={() => setActive(null)} />
    </section>
  );
}
