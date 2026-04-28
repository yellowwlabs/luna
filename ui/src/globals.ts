import { Buffer } from 'buffer';

// @ts-expect-error — third-party libs expect process.env.NODE_ENV
globalThis.process = { env: { NODE_ENV: import.meta.env.MODE } };
globalThis.Buffer = Buffer;
