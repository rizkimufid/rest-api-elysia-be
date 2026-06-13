import { Elysia } from "elysia";
import type { JwtPayload } from "@/types";
/**
 * JWT authentication guard plugin.
 * Extracts the Bearer token from the Authorization header.
 */
export declare const jwtGuard: Elysia<"", {
    decorator: {};
    store: {};
    derive: {
        readonly bearer: string | undefined;
    };
    resolve: {};
}, {
    typebox: {};
    error: {};
} & {
    typebox: {};
    error: {};
}, {
    schema: {};
    standaloneSchema: {};
    macro: {};
    macroFn: {};
    parser: {};
    response: {};
} & {
    schema: {};
    standaloneSchema: {};
    macro: {};
    macroFn: {};
    parser: {};
    response: import("elysia").ExtractErrorFromHandle<{
        readonly bearer: string | undefined;
    }>;
}, {}, {
    derive: {
        readonly authToken: string;
    };
    resolve: {};
    schema: {};
    standaloneSchema: {};
    response: import("elysia").ExtractErrorFromHandle<{
        readonly authToken: string;
    }>;
}, {
    derive: {};
    resolve: {};
    schema: {};
    standaloneSchema: {};
    response: {};
} & {
    derive: {};
    resolve: {};
    schema: {};
    standaloneSchema: {};
    response: {};
}>;
/**
 * Creates a middleware that verifies the JWT token and attaches user to context.
 * Must be used in a scope where the `jwt` plugin is already registered.
 */
export declare function authGuard(): Elysia<"", {
    decorator: {};
    store: {};
    derive: {
        readonly bearer: string | undefined;
    };
    resolve: {};
}, {
    typebox: {};
    error: {};
} & {
    typebox: {};
    error: {};
}, {
    schema: {};
    standaloneSchema: {};
    macro: {};
    macroFn: {};
    parser: {};
    response: {};
} & {
    schema: {};
    standaloneSchema: {};
    macro: {};
    macroFn: {};
    parser: {};
    response: import("elysia").ExtractErrorFromHandle<{
        readonly bearer: string | undefined;
    }>;
}, {}, {
    derive: {
        readonly user: JwtPayload;
    };
    resolve: {};
    schema: {};
    standaloneSchema: {};
    response: import("elysia").ExtractErrorFromHandle<{
        readonly user: JwtPayload;
    }>;
}, {
    derive: {};
    resolve: {};
    schema: {};
    standaloneSchema: {};
    response: {};
} & {
    derive: {
        readonly authToken: string;
    };
    resolve: {};
    schema: {};
    standaloneSchema: {};
    response: import("elysia").ExtractErrorFromHandle<{
        readonly authToken: string;
    }>;
}>;
/**
 * Role-Based Access Control guard.
 * Must be used after authGuard(). Throws if user's role is not in allowed roles.
 */
export declare function rbacGuard(allowedRoles: string[]): Elysia<"", {
    decorator: {};
    store: {};
    derive: {};
    resolve: {};
}, {
    typebox: {};
    error: {};
}, {
    schema: {};
    standaloneSchema: {};
    macro: {};
    macroFn: {};
    parser: {};
    response: {};
}, {}, {
    derive: {};
    resolve: {};
    schema: {};
    standaloneSchema: {};
    response: import("elysia").ExtractErrorFromHandle<{}>;
}, {
    derive: {};
    resolve: {};
    schema: {};
    standaloneSchema: {};
    response: {};
}>;
