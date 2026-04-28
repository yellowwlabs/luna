import { PinataSDK } from "pinata";
import { EnvironmentManager } from "./utils/environment";


export interface StorageProvider {
    upload(data: Buffer, metadata?: Record<string, string>): Promise<string>;
    download(storageId: string): Promise<Buffer>;
    getGatewayUrl(storageId: string): string;
    delete?(storageId: string): Promise<void>;
}

export interface UploadResult {
    storageId: string;
    gatewayUrl: string;
}

export class PinataStorage implements StorageProvider {
    private sdk: PinataSDK;
    private gatewayUrl: string;

    constructor(jwt: string, gatewayUrl: string) {
        this.sdk = new PinataSDK({ pinataJwt: jwt, pinataGateway: gatewayUrl.replace(/\/$/, "") });
        this.gatewayUrl = gatewayUrl.replace(/\/$/, "");
    }

    async upload(data: Buffer, metadata?: Record<string, string>): Promise<string> {
        try {
            const blob = new Blob([new Uint8Array(data)], {
                type: metadata?.contentType || "application/octet-stream"
            });
            const file = new File([blob], metadata?.filename || "document", {
                type: metadata?.contentType || "application/octet-stream",
            });
            const result = await this.sdk.upload.private.file(file, {
                metadata: {
                    name: metadata?.name || "Encrypted Document",
                    keyvalues: metadata || {},
                },
            });
            return result.cid;
        } catch (error) {
            throw new Error(`Failed to upload to IPFS: ${error instanceof Error ? error.message : String(error)}`);
        }
    }

    async download(cid: string): Promise<Buffer> {
        try {
            const { data } = await this.sdk.gateways.private.get(cid);
            if (data instanceof Blob) return Buffer.from(await data.arrayBuffer());
            if (data instanceof ArrayBuffer) return Buffer.from(data);
            if (typeof data === "string") return Buffer.from(data);
            return Buffer.from(JSON.stringify(data));
        } catch (error) {
            throw new Error(`Failed to download from IPFS: ${error instanceof Error ? error.message : String(error)}`);
        }
    }

    getGatewayUrl(cid: string): string {
        return `${this.gatewayUrl}/ipfs/${cid}`;
    }

    async delete(cid: string): Promise<void> {
        try {
            await this.sdk.files.private.delete([cid]);
        } catch (error) {
            throw new Error(`Failed to unpin from IPFS: ${error instanceof Error ? error.message : String(error)}`);
        }
    }
}

export function getStorageProvider(config?: ReturnType<typeof EnvironmentManager.getStorageConfig>): StorageProvider {
    const cfg = config ?? EnvironmentManager.getStorageConfig();
    if (!cfg.pinataJwt) throw new Error('PINATA_JWT is required');
    return new PinataStorage(cfg.pinataJwt, cfg.pinataGateway);
}

export async function uploadToStorage(data: Buffer, metadata?: Record<string, string>): Promise<UploadResult & { provider: string }> {
    const config = EnvironmentManager.getStorageConfig();
    const provider = getStorageProvider(config);
    const storageId = await provider.upload(data, metadata);
    return { storageId, gatewayUrl: provider.getGatewayUrl(storageId), provider: config.provider };
}

export async function downloadFromStorage(storageId: string): Promise<Buffer> {
    return getStorageProvider().download(storageId);
}