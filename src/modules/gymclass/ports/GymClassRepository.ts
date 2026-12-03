import { GymClass, NewGymClass } from '../domain/GymClass';

export interface GymClassRepository {
  list(): Promise<GymClass[]>;
  create(data: NewGymClass): Promise<GymClass>;
}
