import { PrismaClient } from '../../../../generated/prisma/client';
import { NuevoRol, Rol } from '../../domain/Rol';
import { RolRepository } from '../../ports/RolRepository';
export class PrismaRolRepository implements RolRepository {
  constructor(private readonly db: PrismaClient) {}
  async list(): Promise<Rol[]> { return this.db.rol.findMany({ orderBy: { idRol: 'asc' } }); }
  async get(id: number): Promise<Rol | undefined> { return (await this.db.rol.findUnique({ where: { idRol: id } })) ?? undefined; }
  create(data: NuevoRol): Promise<Rol> { return this.db.rol.create({ data }); }
  async update(id: number, data: NuevoRol): Promise<Rol | undefined> { try { return await this.db.rol.update({ where: { idRol: id }, data }); } catch (e) { if ((e as { code?: string }).code === 'P2025') return undefined; throw e; } }
  async delete(id: number): Promise<boolean> { try { await this.db.rol.delete({ where: { idRol: id } }); return true; } catch (e) { if ((e as { code?: string }).code === 'P2025') return false; throw e; } }
}
