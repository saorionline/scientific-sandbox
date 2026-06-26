// ============================================================
// Educational Component: shows the data flow pipeline
// Highlights which stage is currently "active" so users can
// watch the data move through the stack in real time.
// ============================================================

import React from 'react';

interface Props {
  activeStage: 0 | 1 | 2 | 3 | null; // null = idle
}

const stages = [
  { label: 'React UI', sublabel: 'HTTP POST', icon: '⚛️' },
  { label: 'NestJS', sublabel: 'Validation + Service', icon: '🏗️' },
  { label: 'Supabase', sublabel: 'PostgreSQL Insert', icon: '🗄️' },
  { label: 'Realtime', sublabel: 'WebSocket Broadcast', icon: '⚡' },
];

export function DataFlowVisualizer({ activeStage }: Props) {
  return (
    <div style={styles.wrapper}>
      <p style={styles.label}>Data Flow Pipeline</p>
      <div style={styles.row}>
        {stages.map((stage, i) => {
          const isActive = activeStage === i;
          const isDone = activeStage !== null && i < activeStage;
          return (
            <React.Fragment key={i}>
              <div style={{
                ...styles.node,
                borderColor: isActive ? '#3b82f6' : isDone ? '#22c55e' : '#2d3147',
                background: isActive ? '#1e3a5f' : isDone ? '#14532d' : '#1e2130',
                transform: isActive ? 'scale(1.05)' : 'scale(1)',
                transition: 'all 0.3s ease',
              }}>
                <span style={{ fontSize: '1.5rem' }}>{stage.icon}</span>
                <strong style={{ fontSize: '0.8rem' }}>{stage.label}</strong>
                <span style={{ fontSize: '0.7rem', color: '#94a3b8' }}>{stage.sublabel}</span>
              </div>
              {i < stages.length - 1 && (
                <div style={{
                  ...styles.arrow,
                  color: isDone ? '#22c55e' : '#2d3147',
                  transition: 'color 0.3s ease',
                }}>→</div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    background: '#1e2130',
    border: '1px solid #2d3147',
    borderRadius: '12px',
    padding: '20px',
    marginBottom: '24px',
  },
  label: {
    fontSize: '0.75rem',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    color: '#64748b',
    marginBottom: '16px',
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap',
  },
  node: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
    padding: '12px 16px',
    borderRadius: '8px',
    border: '2px solid',
    minWidth: '110px',
    textAlign: 'center',
  },
  arrow: {
    fontSize: '1.4rem',
    fontWeight: 'bold',
    userSelect: 'none',
  },
};
