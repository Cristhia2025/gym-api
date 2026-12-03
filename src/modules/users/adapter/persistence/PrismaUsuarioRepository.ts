import { PrismaClient } from '../../../../generated/prisma/client';
import { NuevoUsuario, Usuario } from '../../domain/Usuario';
import { UsuarioRepository } from '../../ports/UsuarioRepository';
const include = { rol: { select: { Descripcion: true } } };
type RecordWithRol = { idusuario: number; Nombre: string; Apellido: string; idRol: number; rol: { Descripcion: string } };
const map = (v: RecordWithRol): Usuario => ({ idusuario: v.idusuario, Nombre: v.Nombre, Apellido: v.Apellido, idRol: v.idRol, rolDescripcion: v.rol.Descripcion });
export class PrismaUsuarioRepository implements UsuarioRepository {
  constructor(private readonly db: PrismaClient) {}
  async list(): Promise<Usuario[]> { return (await this.db.usuario.findMany({ include, orderBy: { idusuario: 'asc' } })).map(map); }
  async get(id: number): Promise<Usuario | undefined> { const v = await this.db.usuario.findUnique({ where: { idusuario: id }, include }); return v ? map(v) : undefined; }
  async create(data: NuevoUsuario): Promise<Usuario> { return map(await this.db.usuario.create({ data, include })); }
  async update(id: number, data: NuevoUsuario): Promise<Usuario | undefined> { try { return map(await this.db.usuario.update({ where: { idusuario: id }, data, include })); } catch (e) { if ((e as { code?: string }).code === 'P2025') return undefined; throw e; } }
  async delete(id: number): Promise<boolean> { try { await this.db.usuario.delete({ where: { idusuario: id } }); return true; } catch (e) { if ((e as { code?: string }).code === 'P2025') return false; throw e; } }
}
