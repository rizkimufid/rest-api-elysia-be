import { eq, ilike, or, sql, count } from "drizzle-orm";
import { getDb } from "@/config/database";
import { users, roles } from "@/db/schema";
import type { UpdateUserBody } from "./user.schema";

/**
 * Get all users with role info, paginated.
 */
export async function getUsers(options: {
  page: number;
  limit: number;
  search?: string;
}) {
  const db = getDb();
  const { page, limit, search } = options;
  const offset = (page - 1) * limit;

  const whereClause = search
    ? or(
        ilike(users.name, `%${search}%`),
        ilike(users.email, `%${search}%`)
      )
    : undefined;

  const [data, totalResult] = await Promise.all([
    db
      .select({
        id: users.id,
        email: users.email,
        name: users.name,
        role: roles.name,
        isActive: users.isActive,
        createdAt: users.createdAt,
        updatedAt: users.updatedAt,
      })
      .from(users)
      .leftJoin(roles, eq(users.roleId, roles.id))
      .where(whereClause)
      .limit(limit)
      .offset(offset)
      .orderBy(users.createdAt),
    db
      .select({ count: count() })
      .from(users)
      .where(whereClause),
  ]);

  const total = totalResult[0]?.count ?? 0;

  return {
    data: data.map((u) => ({
      ...u,
      createdAt: u.createdAt.toISOString(),
      updatedAt: u.updatedAt.toISOString(),
    })),
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

/**
 * Get a single user by ID with role info.
 */
export async function getUserById(id: string) {
  const db = getDb();

  const result = await db
    .select({
      id: users.id,
      email: users.email,
      name: users.name,
      role: roles.name,
      isActive: users.isActive,
      createdAt: users.createdAt,
      updatedAt: users.updatedAt,
    })
    .from(users)
    .leftJoin(roles, eq(users.roleId, roles.id))
    .where(eq(users.id, id))
    .limit(1);

  const user = result[0];
  if (!user) return null;

  return {
    ...user,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  };
}

/**
 * Update a user by ID.
 */
export async function updateUser(id: string, data: UpdateUserBody) {
  const db = getDb();

  const updateData: Record<string, unknown> = {
    updatedAt: new Date(),
  };

  if (data.name !== undefined) updateData.name = data.name;
  if (data.email !== undefined) updateData.email = data.email;
  if (data.isActive !== undefined) updateData.isActive = data.isActive;
  if (data.roleId !== undefined) updateData.roleId = data.roleId;

  const [updated] = await db
    .update(users)
    .set(updateData)
    .where(eq(users.id, id))
    .returning({
      id: users.id,
      email: users.email,
      name: users.name,
      isActive: users.isActive,
    });

  if (!updated) return null;

  return getUserById(updated.id);
}

/**
 * Soft-delete (deactivate) a user by ID.
 */
export async function deactivateUser(id: string) {
  const db = getDb();

  const [updated] = await db
    .update(users)
    .set({ isActive: false, updatedAt: new Date() })
    .where(eq(users.id, id))
    .returning({ id: users.id });

  return updated ?? null;
}
