import { Router } from 'express';
import { DomainError } from '../../../../shared/DomainError';
import { asyncRoute } from '../../../../shared/http';
import { TrainerService } from '../../application/TrainerService';

const parseId = (raw: string | string[]) => {
  if (Array.isArray(raw)) throw new DomainError('Identificador inválido');
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) throw new DomainError('Identificador inválido');
  return id;
};

export const trainerRouter = (service: TrainerService) => {
  const router = Router();

  router.get('/', asyncRoute(async (_req, res) => {
    res.json(await service.list());
  }));
  router.get('/:id', asyncRoute(async (req, res) => {
    res.json(await service.get(parseId(req.params.id)));
  }));
  router.post('/', asyncRoute(async (req, res) => {
    res.status(201).json(await service.create(req.body));
  }));

  return router;
};
