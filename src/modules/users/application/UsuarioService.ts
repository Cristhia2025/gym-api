import { NotFoundError } from '../../../shared/NotFoundError';
import { parseUsuario } from '../domain/Usuario';
import { UsuarioRepository } from '../ports/UsuarioRepository';
export class UsuarioService {
  constructor(private readonly repo: UsuarioRepository) {}
  list = () => this.repo.list();
  async get(id: number) { const item = await this.repo.get(id); if (!item) throw new NotFoundError('Usuario no encontrado'); return item; }
  create = (input: unknown) => this.repo.create(parseUsuario(input));
  async update(id: number, input: unknown) { const item = await this.repo.update(id, parseUsuario(input)); if (!item) throw new NotFoundError('Usuario no encontrado'); return item; }
  async delete(id: number) { if (!(await this.repo.delete(id))) throw new NotFoundError('Usuario no encontrado'); }
}
