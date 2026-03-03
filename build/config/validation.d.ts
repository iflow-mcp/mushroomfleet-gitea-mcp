export declare function validateConfig(): Promise<{
    server: {
        logLevel: "debug" | "info" | "warn" | "error";
        environment: "development" | "staging" | "production";
    };
    gitea: {
        instances: {
            name: string;
            id: string;
            baseUrl: string;
            token: string;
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
}>;
