// ============================================================
// STAGE 2: NestJS Validation DTO
// class-validator decorators enforce the same shape as our
// shared interface — NestJS rejects malformed requests before
// they ever reach the service layer or the database.
// ============================================================

import { IsString, IsIn, IsNotEmpty, MaxLength } from 'class-validator';
import { CreateAlertDto as ICreateAlertDto, AlertSeverity } from '../../../shared/interfaces';

export class CreateAlertDto implements ICreateAlertDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  title: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  description: string;

  @IsIn(['critical', 'warning', 'info'])
  severity: AlertSeverity;
}
