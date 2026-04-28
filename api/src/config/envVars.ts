import dotenv from 'dotenv';
import path from "node:path"

dotenv.config({
    path: path.resolve(process.cwd(), '.env')
});

export const envVars = {
    MIDNIGHT_NETWORK: process.env.MIDNIGHT_NETWORK ?? 'undeployed',
    MIDNIGHT_INDEXER_URL: process.env.MIDNIGHT_INDEXER_URL || 'https://indexer.preprod.midnight.network/api/v3/graphql',
    MIDNIGHT_INDEXER_WS_URL: process.env.MIDNIGHT_INDEXER_WS_URL || 'wss://indexer.preprod.midnight.network/api/v3/graphql/ws',
    MIDNIGHT_NODE_URL: process.env.MIDNIGHT_NODE_URL || 'https://rpc.preprod.midnight.network',
    PROOF_SERVER_URL: process.env.PROOF_SERVER_URL || 'http://127.0.0.1:6300'
} as const;