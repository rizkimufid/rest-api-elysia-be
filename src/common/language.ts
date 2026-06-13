import { Elysia } from "elysia";
import { createTranslator } from "@/i18n";

/**
 * A plugin that extracts the preferred language from the 'accept-language' header.
 * It makes 'lang' and the 'translate' function available in the context of all routes.
 */
export const languagePlugin = new Elysia({ name: "language-plugin" })
  .derive(({ headers }) => {
    const acceptLanguage = headers["accept-language"] || "en";
    
    /**
     * Parsing logic:
     * Header example: "en-US,en;q=0.9,id;q=0.8"
     */
    const langCode = acceptLanguage.split(",")[0].split("-")[0].toLowerCase();
    const translate = createTranslator(langCode);

    return {
      lang: langCode,
      translate,
    };
  });
