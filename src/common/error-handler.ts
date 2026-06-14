import { Elysia } from "elysia";
import { createResponse } from "./response";
import { getTranslation } from "@/i18n";
import { getTranslator } from "./get-translator";

/**
 * Global error handler plugin.
 * Returns structured error responses following the { message, data } envelope.
 */
export const errorHandler = new Elysia({
  name: "plugin.error-handler",
}).onError(({ code, error, set, headers }) => {
  // Determine language from header (similar logic to languagePlugin)
  const statusCode = (error as { status?: number }).status;
  const translate = getTranslator(headers);

  if (code === "VALIDATION") {
    set.status = 400;
    return createResponse(translate("MSG_VALIDATION_ERROR"), error.message);
  }

  if (code === "NOT_FOUND") {
    set.status = 404;
    return createResponse(
      translate("MSG_NOT_FOUND"),
      translate("MSG_NOT_FOUND_DESC"),
    );
  }

  if (statusCode === 401) {
    console.error("🔒 401 Unauthorized Error:", error);
    set.status = 401;
    return createResponse(
      translate("MSG_UNAUTHORIZED"),
      error.message || translate("MSG_UNAUTHORIZED_DESC"),
    );
  }

  if (statusCode === 403) {
    set.status = 403;
    return createResponse(
      translate("MSG_FORBIDDEN"),
      error.message || translate("MSG_FORBIDDEN_DESC"),
    );
  }

  // Internal server error
  console.error("Unhandled error:", error);
  set.status = 500;
  return createResponse(
    translate("MSG_INTERNAL_SERVER_ERROR"),
    translate("MSG_INTERNAL_SERVER_ERROR_DESC"),
  );
});
