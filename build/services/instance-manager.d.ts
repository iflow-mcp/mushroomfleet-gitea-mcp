import { GiteaClient } from '../gitea/client.js';
export declare function getGiteaClient(instanceId: string): Promise<GiteaClient>;
export declare function listGiteaInstances(): Promise<string[]>;
