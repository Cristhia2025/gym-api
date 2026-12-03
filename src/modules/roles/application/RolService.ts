import { NotFoundError } from '../../../shared/NotFoundError';
import { NuevoRol, parseRol } from '../domain/Rol';
import { RolRepository } from '../ports/RolRepository';
export class RolService {
  constructor(private readonly repo: RolRepository) {}
  list = () => this.repo.list();
  async get(id: number) { const item = await this.repo.get(id); if (!item) throw new NotFoundError('Rol no encontrado'); return item; }
  create = (input: unknown) => this.repo.create(parseRol(input));
  async update(id: number, input: unknown) { const item = await this.repo.update(id, parseRol(input)); if (!item) throw new NotFoundError('Rol no encontrado'); return item; }
  async delete(id: number) { if (!(await this.repo.delete(id))) throw new NotFoundError('Rol no encontrado'); }
}
