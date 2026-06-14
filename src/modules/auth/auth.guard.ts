import { Elysia } from "elysia";
import { bearer } from "@elysiajs/bearer";
import type { JwtPayload } from "@/types";
import { getTranslator } from "@/common/get-translator";
import { jwtService } from "./jwt.service";

/**
 * Creates a middleware that verifies the JWT token and attaches user to context.
 */
export function authGuard() {
  return new Elysia({ name: "guard.auth" })
    .use(bearer())
    .derive({ as: "scoped" }, async ({ headers, bearer }) => {
      const translate = getTranslator(headers);

      if (!bearer) {
        const err = new Error(translate("MSG_AUTH_HEADER_INVALID")) as Error & {
          status: number;
        };
        err.status = 401;
        throw err;
      }

      const payload = await jwtService.verifyAccess(bearer);

      if (!payload) {
        const err = new Error(translate("MSG_AUTH_INVALID_TOKEN")) as Error & {
          status: number;
        };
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
  return new Elysia({ name: "guard.rbac" }).derive(
    { as: "scoped" },
    (context) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const user = (context as any).user as JwtPayload | undefined;

      // Initialization Translator
      const translate = getTranslator(context.headers);

      if (!user) {
        const err = new Error(translate("MSG_AUTH_INVALID_TOKEN")) as Error & {
          status: number;
        };
        err.status = 401;
        throw err;
      }

      if (!allowedRoles.includes(user.role)) {
        const err = new Error(translate("MSG_AUTH_NO_PERMISSION")) as Error & {
          status: number;
        };
        err.status = 403;
        throw err;
      }

      return {};
    },
  );
}
