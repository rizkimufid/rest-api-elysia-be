/**
 * POST /auth/register
 */
export declare const registerBody: import("@sinclair/typebox").TObject<{
    email: import("@sinclair/typebox").TString;
    password: import("@sinclair/typebox").TString;
    name: import("@sinclair/typebox").TString;
}>;
export type RegisterBody = typeof registerBody.static;
/**
 * POST /auth/login
 */
export declare const loginBody: import("@sinclair/typebox").TObject<{
    email: import("@sinclair/typebox").TString;
    password: import("@sinclair/typebox").TString;
}>;
export type LoginBody = typeof loginBody.static;
/**
 * POST /auth/refresh
 */
export declare const refreshBody: import("@sinclair/typebox").TObject<{
    refresh_token: import("@sinclair/typebox").TString;
}>;
export type RefreshBody = typeof refreshBody.static;
/**
 * Token response schema
 */
export declare const tokenData: import("@sinclair/typebox").TObject<{
    access_token: import("@sinclair/typebox").TString;
    refresh_token: import("@sinclair/typebox").TString;
    token_type: import("@sinclair/typebox").TLiteral<"Bearer">;
    expires_in: import("@sinclair/typebox").TNumber;
}>;
export declare const tokenResponse: import("@sinclair/typebox").TObject<{
    message: import("@sinclair/typebox").TString;
    data: import("elysia").TSchema;
}>;
/**
 * Message-only response schema (for register success, etc.)
 */
export declare const messageResponse: import("@sinclair/typebox").TObject<{
    message: import("@sinclair/typebox").TString;
    data: import("elysia").TSchema;
}>;
