import { t, type TSchema } from "elysia";

/**
 * Standardized API response envelope.
 * All endpoints return { message, data } structure.
 */
export function createResponse<T>(message: string, data: T) {
  return { message, data };
}

/**
 * Schema for the standard response envelope (used in Elysia response validation).
 */
export const responseEnvelope = (dataSchema: TSchema) =>
  t.Object({
    message: t.String(),
    data: dataSchema,
  });

/**
 * Pagination metadata schema.
 */
export const paginationMeta = t.Object({
  page: t.Number(),
  limit: t.Number(),
  total: t.Number(),
  totalPages: t.Number(),
});

export type PaginationMeta = typeof paginationMeta.static;
