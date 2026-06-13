import type { UpdateUserBody } from "./user.schema";
/**
 * Get all users with role info, paginated.
 */
export declare function getUsers(options: {
    page: number;
    limit: number;
    search?: string;
}): Promise<{
    data: {
        createdAt: string;
        updatedAt: string;
        id: string;
        email: string;
        name: string;
        role: string | null;
        isActive: boolean;
    }[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}>;
/**
 * Get a single user by ID with role info.
 */
export declare function getUserById(id: string): Promise<{
    createdAt: string;
    updatedAt: string;
    id: string;
    email: string;
    name: string;
    role: string | null;
    isActive: boolean;
} | null>;
/**
 * Update a user by ID.
 */
export declare function updateUser(id: string, data: UpdateUserBody): Promise<{
    createdAt: string;
    updatedAt: string;
    id: string;
    email: string;
    name: string;
    role: string | null;
    isActive: boolean;
} | null>;
/**
 * Soft-delete (deactivate) a user by ID.
 */
export declare function deactivateUser(id: string): Promise<{
    id: string;
}>;
