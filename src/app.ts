import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { openapi, fromTypes } from "@elysia/openapi";
import { errorHandler } from "@/common/error-handler";
import { languagePlugin } from "@/common/language";
import { logger } from "@/common/logger";
import { createResponse } from "@/common/response";
import { authController } from "@/modules/auth/auth.controller";
import { userController } from "@/modules/user/user.controller";

/**
 * Application factory.
 * Composes all plugins, middleware, and module controllers into a single Elysia app.
 */
export const app = new Elysia()
  // Global plugins
  .use(cors({
    origin: 'localhost:3000',
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization'],
  }))
  .use(languagePlugin)
  .use(openapi({ references: fromTypes() }))
  .use(logger)
  .use(errorHandler)

  // Health check
  .get("/health", () => createResponse("Server is healthy", { timestamp: new Date().toISOString() }))

  // Module controllers
  .use(authController)
  .use(userController);

export type App = typeof app;
