import { Elysia } from "elysia";
import { jwt } from "@elysiajs/jwt";
import { env } from "@/config/env";
import { createResponse } from "@/common/response";
import { responseEnvelope } from "@/common/response";
import { t } from "elysia";
import { authGuard, rbacGuard } from "@/modules/auth/auth.guard";
import {
  userResponse,
  userListResponse,
  updateUserBody,
  userListQuery,
} from "./user.schema";
import {
  getUsers,
  getUserById,
  updateUser,
  deactivateUser,
} from "./user.service";

/**
 * User module controller.
 * All routes are protected and require authentication.
 * Some routes require specific roles (RBAC).
 */
export const userController = new Elysia({ prefix: "/users" })
  .use(
    jwt({
      name: "jwt",
      secret: env.JWT_SECRET,
    })
  )
  .use(authGuard())

  /**
   * GET /users
   * List all users with pagination. Admin only.
   */
  .use(rbacGuard(["admin"]))
  .get(
    "/",
    async ({ query }) => {
      const result = await getUsers({
        page: query.page ?? 1,
        limit: query.limit ?? 10,
        search: query.search,
      });

      return {
        message: "Users retrieved successfully",
        data: result.data,
        meta: result.meta,
      };
    },
    {
      query: userListQuery,
      response: { 200: userListResponse },
    }
  )

  /**
   * GET /users/:id
   * Get a single user. Admin or self.
   */
  .use(rbacGuard(["admin", "user"]))
  .get(
    "/:id",
    async ({ params, user }) => {
      // Non-admin users can only view their own profile
      if (user.role !== "admin" && user.sub !== params.id) {
        const err = new Error(
          "You do not have permission to perform this action"
        ) as Error & { status: number };
        err.status = 403;
        throw err;
      }

      const userData = await getUserById(params.id);

      if (!userData) {
        const err = new Error("User not found") as Error & { status: number };
        err.status = 404;
        throw err;
      }

      return createResponse("User retrieved successfully", userData);
    },
    {
      response: { 200: userResponse },
    }
  )

  /**
   * PATCH /users/:id
   * Update a user. Admin or self.
   */
  .patch(
    "/:id",
    async ({ params, body, user }) => {
      if (user.role !== "admin" && user.sub !== params.id) {
        const err = new Error(
          "You do not have permission to perform this action"
        ) as Error & { status: number };
        err.status = 403;
        throw err;
      }

      // Non-admin cannot change role or active status
      if (user.role !== "admin") {
        if (body.isActive !== undefined || body.roleId !== undefined) {
          const err = new Error(
            "You do not have permission to change role or status"
          ) as Error & { status: number };
          err.status = 403;
          throw err;
        }
      }

      const updated = await updateUser(params.id, body);

      if (!updated) {
        const err = new Error("User not found") as Error & { status: number };
        err.status = 404;
        throw err;
      }

      return createResponse("User updated successfully", updated);
    },
    {
      body: updateUserBody,
      response: { 200: userResponse },
    }
  )

  /**
   * DELETE /users/:id
   * Soft-delete (deactivate) a user. Admin only.
   */
  .use(rbacGuard(["admin"]))
  .delete(
    "/:id",
    async ({ params }) => {
      const result = await deactivateUser(params.id);

      if (!result) {
        const err = new Error("User not found") as Error & { status: number };
        err.status = 404;
        throw err;
      }

      return createResponse("User deactivated successfully", null);
    },
    {
      response: {
        200: responseEnvelope(t.Null()),
      },
    }
  );
