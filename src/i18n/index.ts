import { en } from "./english";
import { id } from "./indonesia";
import { env } from "@/config/env";

const translationsTypes = env.ACCEPT_LANGUAGE

export const translations = {
  en,
  id,
};

export type Language = keyof typeof translations;

/**
 * Get translation based on language code.
 * Falls back to English if the language is not supported.
 */
export const getTranslation = (lang: string) => {
  return translations[lang as Language] || translations.en;
};

export const createTranslator = (lang: string) => {
  const i18n = getTranslation(lang)

  // Fungsi 't' inilah yang akan Anda panggil: t("MSG_NOT_FOUND")
  return (key: keyof typeof en) => {
    return i18n[key] || en[key]
  }
}