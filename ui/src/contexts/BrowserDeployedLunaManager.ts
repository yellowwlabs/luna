import {
  BehaviorSubject,
  catchError,
  concatMap,
  filter,
  firstValueFrom,
  interval,
  map,
  type Observable,
  take,
  tap,
  throwError,
  timeout,
} from 'rxjs';
import { pipe as fnPipe } from 'fp-ts/function';
import { type Logger } from 'pino';
import {
  ConnectedAPI,
  type InitialAPI,
} from '@midnight-ntwrk/dapp-connector-api';
import { FetchZkConfigProvider } from '@midnight-ntwrk/midnight-js-fetch-zk-config-provider';
import { httpClientProofProvider } from '@midnight-ntwrk/midnight-js-http-client-proof-provider';
import { indexerPublicDataProvider } from '@midnight-ntwrk/midnight-js-indexer-public-data-provider';
import { NetworkId } from '@midnight-ntwrk/midnight-js-network-id';
import type { ContractAddress } from '@midnight-ntwrk/compact-runtime';
import type { UnboundTransaction } from '@midnight-ntwrk/midnight-js-types';
import semver from 'semver';
import { inMemoryPrivateStateProvider } from '../in-memory-private-state-provider.js';
import type { LunaPrivateState } from '../../../contracts/src/witnesses.js';

export interface InProgressDeployment { readonly status: 'in-progress'; }
export interface DeployedDeployment {
  readonly status: 'deployed';
  readonly contractAddress: ContractAddress;
  readonly providers: LunaUIProviders;
}
export interface FailedDeployment { readonly status: 'failed'; readonly error: Error; }

export type LunaDeployment = InProgressDeployment | DeployedDeployment | FailedDeployment;

export type LunaCircuitKeys = string;

export interface LunaUIProviders {
  privateStateProvider: ReturnType<typeof inMemoryPrivateStateProvider<string, LunaPrivateState>>;
  zkConfigProvider: FetchZkConfigProvider<LunaCircuitKeys>;
  proofProvider: ReturnType<typeof httpClientProofProvider>;
  publicDataProvider: ReturnType<typeof indexerPublicDataProvider>;
  walletProvider: {
    getCoinPublicKey(): string;
    getEncryptionPublicKey(): string;
    balanceTx(tx: UnboundTransaction, ttl?: Date): Promise<unknown>;
  };
  midnightProvider: {
    submitTx(tx: unknown): Promise<string>;
  };
}

const COMPATIBLE_CONNECTOR_API_VERSION = '4.x';

const getFirstCompatibleWallet = (): InitialAPI | undefined => {
  if (!window.midnight) return undefined;
  return Object.values(window.midnight).find(
    (w): w is InitialAPI =>
      !!w && typeof w === 'object' && 'apiVersion' in w &&
      semver.satisfies((w as InitialAPI).apiVersion, COMPATIBLE_CONNECTOR_API_VERSION),
  );
};

const connectToWallet = (logger: Logger, networkId: string): Promise<ConnectedAPI> =>
  firstValueFrom(
    fnPipe(
      interval(100),
      map(() => getFirstCompatibleWallet()),
      tap((api) => logger.info(api, 'Checking for Midnight Lace wallet')),
      filter((api): api is InitialAPI => !!api),
      take(1),
      timeout({
        first: 5_000,
        with: () => throwError(() => new Error('Midnight Lace wallet not found. Is the extension installed and enabled?')),
      }),
      concatMap(async (initialAPI) => {
        const connected = await initialAPI.connect(networkId);
        const status = await connected.getConnectionStatus();
        logger.info(status, 'Wallet connected');
        return connected;
      }),
      catchError((err, src) =>
        err ? throwError(() => new Error('Wallet authorization failed: ' + String(err))) : src,
      ),
    ),
  );

const initializeProviders = async (logger: Logger): Promise<LunaUIProviders> => {
  const networkId = (import.meta.env.VITE_NETWORK_ID ?? 'undeployed') as NetworkId;
  const connectedAPI = await connectToWallet(logger, networkId);
  const config = await connectedAPI.getConfiguration();
  const shieldedAddresses = await connectedAPI.getShieldedAddresses();

  const zkConfigPath = window.location.origin;
  const zkConfigProvider = new FetchZkConfigProvider<LunaCircuitKeys>(zkConfigPath, fetch.bind(window));

  return {
    privateStateProvider: inMemoryPrivateStateProvider<string, LunaPrivateState>(),
    zkConfigProvider,
    proofProvider: httpClientProofProvider(config.proverServerUri!, zkConfigProvider),
    publicDataProvider: indexerPublicDataProvider(config.indexerUri, config.indexerWsUri),
    walletProvider: {
      getCoinPublicKey: () => shieldedAddresses.shieldedCoinPublicKey,
      getEncryptionPublicKey: () => shieldedAddresses.shieldedEncryptionPublicKey,
      balanceTx: async (tx: UnboundTransaction) => {
        const { toHex } = await import('@midnight-ntwrk/compact-runtime');
        const serialized = toHex((tx as any).serialize());
        return connectedAPI.balanceUnsealedTransaction(serialized);
      },
    },
    midnightProvider: {
      submitTx: async (tx: unknown) => {
        const { toHex } = await import('@midnight-ntwrk/compact-runtime');
        const hex = toHex((tx as any).serialize());
        await connectedAPI.submitTransaction(hex);
        const ids = (tx as any).identifiers?.() ?? [];
        return ids[0] ?? '';
      },
    },
  };
};

export class BrowserDeployedLunaManager {
  readonly #deploymentsSubject: BehaviorSubject<Array<BehaviorSubject<LunaDeployment>>>;
  #providers: Promise<LunaUIProviders> | undefined;

  constructor(private readonly logger: Logger) {
    this.#deploymentsSubject = new BehaviorSubject<Array<BehaviorSubject<LunaDeployment>>>([]);
    this.deployments$ = this.#deploymentsSubject;
  }

  readonly deployments$: Observable<Array<Observable<LunaDeployment>>>;

  getProviders(): Promise<LunaUIProviders> {
    return (this.#providers ??= initializeProviders(this.logger));
  }

  connect(contractAddress?: ContractAddress): Observable<LunaDeployment> {
    const existing = this.#deploymentsSubject.value.find(
      (d) => d.value.status === 'deployed' && (d.value as DeployedDeployment).contractAddress === contractAddress,
    );
    if (existing) return existing;

    const subject = new BehaviorSubject<LunaDeployment>({ status: 'in-progress' });

    void (async () => {
      try {
        const providers = await this.getProviders();
        subject.next({ status: 'deployed', contractAddress: contractAddress ?? '', providers });
      } catch (error) {
        subject.next({ status: 'failed', error: error instanceof Error ? error : new Error(String(error)) });
      }
    })();

    this.#deploymentsSubject.next([...this.#deploymentsSubject.value, subject]);
    return subject;
  }
}
