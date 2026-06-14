import { createTranslator } from "@/i18n";

export function getTranslator(headers: Record<string, string | undefined>) {
  const acceptLanguage = headers["accept-language"] ?? "en";

  const lang = acceptLanguage.split(",")[0].split("-")[0].toLowerCase();

  return createTranslator(lang);
}
