import { Elysia } from "elysia";
import { createTranslator } from "@/i18n";

export const languagePlugin = new Elysia({
  name: "language-plugin",
}).derive({ as: "global" }, ({ headers }) => {
  const acceptLanguage = headers["accept-language"] || "en";

  const langCode = acceptLanguage.split(",")[0].split("-")[0].toLowerCase();

  return {
    lang: langCode,
    translate: createTranslator(langCode),
  };
});
