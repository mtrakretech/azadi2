export const locales = ["en", "ar", "ku"] as const;
export type Locale = typeof locales[number];

export function isRTL(locale: string) {
  return locale === "ar" || locale === "ku";
}


