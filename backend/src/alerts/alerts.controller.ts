// ============================================================
// STAGE 1 → 2: HTTP Layer
// The controller is the entry point for HTTP requests from
// the React frontend. It delegates to the service and never
// contains business logic — only routing + validation.
// ============================================================

import { Controller, Post, Get, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AlertsService } from './alerts.service';
import { CreateAlertDto } from './create-alert.dto';
import { SystemAlert } from '../../../shared/interfaces';

@Controller('api/alerts')
export class AlertsController {
  constructor(private readonly alertsService: AlertsService) {}

  // POST /api/alerts — triggered by the React form submit
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async triggerAlert(@Body() body: CreateAlertDto): Promise<SystemAlert> {
    return this.alertsService.createAndBroadcast(body);
  }

  // GET /api/alerts — initial page load fetch (before Realtime kicks in)
  @Get()
  async getAlerts(): Promise<SystemAlert[]> {
    return this.alertsService.findAll();
  }
}
