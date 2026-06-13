import { Elysia } from "elysia";

/**
 * Request logger plugin.
 * Logs method, path, status, and response time for each request.
 */
export const logger = new Elysia({ name: "plugin.logger" })
  .onRequest(({ request }) => {
    const start = Date.now();
    (request as unknown as Record<string, number>).__startTime = start;
  })
  .onAfterHandle(({ request, set, path }) => {
    const start = (request as unknown as Record<string, number>).__startTime;
    const duration = start ? Date.now() - start : 0;
    const method = request.method;
    const status = set.status ?? 200;

    console.log(
      `[${new Date().toISOString()}] ${method} ${path} → ${status} (${duration}ms)`
    );
  });
