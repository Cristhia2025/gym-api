import { PrismaClient } from '../../../../generated/prisma/client';
import { NewTrainer, Trainer } from '../../domain/Trainer';
import { TrainerRepository } from '../../ports/TrainerRepository';

export class PrismaTrainerRepository implements TrainerRepository {
  constructor(private readonly db: PrismaClient) {}

  list(): Promise<Trainer[]> {
    return this.db.$queryRaw<Trainer[]>`
      SELECT "trainerId", name, email, specialty
      FROM trainer
      ORDER BY "trainerId" ASC
    `;
  }

  async get(id: number): Promise<Trainer | undefined> {
    const trainers = await this.db.$queryRaw<Trainer[]>`
      SELECT "trainerId", name, email, specialty
      FROM trainer
      WHERE "trainerId" = ${id}
    `;
    return trainers[0];
  }

  async create(data: NewTrainer): Promise<Trainer> {
    const trainers = await this.db.$queryRaw<Trainer[]>`
      INSERT INTO trainer (name, email, specialty)
      VALUES (${data.name}, ${data.email}, ${data.specialty})
      RETURNING "trainerId", name, email, specialty
    `;
    return trainers[0];
  }
}
