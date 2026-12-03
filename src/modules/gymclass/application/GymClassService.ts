import { DomainError } from '../../../shared/DomainError';
import { parseGymClass } from '../domain/GymClass';
import { GymClassRepository } from '../ports/GymClassRepository';
import { TrainerRepository } from '../../trainers/ports/TrainerRepository';

export class GymClassService {
  constructor(
    private readonly repo: GymClassRepository,
    private readonly trainers: TrainerRepository,
  ) {}

  list = () => this.repo.list();

  async create(input: unknown) {
    const data = parseGymClass(input);
    if (!(await this.trainers.get(data.trainerId))) {
      throw new DomainError('El entrenador indicado no existe');
    }
    return this.repo.create(data);
  }
}
