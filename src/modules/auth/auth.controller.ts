import { Elysia } from "elysia";
import { jwt } from "@elysiajs/jwt";
import { env } from "@/config/env";
import { createResponse } from "@/common/response";
import {
  registerBody,
  loginBody,
  refreshBody,
  tokenResponse,
  messageResponse,
} from "./auth.schema";
import {
  hashPassword,
  verifyPassword,
  findUserByEmail,
  createUser,
  buildJwtPayload,
  parseExpiryToSeconds,
} from "./auth.service";
import { authGuard } from "./auth.guard";

const accessTokenExpiry = parseExpiryToSeconds(env.JWT_EXPIRES_IN);
const refreshTokenExpiry = parseExpiryToSeconds(env.JWT_REFRESH_EXPIRES_IN);

/**
 * Auth module controller.
 * Registers all auth-related routes under the /auth prefix.
 */
export const authController = new Elysia({ prefix: "/auth" })
  .use(
    jwt({
      name: "jwt",
      secret: env.JWT_SECRET,
    })
  )
  .use(
    jwt({
      name: "jwtRefresh",
      secret: env.JWT_REFRESH_SECRET,
    })
  )
  /**
   * POST /auth/register
   * Register a new user account.
   */
  .post(
    "/register",
    async ({ body }) => {
      const existing = await findUserByEmail(body.email);

      if (existing) {
        const err = new Error("Email already registered") as Error & {
          status: number;
        };
        err.status = 400;
        throw err;
      }

      const passwordHash = await hashPassword(body.password);

      await createUser({
        email: body.email,
        passwordHash,
        name: body.name,
      });

      return createResponse("User registered successfully", null);
    },
    {
      body: registerBody,
      response: { 200: messageResponse },
    }
  )
  /**
   * POST /auth/login
   * Authenticate user and return JWT tokens.
   */
  .post(
    "/login",
    async ({ body, jwt, jwtRefresh }) => {
      const user = await findUserByEmail(body.email);

      if (!user) {
        throw new Error("Invalid email or password");
      }

      if (!user.isActive) {
        const err = new Error("Account is deactivated") as Error & {
          status: number;
        };
        err.status = 403;
        throw err;
      }

      const validPassword = await verifyPassword(
        body.password,
        user.passwordHash
      );

      if (!validPassword) {
        throw new Error("Invalid email or password");
      }

      const payload = buildJwtPayload(user);

      const accessToken = await jwt.sign(payload);
      const refreshToken = await jwtRefresh.sign(payload);

      return createResponse("Login successful", {
        access_token: accessToken,
        refresh_token: refreshToken,
        token_type: "Bearer" as const,
        expires_in: accessTokenExpiry,
      });
    },
    {
      body: loginBody,
      response: { 200: tokenResponse },
    }
  )
  /**
   * POST /auth/refresh
   * Refresh an expired access token using a valid refresh token.
   */
  .post(
    "/refresh",
    async ({ body, jwt, jwtRefresh }) => {
      const payload = await jwtRefresh.verify(body.refresh_token);

      if (!payload) {
        throw new Error("Invalid or expired refresh token");
      }

      const newPayload: { sub: string; email: string; role: string } = {
        sub: payload.sub as string,
        email: payload.email as string,
        role: payload.role as string,
      };

      const newAccessToken = await jwt.sign(newPayload);
      const newRefreshToken = await jwtRefresh.sign(newPayload);

      return createResponse("Token refreshed successfully", {
        access_token: newAccessToken,
        refresh_token: newRefreshToken,
        token_type: "Bearer" as const,
        expires_in: accessTokenExpiry,
      });
    },
    {
      body: refreshBody,
      response: { 200: tokenResponse },
    }
  )
  /**
   * GET /auth/me
   * Get current authenticated user info.
   */
  .use(authGuard())
  .get("/me", async ({ user }) => {
    return createResponse("Authenticated user retrieved", {
      id: user.sub,
      email: user.email,
      role: user.role,
    });
  });
