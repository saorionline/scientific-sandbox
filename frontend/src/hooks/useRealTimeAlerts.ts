// ============================================================
// STAGE 3: Realtime Subscription Hook
// Instead of polling GET /api/alerts every N seconds, this hook
// opens a persistent WebSocket to Supabase's Realtime engine.
// When NestJS inserts a row, Supabase broadcasts it here
// instantly — zero unnecessary re-fetches, zero polling lag.
// ============================================================

import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { SystemAlert } from 'shared/interfaces';

export function useRealTimeAlerts() {
  const [alerts, setAlerts] = useState<SystemAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // 1. Fetch existing alerts on mount (initial state)
    const fetchInitial = async () => {
      const res = await fetch('/api/alerts');
      if (!res.ok) { setError('Failed to load alerts'); return; }
      const data: SystemAlert[] = await res.json();
      setAlerts(data);
      setLoading(false);
    };

    fetchInitial();

    // 2. Subscribe to future INSERTs via Supabase Realtime
    //    This replaces any polling mechanism entirely.
    const channel = supabase
      .channel('public:alerts')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'alerts' },
        (payload) => {
          // Prepend the new alert — newest first
          setAlerts((prev) => [payload.new as SystemAlert, ...prev]);
        },
      )
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          console.log('[Realtime] Listening for new alerts...');
        }
      });

    // 3. Cleanup: unsubscribe when the component unmounts
    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return { alerts, loading, error };
}
