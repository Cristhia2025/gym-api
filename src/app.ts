import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createPrismaClient } from './shared/database/prismaClient';
import { errorHandler } from './shared/http';

export const createApp = (dbUrl = process.env.DATABASE_URL) => {
  if (!dbUrl) throw new Error('DATABASE_URL es obligatoria');
  const db = createPrismaClient(dbUrl); const app = express();
  app.use(cors({ origin: process.env.CORS_ORIGIN ?? 'http://localhost:5173' })); app.use(express.json());
  app.get('/health', (_q, s) => { s.json({ status: 'ok' }); });
  
  app.use((_q, s) => { s.status(404).json({ error: 'Ruta no encontrada' }); }); app.use(errorHandler); return app;
};
