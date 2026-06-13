declare const envSchema: import("@sinclair/typebox").TObject<{
    PORT: import("@sinclair/typebox").TNumber;
    DB_HOST: import("@sinclair/typebox").TString;
    DB_PORT: import("@sinclair/typebox").TNumber;
    DB_NAME: import("@sinclair/typebox").TString;
    DB_USER: import("@sinclair/typebox").TString;
    DB_PASSWORD: import("@sinclair/typebox").TString;
    JWT_SECRET: import("@sinclair/typebox").TString;
    JWT_EXPIRES_IN: import("@sinclair/typebox").TString;
    JWT_REFRESH_SECRET: import("@sinclair/typebox").TString;
    JWT_REFRESH_EXPIRES_IN: import("@sinclair/typebox").TString;
}>;
export type Env = typeof envSchema.static;
export declare const env: {
    PORT: number;
    DB_HOST: string;
    DB_PORT: number;
    DB_NAME: string;
    DB_USER: string;
    DB_PASSWORD: string;
    JWT_SECRET: string;
    JWT_EXPIRES_IN: string;
    JWT_REFRESH_SECRET: string;
    JWT_REFRESH_EXPIRES_IN: string;
};
export {};
