import { env } from "@/env/client";

export const SITE_FIRST_NAME = "Nextjs";
export const SITE_LAST_NAME = "Boilerplate";
export const SITE_NAME = `${SITE_FIRST_NAME} ${SITE_LAST_NAME}`;
export const WEBSITE_URL = env.NEXT_PUBLIC_WEBSITE_URL;
export const PROJECT_NAME = "nextjs-boilerplate";

export const SOCIAL_LINKS = {
  github: "https://github.com/example",
  linkedin: "https://www.linkedin.com/in/example",
  medium: "https://medium.com/example",
  devto: "https://dev.to/example",
  instagram: "https://instagram.com/example",
  facebook: "https://www.facebook.com/example",
} as const;

export const LOCALES = ["pt", "en", "es"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "pt";

export const DEFAULT_OG_IMAGE = {
  url: "/static/og-image.png",
  width: 1200,
  height: 630,
};

export const HREFLANG: Record<string, string> = {
  pt: "pt-BR",
  en: "en-US",
  es: "es-ES",
};

export const OG_LOCALE: Record<string, string> = {
  pt: "pt_BR",
  en: "en_US",
  es: "es_ES",
};
