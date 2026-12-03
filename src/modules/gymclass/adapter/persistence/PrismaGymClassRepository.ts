import { PrismaClient } from '../../../../generated/prisma/client';
import { GymClass, NewGymClass } from '../../domain/GymClass';
import { GymClassRepository } from '../../ports/GymClassRepository';

export class PrismaGymClassRepository implements GymClassRepository {
  constructor(private readonly db: PrismaClient) {}

  list(): Promise<GymClass[]> {
    return this.db.$queryRaw<GymClass[]>`
      SELECT gym_class."idGymClass", gym_class.name, gym_class.capacity,
             gym_class."trainerId", trainer.name AS "trainerName"
      FROM "GymClass" AS gym_class
      INNER JOIN trainer ON trainer."trainerId" = gym_class."trainerId"
      ORDER BY gym_class."idGymClass" ASC
    `;
  }

  async create(data: NewGymClass): Promise<GymClass> {
    const classes = await this.db.$queryRaw<GymClass[]>`
      WITH created AS (
        INSERT INTO "GymClass" (name, capacity, "trainerId")
        VALUES (${data.name}, ${data.capacity}, ${data.trainerId})
        RETURNING "idGymClass", name, capacity, "trainerId"
      )
      SELECT created."idGymClass", created.name, created.capacity,
             created."trainerId", trainer.name AS "trainerName"
      FROM created
      INNER JOIN trainer ON trainer."trainerId" = created."trainerId"
    `;
    return classes[0];
  }
}
