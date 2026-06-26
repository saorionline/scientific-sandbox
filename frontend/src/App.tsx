import { useState } from 'react';
import { DataFlowVisualizer } from './components/DataFlowVisualizer';
import { AlertForm } from './components/AlertForm';
import { AlertDashboard } from './components/AlertDashboard';
import { useRealTimeAlerts } from './hooks/useRealTimeAlerts';

export default function App() {
  const [activeStage, setActiveStage] = useState<0 | 1 | 2 | 3 | null>(null);
  const { alerts, loading, error } = useRealTimeAlerts();

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h1 style={styles.title}>⚗️ Scientific Sandbox</h1>
        <p style={styles.subtitle}>
          Watch data flow end-to-end through React → NestJS → Supabase → Realtime
        </p>
      </header>

      <main style={styles.main}>
        {/* Animated pipeline diagram */}
        <DataFlowVisualizer activeStage={activeStage} />

        <div style={styles.grid}>
          {/* Stage 1: Input form */}
          <AlertForm onStageChange={setActiveStage} />

          {/* Stage 3: Live feed */}
          <AlertDashboard alerts={alerts} loading={loading} error={error} />
        </div>
      </main>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: { maxWidth: '1100px', margin: '0 auto', padding: '32px 16px' },
  header: { textAlign: 'center', marginBottom: '32px' },
  title: { fontSize: '1.8rem', fontWeight: 700, marginBottom: '8px' },
  subtitle: { color: '#64748b', fontSize: '0.95rem' },
  main: {},
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '24px',
    marginTop: '0',
  },
};
