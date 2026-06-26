// ============================================================
// STAGE 2 → 3: Business Logic & Database Bridge
// The service is the only layer that knows about Supabase.
// It receives a validated DTO, inserts it into PostgreSQL,
// and returns the persisted record (with id + created_at).
// Supabase's Realtime engine then broadcasts the INSERT to
// all subscribed frontend clients automatically.
// ============================================================

import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { SystemAlert } from '../../../shared/interfaces';
import { CreateAlertDto } from './create-alert.dto';

@Injectable()
export class AlertsService {
  private supabase: SupabaseClient;

  constructor() {
    // Use the service-role key on the backend (never expose this to the frontend)
    this.supabase = createClient(
      process.env.SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_KEY!,
    );
  }

  async createAndBroadcast(dto: CreateAlertDto): Promise<SystemAlert> {
    const { data, error } = await this.supabase
      .from('alerts')
      .insert([{ ...dto, created_at: new Date().toISOString() }])
      .select()
      .single();

    if (error) {
      throw new InternalServerErrorException(`Database error: ${error.message}`);
    }

    // The INSERT automatically triggers Supabase Realtime → frontend hook
    return data as SystemAlert;
  }

  async findAll(): Promise<SystemAlert[]> {
    const { data, error } = await this.supabase
      .from('alerts')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) throw new InternalServerErrorException(error.message);
    return (data ?? []) as SystemAlert[];
  }
}
