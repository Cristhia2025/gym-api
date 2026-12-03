import { Router } from 'express';
import { asyncRoute } from '../../../../shared/http';
import { GymClassService } from '../../application/GymClassService';

export const gymClassRouter = (service: GymClassService) => {
  const router = Router();

  router.get('/', asyncRoute(async (_req, res) => {
    res.json(await service.list());
  }));
  router.post('/', asyncRoute(async (req, res) => {
    res.status(201).json(await service.create(req.body));
  }));

  return router;
};
