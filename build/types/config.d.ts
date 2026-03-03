import { z } from 'zod';
export declare const GiteaInstanceSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    baseUrl: z.ZodString;
    token: z.ZodString;
    timeout: z.ZodDefault<z.ZodNumber>;
    rateLimit: z.ZodDefault<z.ZodObject<{
        requests: z.ZodDefault<z.ZodNumber>;
        windowMs: z.ZodDefault<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        requests: number;
        windowMs: number;
    }, {
        requests?: number | undefined;
        windowMs?: number | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    token: string;
    id: string;
    name: string;
    baseUrl: string;
    timeout: number;
    rateLimit: {
        requests: number;
        windowMs: number;
    };
}, {
    token: string;
    id: string;
    name: string;
    baseUrl: string;
    timeout?: number | undefined;
    rateLimit?: {
        requests?: number | undefined;
        windowMs?: number | undefined;
    } | undefined;
}>;
export declare const ConfigSchema: z.ZodObject<{
    server: z.ZodObject<{
        logLevel: z.ZodDefault<z.ZodEnum<["debug", "info", "warn", "error"]>>;
        environment: z.ZodDefault<z.ZodEnum<["development", "staging", "production"]>>;
    }, "strip", z.ZodTypeAny, {
        logLevel: "error" | "warn" | "info" | "debug";
        environment: "development" | "staging" | "production";
    }, {
        logLevel?: "error" | "warn" | "info" | "debug" | undefined;
        environment?: "development" | "staging" | "production" | undefined;
    }>;
    gitea: z.ZodObject<{
        instances: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
            baseUrl: z.ZodString;
            token: z.ZodString;
            timeout: z.ZodDefault<z.ZodNumber>;
            rateLimit: z.ZodDefault<z.ZodObject<{
                requests: z.ZodDefault<z.ZodNumber>;
                windowMs: z.ZodDefault<z.ZodNumber>;
            }, "strip", z.ZodTypeAny, {
                requests: number;
                windowMs: number;
            }, {
                requests?: number | undefined;
                windowMs?: number | undefined;
            }>>;
        }, "strip", z.ZodTypeAny, {
            token: string;
            id: string;
            name: string;
            baseUrl: string;
            timeout: number;
            rateLimit: {
                requests: number;
                windowMs: number;
            };
        }, {
            token: string;
            id: string;
            name: string;
            baseUrl: string;
            timeout?: number | undefined;
            rateLimit?: {
                requests?: number | undefined;
                windowMs?: number | undefined;
            } | undefined;
        }>, "many">;
        defaultTimeout: z.ZodDefault<z.ZodNumber>;
        maxRetries: z.ZodDefault<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        instances: {
            token: string;
            id: string;
            name: string;
            baseUrl: string;
            timeout: number;
            rateLimit: {
                requests: number;
                windowMs: number;
            };
        }[];
        defaultTimeout: number;
        maxRetries: number;
    }, {
        instances: {
            token: string;
            id: string;
            name: string;
            baseUrl: string;
            timeout?: number | undefined;
            rateLimit?: {
                requests?: number | undefined;
                windowMs?: number | undefined;
            } | undefined;
        }[];
        defaultTimeout?: number | undefined;
        maxRetries?: number | undefined;
    }>;
    upload: z.ZodObject<{
        maxFileSize: z.ZodDefault<z.ZodNumber>;
        maxFiles: z.ZodDefault<z.ZodNumber>;
        batchSize: z.ZodDefault<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        maxFileSize: number;
        maxFiles: number;
        batchSize: number;
    }, {
        maxFileSize?: number | undefined;
        maxFiles?: number | undefined;
        batchSize?: number | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    server: {
        logLevel: "error" | "warn" | "info" | "debug";
        environment: "development" | "staging" | "production";
    };
    gitea: {
        instances: {
            token: string;
            id: string;
            name: string;
            baseUrl: string;
            timeout: number;
            rateLimit: {
                requests: number;
                windowMs: number;
            };
        }[];
        defaultTimeout: number;
        maxRetries: number;
    };
    upload: {
        maxFileSize: number;
        maxFiles: number;
        batchSize: number;
    };
}, {
    server: {
        logLevel?: "error" | "warn" | "info" | "debug" | undefined;
        environment?: "development" | "staging" | "production" | undefined;
    };
    gitea: {
        instances: {
            token: string;
            id: string;
            name: string;
            baseUrl: string;
            timeout?: number | undefined;
            rateLimit?: {
                requests?: number | undefined;
                windowMs?: number | undefined;
            } | undefined;
        }[];
        defaultTimeout?: number | undefined;
        maxRetries?: number | undefined;
    };
    upload: {
        maxFileSize?: number | undefined;
        maxFiles?: number | undefined;
        batchSize?: number | undefined;
    };
}>;
export type Config = z.infer<typeof ConfigSchema>;
export type GiteaInstance = z.infer<typeof GiteaInstanceSchema>;
