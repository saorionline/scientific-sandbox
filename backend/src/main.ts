// ============================================================
// STAGE 2: NestJS Entry Point
// Bootstraps the app, enables CORS so the React frontend
// on port 5173 can communicate with this API on port 3001.
// ValidationPipe enforces our shared DTO types automatically.
// ============================================================

import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Allow the React dev server to call this API
  app.enableCors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' });

  // Automatically validate incoming request bodies against our DTOs
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }));

  const port = process.env.PORT || 3001;
  await app.listen(port);
  console.log(`🚀 NestJS API running at http://localhost:${port}`);
}

bootstrap();
