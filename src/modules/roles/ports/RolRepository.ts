import { NuevoRol, Rol } from '../domain/Rol';
export interface RolRepository { list(): Promise<Rol[]>; get(id: number): Promise<Rol | undefined>; create(data: NuevoRol): Promise<Rol>; update(id: number, data: NuevoRol): Promise<Rol | undefined>; delete(id: number): Promise<boolean> }
