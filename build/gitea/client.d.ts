import type { GiteaInstance } from '../config/index.js';
export declare class GiteaClient {
    private rateLimiter;
    private instance;
    constructor(instance: GiteaInstance);
    private makeRequest;
    createRepository(params: {
        name: string;
        description?: string;
        private?: boolean;
        autoInit?: boolean;
        defaultBranch?: string;
    }): Promise<any>;
    uploadFile(params: {
        owner: string;
        repo: string;
        path: string;
        content: string;
        message: string;
        branch?: string;
    }): Promise<any>;
    batchUploadFiles(params: {
        owner: string;
        repo: string;
        files: Array<{
            path: string;
            content: string;
        }>;
        message: string;
        branch?: string;
        batchSize?: number;
    }): Promise<(PromiseRejectedResult | PromiseFulfilledResult<any>)[]>;
}
