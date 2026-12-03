import { DomainError } from '../../../shared/DomainError';

export interface Trainer {
  trainerId: number;
  name: string;
  email: string;
  specialty: string;
}

export type NewTrainer = Omit<Trainer, 'trainerId'>;

const specialties: ReadonlySet<string> = new Set(['yoga', 'spinning', 'funcional']);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const parseTrainer = (input: unknown): NewTrainer => {
  const value = (input ?? {}) as Record<string, unknown>;

  if (typeof value.name !== 'string' || value.name.trim().length < 3) {
    throw new DomainError('El nombre debe tener al menos 3 caracteres');
  }
  if (typeof value.email !== 'string' || !emailPattern.test(value.email.trim())) {
    throw new DomainError('El correo no tiene un formato válido');
  }
  if (typeof value.specialty !== 'string' || !specialties.has(value.specialty.trim())) {
    throw new DomainError('La especialidad no es válida');
  }

  return {
    name: value.name.trim(),
    email: value.email.trim(),
    specialty: value.specialty.trim(),
  };
};
