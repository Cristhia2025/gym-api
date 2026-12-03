import { DomainError } from '../../../shared/DomainError';
export interface Usuario { idusuario: number; Nombre: string; Apellido: string; idRol: number; rolDescripcion?: string }
export type NuevoUsuario = Omit<Usuario, 'idusuario' | 'rolDescripcion'>;
export const parseUsuario = (input: unknown): NuevoUsuario => {
  const value = (input ?? {}) as Record<string, unknown>;
  if (typeof value.Nombre !== 'string' || !value.Nombre.trim() || value.Nombre.trim().length > 100) throw new DomainError('Nombre es obligatorio y admite hasta 100 caracteres');
  if (typeof value.Apellido !== 'string' || !value.Apellido.trim() || value.Apellido.trim().length > 100) throw new DomainError('Apellido es obligatorio y admite hasta 100 caracteres');
  if (typeof value.idRol !== 'number' || !Number.isInteger(value.idRol) || value.idRol <= 0) throw new DomainError('Debe seleccionar un rol válido');
  return { Nombre: value.Nombre.trim(), Apellido: value.Apellido.trim(), idRol: value.idRol };
};
