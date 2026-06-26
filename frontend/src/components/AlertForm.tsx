// ============================================================
// STAGE 1: The React UI trigger
// Sends a strictly-typed HTTP POST to NestJS.
// Reports back which stage the data is currently in so the
// DataFlowVisualizer can animate accordingly.
// ============================================================

import { useState } from 'react';
import { AlertSeverity, CreateAlertDto } from 'shared/interfaces';

interface Props {
  onStageChange: (stage: 0 | 1 | 2 | 3 | null) => void;
}

const severityColors: Record<AlertSeverity, string> = {
  critical: '#ef4444',
  warning: '#f59e0b',
  info: '#3b82f6',
};

export function AlertForm({ onStageChange }: Props) {
  const [form, setForm] = useState<CreateAlertDto>({
    title: '',
    description: '',
    severity: 'info',
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      // Stage 0: UI is sending
      onStageChange(0);
      await sleep(400);

      // Stage 1: NestJS receiving & validating
      onStageChange(1);
      const res = await fetch('/api/alerts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message ?? 'Request failed');
      }

      // Stage 2: Supabase inserting
      onStageChange(2);
      await sleep(500);

      // Stage 3: Realtime broadcasting (hook will fire shortly)
      onStageChange(3);
      await sleep(600);

      setFeedback('Alert created! Watch it appear below in real time.');
      setForm({ title: '', description: '', severity: 'info' });
    } catch (err) {
      setFeedback(`Error: ${(err as Error).message}`);
    } finally {
      setSubmitting(false);
      setTimeout(() => onStageChange(null), 800);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2 style={styles.heading}>Trigger a System Alert</h2>

      <label style={styles.label}>Title</label>
      <input
        style={styles.input}
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        placeholder="e.g. CPU spike detected"
        required
        maxLength={100}
      />

      <label style={styles.label}>Description</label>
      <textarea
        style={{ ...styles.input, resize: 'vertical', minHeight: '80px' }}
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        placeholder="Describe what happened..."
        required
        maxLength={500}
      />

      <label style={styles.label}>Severity</label>
      <div style={styles.severityRow}>
        {(['info', 'warning', 'critical'] as AlertSeverity[]).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setForm({ ...form, severity: s })}
            style={{
              ...styles.severityBtn,
              borderColor: severityColors[s],
              background: form.severity === s ? severityColors[s] + '33' : 'transparent',
              color: form.severity === s ? severityColors[s] : '#94a3b8',
            }}
          >
            {s.toUpperCase()}
          </button>
        ))}
      </div>

      <button type="submit" disabled={submitting} style={styles.submit}>
        {submitting ? 'Sending through the stack...' : 'Send Alert →'}
      </button>

      {feedback && (
        <p style={{ marginTop: '12px', color: feedback.startsWith('Error') ? '#ef4444' : '#22c55e', fontSize: '0.875rem' }}>
          {feedback}
        </p>
      )}
    </form>
  );
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const styles: Record<string, React.CSSProperties> = {
  form: {
    background: '#1e2130',
    border: '1px solid #2d3147',
    borderRadius: '12px',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  heading: { fontSize: '1.1rem', fontWeight: 600, marginBottom: '8px' },
  label: { fontSize: '0.8rem', color: '#94a3b8', marginTop: '4px' },
  input: {
    background: '#0f1117',
    border: '1px solid #2d3147',
    borderRadius: '6px',
    color: '#e2e8f0',
    padding: '10px 12px',
    fontSize: '0.9rem',
    outline: 'none',
    width: '100%',
  },
  severityRow: { display: 'flex', gap: '8px', marginTop: '4px' },
  severityBtn: {
    flex: 1,
    padding: '8px',
    borderRadius: '6px',
    border: '1px solid',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '0.75rem',
    transition: 'all 0.2s',
  },
  submit: {
    marginTop: '12px',
    padding: '12px',
    background: '#3b82f6',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '0.95rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
};
