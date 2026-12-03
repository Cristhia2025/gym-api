import { NextFunction, Request, Response } from 'express';
import { DomainError } from './DomainError';
import { NotFoundError } from './NotFoundError';
export const asyncRoute = (fn: (req: Request, res: Response) => Promise<void>) => (req: Request, res: Response, next: NextFunction) => { fn(req, res).catch(next); };
export const errorHandler = (err: Error, _req: Request, res: Response, _next: NextFunction) => {
  const status = err instanceof NotFoundError ? 404 : err instanceof DomainError ? 400 : 500;
  res.status(status).json({ error: status === 500 ? 'Error interno del servidor' : err.message });
};
