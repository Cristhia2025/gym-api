import { NotFoundError } from '../../../shared/NotFoundError';
import { parseTrainer } from '../domain/Trainer';
import { TrainerRepository } from '../ports/TrainerRepository';

export class TrainerService {
  constructor(private readonly repo: TrainerRepository) {}

  list = () => this.repo.list();

  async get(id: number) {
    const trainer = await this.repo.get(id);
    if (!trainer) throw new NotFoundError('Entrenador no encontrado');
    return trainer;
  }

  create = (input: unknown) => this.repo.create(parseTrainer(input));
}
