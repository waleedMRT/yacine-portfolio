import { createFileRoute } from "@tanstack/react-router";
import { Instagram, Mail, MessageCircle } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Belkadi Yacine — Video Editor" },
      {
        name: "description",
        content: "Contact Belkadi Yacine by email, Instagram or WhatsApp to discuss your video editing project.",
      },
      { property: "og:title", content: "Contact Belkadi Yacine" },
      { property: "og:description", content: "Email, Instagram and WhatsApp — let's talk about your project." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t } = useI18n();

  const cards = [
    {
      icon: Mail,
      label: t.contact.email,
      value: SITE.email,
      href: `mailto:${SITE.email}`,
    },
    {
      icon: Instagram,
      label: t.contact.instagram,
      value: SITE.instagramHandle,
      href: SITE.instagram,
    },
    {
      icon: MessageCircle,
      label: t.contact.whatsapp,
      value: `+${SITE.whatsapp}`,
      href: `https://wa.me/${SITE.whatsapp}`,
      note: t.contact.whatsappNote,
    },
  ];

  return (
    <section className="container-page py-14 md:py-20">
      <h1 className="text-3xl font-bold sm:text-4xl">{t.contact.title}</h1>
      <p className="mt-3 text-muted-foreground">{t.contact.lead}</p>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {cards.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target={c.href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="surface-card group p-6 transition-transform hover:-translate-y-1"
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary">
              <c.icon className="h-5 w-5" />
            </span>
            <h2 className="mt-4 text-lg font-semibold">{c.label}</h2>
            <p className="mt-1 break-all text-sm text-muted-foreground group-hover:text-accent">{c.value}</p>
            {c.note ? <p className="mt-2 text-xs text-muted-foreground">{c.note}</p> : null}
          </a>
        ))}
      </div>
    </section>
  );
}
