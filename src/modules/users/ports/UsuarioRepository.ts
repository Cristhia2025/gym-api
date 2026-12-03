import { NuevoUsuario, Usuario } from '../domain/Usuario';
export interface UsuarioRepository { list(): Promise<Usuario[]>; get(id: number): Promise<Usuario | undefined>; create(data: NuevoUsuario): Promise<Usuario>; update(id: number, data: NuevoUsuario): Promise<Usuario | undefined>; delete(id: number): Promise<boolean> }
