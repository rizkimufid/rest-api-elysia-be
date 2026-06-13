import type { JwtPayload } from "@/types";
/**
 * Hash a plain-text password using Bun's built-in bcrypt.
 */
export declare function hashPassword(password: string): Promise<string>;
/**
 * Verify a plain-text password against a bcrypt hash.
 */
export declare function verifyPassword(password: string, hash: string): Promise<boolean>;
/**
 * Find a user by email with their role relation.
 */
export declare function findUserByEmail(email: string): Promise<{
    id: string;
    email: string;
    passwordHash: string;
    name: string;
    roleId: string | null;
    isActive: boolean;
    roleName: string | null;
}>;
/**
 * Create a new user in the database.
 */
export declare function createUser(data: {
    email: string;
    passwordHash: string;
    name: string;
    roleId?: string;
}): Promise<{
    id: string;
    email: string;
    name: string;
}>;
/**
 * Build a JWT payload from user data.
 */
export declare function buildJwtPayload(user: {
    id: string;
    email: string;
    roleName: string | null;
}): JwtPayload;
/**
 * Parse token expiration string (e.g. "15m", "7d") to seconds.
 */
export declare function parseExpiryToSeconds(expiry: string): number;
