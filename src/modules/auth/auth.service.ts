import { eq } from "drizzle-orm";
import { getDb } from "@/config/database";
import { users, roles } from "@/db/schema";
import type { JwtPayload } from "@/types";

/**
 * Hash a plain-text password using Bun's built-in bcrypt.
 */
export async function hashPassword(password: string): Promise<string> {
  return Bun.password.hash(password, {
    algorithm: "bcrypt",
    cost: 10,
  });
}

/**
 * Verify a plain-text password against a bcrypt hash.
 */
export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return Bun.password.verify(password, hash);
}

/**
 * Find a user by email with their role relation.
 */
export async function findUserByEmail(email: string) {
  const db = getDb();

  const result = await db
    .select({
      id: users.id,
      email: users.email,
      passwordHash: users.passwordHash,
      name: users.name,
      roleId: users.roleId,
      isActive: users.isActive,
      roleName: roles.name,
    })
    .from(users)
    .leftJoin(roles, eq(users.roleId, roles.id))
    .where(eq(users.email, email))
    .limit(1);

  return result[0] ?? null;
}

/**
 * Create a new user in the database.
 */
export async function createUser(data: {
  email: string;
  passwordHash: string;
  name: string;
  roleId?: string;
}) {
  const db = getDb();

  const [user] = await db
    .insert(users)
    .values(data)
    .returning({ id: users.id, email: users.email, name: users.name });

  return user;
}

/**
 * Build a JWT payload from user data.
 */
export function buildJwtPayload(user: {
  id: string;
  email: string;
  roleName: string | null;
}): JwtPayload {
  return {
    sub: user.id,
    email: user.email,
    role: user.roleName ?? "user",
  };
}

/**
 * Parse token expiration string (e.g. "15m", "7d") to seconds.
 */
export function parseExpiryToSeconds(expiry: string): number {
  const match = expiry.match(/^(\d+)([smhd])$/);
  if (!match) return 900; // default 15min

  const value = parseInt(match[1], 10);
  const unit = match[2];

  switch (unit) {
    case "s": return value;
    case "m": return value * 60;
    case "h": return value * 3600;
    case "d": return value * 86400;
    default: return 900;
  }
}
