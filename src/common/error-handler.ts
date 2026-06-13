import { Elysia, InternalServerError } from "elysia";
import { createResponse } from "./response";

/**
 * Global error handler plugin.
 * Returns structured error responses following the { message, data } envelope.
 */
export const errorHandler = new Elysia({ name: "plugin.error-handler" })
  .onError(({ code, error, set }) => {
    const statusCode = (error as { status?: number }).status;

    if (code === "VALIDATION") {
      set.status = 400;
      return createResponse("Validation Error", error.message);
    }

    if (code === "NOT_FOUND") {
      set.status = 404;
      return createResponse("Not Found", "The requested resource was not found");
    }

    if (statusCode === 401) {
      set.status = 401;
      return createResponse("Unauthorized", "Authentication required");
    }

    if (statusCode === 403) {
      set.status = 403;
      return createResponse("Forbidden", "You do not have permission to perform this action");
    }

    // Internal server error
    console.error("Unhandled error:", error);
    set.status = 500;
    return createResponse("Internal Server Error", "Something went wrong");
  });
