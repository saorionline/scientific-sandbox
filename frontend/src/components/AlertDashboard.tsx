// ============================================================
// STAGE 3: Live Alert Feed
// Renders alerts received via useRealTimeAlerts hook.
// New alerts appear at the top instantly — no page refresh,
// no polling — because the hook uses Supabase Realtime.
// ============================================================

import { SystemAlert } from 'shared/interfaces';

interface Props {
  alerts: SystemAlert[];
  loading: boolean;
  error: string | null;
}

const severityConfig = {
  critical: { color: '#ef4444', bg: '#450a0a', label: 'CRITICAL' },
  warning:  { color: '#f59e0b', bg: '#451a03', label: 'WARNING'  },
  info:     { color: '#3b82f6', bg: '#0c1a3a', label: 'INFO'     },
};

export function AlertDashboard({ alerts, loading, error }: Props) {
  if (loading) return <p style={{ color: '#64748b', textAlign: 'center', padding: '32px' }}>Loading alerts...</p>;
  if (error)   return <p style={{ color: '#ef4444', textAlign: 'center', padding: '32px' }}>{error}</p>;

  return (
    <div style={styles.wrapper}>
      <div style={styles.header}>
        <h2 style={styles.title}>Live Alert Feed</h2>
        <span style={styles.badge}>{alerts.length} alerts</span>
        <span style={styles.live}>● LIVE</span>
      </div>

      {alerts.length === 0 ? (
        <p style={{ color: '#64748b', padding: '24px', textAlign: 'center' }}>
          No alerts yet. Submit the form above to watch the data flow.
        </p>
      ) : (
        <div style={styles.list}>
          {alerts.map((alert) => {
            const cfg = severityConfig[alert.severity];
            return (
              <div key={alert.id} style={{ ...styles.card, borderLeftColor: cfg.color, background: cfg.bg }}>
                <div style={styles.cardHeader}>
                  <strong style={{ color: cfg.color, fontSize: '0.7rem' }}>{cfg.label}</strong>
                  <span style={styles.time}>
                    {new Date(alert.created_at).toLocaleTimeString()}
                  </span>
                </div>
                <p style={styles.cardTitle}>{alert.title}</p>
                <p style={styles.cardDesc}>{alert.description}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    background: '#1e2130',
    border: '1px solid #2d3147',
    borderRadius: '12px',
    padding: '24px',
  },
  header: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' },
  title: { fontSize: '1.1rem', fontWeight: 600, flex: 1 },
  badge: {
    background: '#2d3147', borderRadius: '9999px',
    padding: '2px 10px', fontSize: '0.75rem', color: '#94a3b8',
  },
  live: { color: '#22c55e', fontSize: '0.75rem', fontWeight: 700, animation: 'pulse 2s infinite' },
  list: { display: 'flex', flexDirection: 'column', gap: '10px' },
  card: {
    borderLeft: '3px solid',
    borderRadius: '8px',
    padding: '14px 16px',
  },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' },
  time: { color: '#475569', fontSize: '0.7rem' },
  cardTitle: { fontWeight: 600, fontSize: '0.95rem', marginBottom: '4px' },
  cardDesc: { color: '#94a3b8', fontSize: '0.85rem' },
};
