import { Instagram, Mail } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SITE } from "@/lib/site";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-24 border-t border-border py-8">
      <div className="container-page flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        
        {/* حقوق النشر وإعلان تطوير الموقع */}
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {t.brand}. {t.footer}
          </p>
          <p className="text-xs text-muted-foreground">
            Website designed & built by{" "}
            <a
              href="https://merabet-walid.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-primary"
            >
              MRT DEV
            </a>{" "}
            • Need a website?
          </p>
        </div>

        {/* أزرار التواصل الاجتماعي */}
        <div className="flex items-center gap-3">
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="grid h-9 w-9 place-items-center rounded-full border border-border transition-colors hover:bg-secondary"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${SITE.email}`}
            aria-label={t.contact.email}
            className="grid h-9 w-9 place-items-center rounded-full border border-border transition-colors hover:bg-secondary"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>

      </div>
    </footer>
  );
}
