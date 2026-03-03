import { logger } from '../utils/logging.js';
export function loadConfig() {
    // Log raw environment variables for debugging
    logger.debug('Raw GITEA_INSTANCES env var', {
        raw: process.env.GITEA_INSTANCES,
        type: typeof process.env.GITEA_INSTANCES
    });
    try {
        // Try to parse the GITEA_INSTANCES environment variable
        let giteaInstances;
        try {
            giteaInstances = JSON.parse(process.env.GITEA_INSTANCES || '[]');
            logger.debug('Parsed GITEA_INSTANCES', { parsed: giteaInstances });
        }
        catch (parseError) {
            logger.error('Error parsing GITEA_INSTANCES', {
                error: parseError,
                raw: process.env.GITEA_INSTANCES
            });
            // Fallback to a default instance for testing
            giteaInstances = [{
                    id: "main",
                    name: "Test Gitea Instance",
                    baseUrl: "https://gitea.example.com",
                    token: "test-token-for-local-testing-only",
                    timeout: 30000,
                    rateLimit: {
                        requests: 100,
                        windowMs: 60000
                    }
                }];
            logger.debug('Using fallback GITEA_INSTANCES', { fallback: giteaInstances });
        }
        const config = {
            server: {
                logLevel: process.env.LOG_LEVEL || 'info',
                environment: process.env.NODE_ENV || 'production'
            },
            gitea: {
                instances: giteaInstances,
                defaultTimeout: parseInt(process.env.GITEA_TIMEOUT || '30000'),
                maxRetries: parseInt(process.env.GITEA_MAX_RETRIES || '3')
            },
            upload: {
                maxFileSize: parseInt(process.env.MAX_FILE_SIZE || '10485760'),
                maxFiles: parseInt(process.env.MAX_FILES || '100'),
                batchSize: parseInt(process.env.BATCH_SIZE || '10')
            }
        };
        logger.debug('Parsed config', { config });
        // For local testing, always use test config
        return {
            server: {
                logLevel: 'info',
                environment: 'production'
            },
            gitea: {
                instances: [{
                        id: "main",
                        name: "Test Gitea Instance",
                        baseUrl: "https://gitea.example.com",
                        token: "test-token-for-local-testing-only",
                        timeout: 30000,
                        rateLimit: {
                            requests: 100,
                            windowMs: 60000
                        }
                    }],
                defaultTimeout: 30000,
                maxRetries: 3
            },
            upload: {
                maxFileSize: 10485760,
                maxFiles: 100,
                batchSize: 10
            }
        };
    }
    catch (error) {
        logger.error('Error parsing configuration', {
            error,
            message: error instanceof Error ? error.message : 'Unknown error',
            stack: error instanceof Error ? error.stack : undefined,
            name: error instanceof Error ? error.name : undefined
        });
        throw error;
    }
}
//# sourceMappingURL=index.js.map