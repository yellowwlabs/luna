import React, { createContext, useContext, useMemo } from 'react';
import { pino } from 'pino';
import { BrowserDeployedLunaManager } from './BrowserDeployedLunaManager.js';

const logger = pino({ browser: { asObject: true }, level: 'info' });

const LunaManagerContext = createContext<BrowserDeployedLunaManager | null>(null);

export const LunaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const manager = useMemo(() => new BrowserDeployedLunaManager(logger), []);
  return <LunaManagerContext.Provider value={manager}>{children}</LunaManagerContext.Provider>;
};

export const useLunaManager = (): BrowserDeployedLunaManager => {
  const ctx = useContext(LunaManagerContext);
  if (!ctx) throw new Error('useLunaManager must be used inside <LunaProvider>');
  return ctx;
};
