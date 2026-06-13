import { type TSchema } from "elysia";
/**
 * Standardized API response envelope.
 * All endpoints return { message, data } structure.
 */
export declare function createResponse<T>(message: string, data: T): {
    message: string;
    data: T;
};
/**
 * Schema for the standard response envelope (used in Elysia response validation).
 */
export declare const responseEnvelope: (dataSchema: TSchema) => import("@sinclair/typebox").TObject<{
    message: import("@sinclair/typebox").TString;
    data: TSchema;
}>;
/**
 * Pagination metadata schema.
 */
export declare const paginationMeta: import("@sinclair/typebox").TObject<{
    page: import("@sinclair/typebox").TNumber;
    limit: import("@sinclair/typebox").TNumber;
    total: import("@sinclair/typebox").TNumber;
    totalPages: import("@sinclair/typebox").TNumber;
}>;
export type PaginationMeta = typeof paginationMeta.static;
