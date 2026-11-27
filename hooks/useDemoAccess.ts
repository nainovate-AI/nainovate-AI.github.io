'use client';

import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'nainovate:demo-access';
const EXPIRY_DAYS = 30;

/*
 * Review copies only. A preview served from another domain (the trycloudflare
 * link) cannot pass Turnstile, whose site key is bound to nainovate.ai, so the
 * sign-up could never submit there. `NEXT_PUBLIC_DEMO_GATE_OFF=1` at build time
 * opens the demos without the form. The GitHub Pages build never sets it.
 */
const GATE_OFF = process.env.NEXT_PUBLIC_DEMO_GATE_OFF === '1';

export type DemoAccessRecord = {
  granted: boolean;
  email: string;
  firstName: string;
  lastName: string;
  company: string;
  interest: string;
  timestamp: number;
};

function isExpired(record: DemoAccessRecord): boolean {
  const ageMs = Date.now() - record.timestamp;
  return ageMs > EXPIRY_DAYS * 24 * 60 * 60 * 1000;
}

export function useDemoAccess() {
  const [record, setRecord] = useState<DemoAccessRecord | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const load = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as DemoAccessRecord;
          if (parsed.granted && !isExpired(parsed)) {
            setRecord(parsed);
            return;
          }
          localStorage.removeItem(STORAGE_KEY);
        }
        setRecord(null);
      } catch {
        setRecord(null);
      }
    };
    load();
    setReady(true);
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) load();
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const grantAccess = useCallback((data: Omit<DemoAccessRecord, 'granted' | 'timestamp'>) => {
    const next: DemoAccessRecord = {
      ...data,
      granted: true,
      timestamp: Date.now(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setRecord(next);
  }, []);

  const revokeAccess = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setRecord(null);
  }, []);

  return {
    ready,
    hasAccess: GATE_OFF || !!record,
    record,
    grantAccess,
    revokeAccess,
  };
}
