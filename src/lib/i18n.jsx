import { createContext, useContext, useEffect, useState, useCallback } from "react";

export const LANGS = {
  en: { label: "EN", dir: "ltr", name: "English" },
  fr: { label: "FR", dir: "ltr", name: "Français" },
  ar: { label: "AR", dir: "rtl", name: "العربية" },
};

export const translations = {
  en: {
    nav: { home: "Home", about: "About", work: "My Work", contact: "Contact" },
    brand: "Belkadi Yacine",
    role: "Brand & Content Strategist",
    hero: {
      kicker: "Brand & Content Strategist",
      title: "Belkadi Yacine",
      lead: "Turning expertise into a brand through strategy, content, and creative execution.",
      cta: "Watch my work",
      ctaAlt: "Get in touch",
      imgAlt: "Belkadi Yacine editing video in his studio",
    },
    stats: [
      { v: "1+", l: "Years editing" },
      { v: "50+", l: "Projects delivered" },
      { v: "10+", l: "Happy clients" },
    ],
    services: {
      title: "What I do",
      items: [
        {
          t: "Personal Brand Strategy",
          d: "Build a clear and memorable personal brand that attracts the right audience.",
        },
        {
          t: "Content Strategy",
          d: "Create a content plan designed to build trust, authority, and consistent growth.",
        },
        {
          t: "Video Production",
          d: "Professional short-form videos that capture attention and communicate your message.",
        },
        {
          t: " Social Media Growth",
          d: "Turn your content into a system that supports your business and generates opportunities.",
        },
      ],
    },
    about: {
      title: "About me",
      lead: "Hi, I'm Yacine — a Personal Brand & Content Strategist based in Algeria.",
      p1: "I help business owners, coaches, and experts build a strong online presence through strategy, content, and high-quality video production.",
      p2: "My goal is simple: create content that builds trust, attracts opportunities, and helps businesses grow.",
      skills: "Skills",
      skillList: ["Personal branding", "Video editing", "Motion graphics ", "Content strategy"],
      certTitle: "Certificate",
      certText: "My professional video editing certificate is available as a PDF.",
      certText2:
        "My professional Personal Brand & Content Strategist certificate is available as a PDF.",
      certBtn: "View certificate (PDF)",
    },
    work: {
      title: "My Work",
      lead: "Four selected edits. Click a cover to watch.",
      play: "Play video",
      items: [
        { t: "Brand Commercial", c: "Commercial" },
        { t: "Wedding Film", c: "Event" },
        { t: "Sports Reel", c: "Social" },
        { t: "Documentary Cut", c: "Documentary" },
      ],
    },
    contact: {
      title: "Contact",
      lead: "Have a project? Let's talk about it.",
      email: "Email",
      instagram: "Instagram",
      whatsapp: "WhatsApp",
      whatsappNote: "Fastest reply — usually within a few hours.",
    },
    footer: "All rights reserved.",
    theme: { light: "Light mode", dark: "Dark mode" },
  },
  fr: {
    nav: { home: "Accueil", about: "À propos", work: "Mes travaux", contact: "Contact" },
    brand: "Belkadi Yacine",
    role: "Stratège de Marque et de Contenu",
    hero: {
      kicker: "Stratège de Marque et de Contenu",
      title: "Belkadi Yacine",
      lead: "Transformer l'expertise en une marque grâce à la stratégie, au contenu et à l'exécution créative.",
      cta: "Voir mes travaux",
      ctaAlt: "Me contacter",
      imgAlt: "Belkadi Yacine en train de monter une vidéo dans son studio",
    },
    stats: [
      { v: "6+", l: "Ans de montage" },
      { v: "180+", l: "Projets livrés" },
      { v: "40+", l: "Clients satisfaits" },
    ],
    services: {
      title: "Ce que je fais",
      items: [
        {
          t: "Stratégie de Marque Personnelle",
          d: "Développez une marque personnelle claire et mémorable qui attire le bon public.",
        },
        {
          t: "Stratégie de Contenu",
          d: "Créez un plan de contenu conçu pour renforcer la confiance, l'autorité et une croissance constante.",
        },
        {
          t: "Production Vidéo",
          d: "Des vidéos courtes et professionnelles qui captent l'attention et transmettent votre message.",
        },
        {
          t: "Croissance sur les Réseaux Sociaux",
          d: "Transformez votre contenu en un système qui soutient votre entreprise et génère des opportunités.",
        },
      ],
    },
    about: {
      title: "À propos",
      lead: "Bonjour, je suis Yacine — Stratège de Marque Personnelle et de Contenu basé en Algérie.",
      p1: "J'aide les chefs d'entreprise, les coaches et les experts à développer une forte présence en ligne grâce à la stratégie, au contenu et à une production vidéo de haute qualité.",
      p2: "Mon objectif est simple : créer du contenu qui renforce la confiance, attire des opportunités et aide les entreprises à se développer.",
      skills: "Compétences",
      skillList: ["Branding Personnel", "Montage Vidéo", "Motion Design", "Stratégie de Contenu"],
      certTitle: "Certificat",
      certText: "Mon certificat professionnel de montage vidéo est disponible en PDF.",
      certText2:
        "Mon certificat professionnel de Stratège de Marque Personnelle est disponible en PDF.",
      certBtn: "Voir le certificat (PDF)",
    },
    work: {
      title: "Mes travaux",
      lead: "Quatre montages sélectionnés. Cliquez sur une vignette pour regarder.",
      play: "Lire la vidéo",
      items: [
        { t: "Publicité de marque", c: "Commercial" },
        { t: "Film de mariage", c: "Événement" },
        { t: "Reel sportif", c: "Réseaux" },
        { t: "Montage documentaire", c: "Documentaire" },
      ],
    },
    contact: {
      title: "Contact",
      lead: "Un projet en tête ? Parlons-en.",
      email: "E-mail",
      instagram: "Instagram",
      whatsapp: "WhatsApp",
      whatsappNote: "Réponse la plus rapide — souvent en quelques heures.",
    },
    footer: "Tous droits réservés.",
    theme: { light: "Mode clair", dark: "Mode sombre" },
  },
  ar: {
    nav: { home: "الرئيسية", about: "من أنا", work: "أعمالي", contact: "اتصل بي" },
    brand: "بلقادي ياسين",
    role: "خبير استراتيجيات المحتوى والعلامة التجارية",
    hero: {
      kicker: "خبير استراتيجيات المحتوى والعلامة التجارية",
      title: "بلقادي ياسين",
      lead: "تحويل الخبرة إلى علامة تجارية من خلال الاستراتيجية، المحتوى، والتنفيذ الإبداعي.",
      cta: "شاهد أعمالي",
      ctaAlt: "تواصل معي",
      imgAlt: "بلقادي ياسين يعمل على مونتاج فيديو في الاستوديو",
    },
    stats: [
      { v: "+6", l: "سنوات خبرة" },
      { v: "+180", l: "مشروع منجز" },
      { v: "+40", l: "عميل سعيد" },
    ],
    services: {
      title: "خدماتي",
      items: [
        {
          t: "استراتيجية الهوية الشخصية",
          d: "بناء علامة تجارية شخصية واضحة ومميزة تجذب الجمهور المناسب.",
        },
        {
          t: "استراتيجية المحتوى",
          d: "إنشاء خطة محتوى مصممة لبناء الثقة، والمصداقية، والنمو المستمر.",
        },
        {
          t: "إنتاج الفيديو",
          d: "فيديوهات قصيرة احترافية تجذب الانتباه وتوصل رسالتك بفعالية.",
        },
        {
          t: "نمو وسائل التواصل الاجتماعي",
          d: "تحويل محتواك إلى نظام يدعم عملك ويخلق فرصاً جديدة.",
        },
      ],
    },
    about: {
      title: "من أنا",
      lead: "أهلاً، أنا ياسين — خبير استراتيجيات المحتوى والعلامة التجارية الشخصية، مقيم في الجزائر.",
      p1: "أساعد أصحاب الأعمال، المدربين، والخبراء على بناء حضور قوي عبر الإنترنت من خلال الاستراتيجية، المحتوى، وإنتاج الفيديو عالي الجودة.",
      p2: "هدفي بسيط: إنشاء محتوى يبني الثقة، يجذب الفرص، ويساعد الأعمال على النمو.",
      skills: "المهارات",
      skillList: [
        "العلامة التجارية الشخصية",
        "تحرير الفيديو",
        "الموشن جرافيكس",
        "استراتيجية المحتوى",
      ],
      certTitle: "الشهادة",
      certText: "شهادتي المهنية في مونتاج الفيديو متوفرة بصيغة PDF.",
      certText2:
        "شهادتي المهنية في  استراتيجيات المحتوى و العلامة التجارية الشخصية متوفرة بصيغة PDF.",
      certBtn: "عرض الشهادة (PDF)",
    },
    work: {
      title: "أعمالي",
      lead: "أربعة أعمال مختارة. اضغط على الغلاف للمشاهدة.",
      play: "تشغيل الفيديو",
      items: [
        { t: "إعلان تجاري", c: "إعلان" },
        { t: "فيلم زفاف", c: "مناسبات" },
        { t: "ريل رياضي", c: "سوشيال" },
        { t: "مونتاج وثائقي", c: "وثائقي" },
      ],
    },
    contact: {
      title: "اتصل بي",
      lead: "لديك مشروع؟ لنتحدث عنه.",
      email: "البريد الإلكتروني",
      instagram: "إنستغرام",
      whatsapp: "واتساب",
      whatsappNote: "أسرع وسيلة للرد — عادةً خلال ساعات.",
    },
    footer: "جميع الحقوق محفوظة.",
    theme: { light: "الوضع الفاتح", dark: "الوضع الداكن" },
  },
};

const I18nContext = createContext(null);

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState("en");

  useEffect(() => {
    const saved = typeof window !== "undefined" ? window.localStorage.getItem("lang") : null;
    if (saved && LANGS[saved]) setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = LANGS[lang].dir;
  }, [lang]);

  const setLang = useCallback((next) => {
    setLangState(next);
    try {
      window.localStorage.setItem("lang", next);
    } catch {
      /* ignore */
    }
  }, []);

  return (
    <I18nContext.Provider value={{ lang, setLang, t: translations[lang], dir: LANGS[lang].dir }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
