import { t } from "elysia";
import { responseEnvelope } from "@/common/response";

/**
 * POST /auth/register
 */
export const registerBody = t.Object({
  email: t.String({ format: "email" }),
  password: t.String({ minLength: 8 }),
  name: t.String({ minLength: 1 }),
});
export type RegisterBody = typeof registerBody.static;

/**
 * POST /auth/login
 */
export const loginBody = t.Object({
  email: t.String({ format: "email" }),
  password: t.String({ minLength: 1 }),
});
export type LoginBody = typeof loginBody.static;

/**
 * POST /auth/refresh
 */
export const refreshBody = t.Object({
  refresh_token: t.String({ minLength: 1 }),
});
export type RefreshBody = typeof refreshBody.static;

/**
 * Token response schema
 */
export const tokenData = t.Object({
  access_token: t.String(),
  refresh_token: t.String(),
  token_type: t.Literal("Bearer"),
  expires_in: t.Number(),
});

export const tokenResponse = responseEnvelope(tokenData);

/**
 * Message-only response schema (for register success, etc.)
 */
export const messageResponse = responseEnvelope(t.Null());
