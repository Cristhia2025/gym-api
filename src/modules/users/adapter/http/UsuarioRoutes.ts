import { Router } from 'express';
import { DomainError } from '../../../../shared/DomainError';
import { asyncRoute } from '../../../../shared/http';
import { UsuarioService } from '../../application/UsuarioService';
const parseId = (raw: string) => { const id = Number(raw); if (!Number.isInteger(id) || id <= 0) throw new DomainError('Identificador inválido'); return id; };
export const usuarioRouter = (service: UsuarioService) => { const r = Router();
  r.get('/', asyncRoute(async (_q, s) => { s.json(await service.list()); })); r.get('/:id', asyncRoute(async (q, s) => { s.json(await service.get(parseId(q.params.id))); }));
  r.post('/', asyncRoute(async (q, s) => { s.status(201).json(await service.create(q.body)); })); r.put('/:id', asyncRoute(async (q, s) => { s.json(await service.update(parseId(q.params.id), q.body)); }));
  r.delete('/:id', asyncRoute(async (q, s) => { await service.delete(parseId(q.params.id)); s.status(204).send(); })); return r; };
