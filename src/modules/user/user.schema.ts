import { t } from "elysia";
import { responseEnvelope, paginationMeta } from "@/common/response";

/**
 * User response data schema (safe, no password hash).
 */
export const userData = t.Object({
  id: t.String(),
  email: t.String(),
  name: t.String(),
  role: t.Union([t.String(), t.Null()]),
  isActive: t.Boolean(),
  createdAt: t.String(),
  updatedAt: t.String(),
});

/**
 * Single user response.
 */
export const userResponse = responseEnvelope(userData);

/**
 * User list response with pagination.
 */
export const userListResponse = t.Object({
  message: t.String(),
  data: t.Array(userData),
  meta: paginationMeta,
});

/**
 * PATCH /users/:id body.
 */
export const updateUserBody = t.Object({
  name: t.Optional(t.String({ minLength: 1 })),
  email: t.Optional(t.String({ format: "email" })),
  isActive: t.Optional(t.Boolean()),
  roleId: t.Optional(t.Union([t.String(), t.Null()])),
});
export type UpdateUserBody = typeof updateUserBody.static;

/**
 * Query params for user list (pagination).
 */
export const userListQuery = t.Object({
  page: t.Optional(t.Numeric({ default: 1, minimum: 1 })),
  limit: t.Optional(t.Numeric({ default: 10, minimum: 1, maximum: 100 })),
  search: t.Optional(t.String()),
});
export type UserListQuery = typeof userListQuery.static;
