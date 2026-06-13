import type { InferSelectModel, InferInsertModel } from "drizzle-orm";
import type { users, roles } from "@/db/schema";
/**
 * User types derived from Drizzle schema.
 */
export type User = InferSelectModel<typeof users>;
export type NewUser = InferInsertModel<typeof users>;
/**
 * Role types derived from Drizzle schema.
 */
export type Role = InferSelectModel<typeof roles>;
export type NewRole = InferInsertModel<typeof roles>;
/**
 * User with role relation included.
 */
export type UserWithRole = User & {
    role: Role | null;
};
/**
 * JWT payload structure.
 */
export interface JwtPayload {
    sub: string;
    email: string;
    role: string;
    [key: string]: string;
}
