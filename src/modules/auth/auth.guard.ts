import { Elysia } from "elysia";
import { bearer } from "@elysiajs/bearer";
import type { JwtPayload } from "@/types";

/**
 * JWT authentication guard plugin.
 * Extracts the Bearer token from the Authorization header.
 */
export const jwtGuard = new Elysia({ name: "guard.jwt" })
  .use(bearer())
  .derive({ as: "scoped" }, ({ headers }) => {
    const authorization = headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
      const err = new Error("Missing or invalid authorization header") as Error & { status: number };
      err.status = 401;
      throw err;
    }

    return { authToken: authorization.slice(7) };
  });

/**
 * Creates a middleware that verifies the JWT token and attaches user to context.
 * Must be used in a scope where the `jwt` plugin is already registered.
 */
export function authGuard() {
  return new Elysia({ name: "guard.auth" })
    .use(jwtGuard)
    .derive({ as: "scoped" }, async (context) => {
      const { authToken } = context;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const jwt = (context as any).jwt as {
        verify: (token: string) => Promise<Record<string, unknown> | null>;
      };

      const payload = await jwt.verify(authToken!);

      if (!payload) {
        const err = new Error("Invalid or expired token") as Error & { status: number };
        err.status = 401;
        throw err;
      }

      return {
        user: payload as unknown as JwtPayload,
      };
    });
}

/**
 * Role-Based Access Control guard.
 * Must be used after authGuard(). Throws if user's role is not in allowed roles.
 */
export function rbacGuard(allowedRoles: string[]) {
  return new Elysia({ name: "guard.rbac" })
    .derive({ as: "scoped" }, (context) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const user = (context as any).user as JwtPayload | undefined;

      if (!user) {
        const err = new Error("Authentication required") as Error & { status: number };
        err.status = 401;
        throw err;
      }

      if (!allowedRoles.includes(user.role)) {
        const err = new Error(
          "You do not have permission to perform this action"
        ) as Error & { status: number };
        err.status = 403;
        throw err;
      }

      return {};
    });
}
