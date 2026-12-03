import { NewTrainer, Trainer } from '../domain/Trainer';

export interface TrainerRepository {
  list(): Promise<Trainer[]>;
  get(id: number): Promise<Trainer | undefined>;
  create(data: NewTrainer): Promise<Trainer>;
}
