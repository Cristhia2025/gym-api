import { DomainError } from '../../../shared/DomainError';
export interface Rol { idRol: number; Descripcion: string }
export type NuevoRol = Omit<Rol, 'idRol'>;
export const parseRol = (input: unknown): NuevoRol => {
  const descripcion = (input as Record<string, unknown> | null)?.Descripcion;
  if (typeof descripcion !== 'string' || !descripcion.trim()) throw new DomainError('La descripción del rol es obligatoria');
  return { Descripcion: descripcion.trim() };
};
