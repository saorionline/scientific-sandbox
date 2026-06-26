// ============================================================
// STAGE 1: Shared TypeScript Contract
// This single source of truth prevents type mismatches between
// the frontend (React) and the backend (NestJS).
// Both sides import from here — no duplicated definitions.
// ============================================================

export type AlertSeverity = 'critical' | 'warning' | 'info';

// What the React UI sends → NestJS Controller (HTTP POST body)
export interface CreateAlertDto {
  title: string;
  description: string;
  severity: AlertSeverity;
}

// What Supabase returns → React UI (after DB insert)
export interface SystemAlert extends CreateAlertDto {
  id: string;
  created_at: Date;
}

// Real-time Supabase payload shape for postgres_changes events
export interface RealtimeAlertPayload {
  new: SystemAlert;
  old: Partial<SystemAlert>;
  eventType: 'INSERT' | 'UPDATE' | 'DELETE';
}
