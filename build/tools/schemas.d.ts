import { z } from 'zod';
export declare const CreateRepositorySchema: z.ZodObject<{
    instanceId: z.ZodString;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    private: z.ZodDefault<z.ZodBoolean>;
    autoInit: z.ZodDefault<z.ZodBoolean>;
    defaultBranch: z.ZodDefault<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name: string;
    instanceId: string;
    private: boolean;
    autoInit: boolean;
    defaultBranch: string;
    description?: string | undefined;
}, {
    name: string;
    instanceId: string;
    description?: string | undefined;
    private?: boolean | undefined;
    autoInit?: boolean | undefined;
    defaultBranch?: string | undefined;
}>;
export declare const FileSchema: z.ZodObject<{
    path: z.ZodString;
    content: z.ZodString;
}, "strip", z.ZodTypeAny, {
    path: string;
    content: string;
}, {
    path: string;
    content: string;
}>;
export declare const UploadFilesSchema: z.ZodObject<{
    instanceId: z.ZodString;
    owner: z.ZodString;
    repository: z.ZodString;
    files: z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        content: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
        content: string;
    }, {
        path: string;
        content: string;
    }>, "many">;
    message: z.ZodString;
    branch: z.ZodDefault<z.ZodString>;
    batchSize: z.ZodDefault<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    message: string;
    batchSize: number;
    instanceId: string;
    owner: string;
    repository: string;
    files: {
        path: string;
        content: string;
    }[];
    branch: string;
}, {
    message: string;
    instanceId: string;
    owner: string;
    repository: string;
    files: {
        path: string;
        content: string;
    }[];
    batchSize?: number | undefined;
    branch?: string | undefined;
}>;
export type CreateRepositoryParams = z.infer<typeof CreateRepositorySchema>;
export type UploadFilesParams = z.infer<typeof UploadFilesSchema>;
export type FileParams = z.infer<typeof FileSchema>;
