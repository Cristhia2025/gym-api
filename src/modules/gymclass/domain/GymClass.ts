import { DomainError } from '../../../shared/DomainError';

export interface GymClass {
  idGymClass: number;
  name: string;
  capacity: number;
  trainerId: number;
  trainerName: string;
}

export type NewGymClass = Omit<GymClass, 'idGymClass' | 'trainerName'>;

export const parseGymClass = (input: unknown): NewGymClass => {
  const value = (input ?? {}) as Record<string, unknown>;

  if (typeof value.name !== 'string' || !value.name.trim()) {
    throw new DomainError('El nombre de la clase es obligatorio');
  }
  if (typeof value.capacity !== 'number' || !Number.isInteger(value.capacity) || value.capacity < 1 || value.capacity > 30) {
    throw new DomainError('El cupo debe ser un entero entre 1 y 30');
  }
  if (typeof value.trainerId !== 'number' || !Number.isInteger(value.trainerId) || value.trainerId <= 0) {
    throw new DomainError('El entrenador indicado no existe');
  }

  return {
    name: value.name.trim(),
    capacity: value.capacity,
    trainerId: value.trainerId,
  };
};
