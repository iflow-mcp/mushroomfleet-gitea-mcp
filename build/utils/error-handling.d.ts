export declare enum ErrorCode {
    VALIDATION_ERROR = "VALIDATION_ERROR",
    NOT_FOUND = "NOT_FOUND",
    UNAUTHORIZED = "UNAUTHORIZED",
    EXTERNAL_API_ERROR = "EXTERNAL_API_ERROR",
    RATE_LIMITED = "RATE_LIMITED",
    INTERNAL_ERROR = "INTERNAL_ERROR"
}
export declare class AppError extends Error {
    code: ErrorCode;
    statusCode: number;
    details?: any | undefined;
    constructor(code: ErrorCode, message: string, statusCode?: number, details?: any | undefined);
}
export declare function setupErrorHandling(): void;
export declare function handleMcpError(error: unknown): Error;
