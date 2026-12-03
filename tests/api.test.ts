import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { GymClassService } from '../src/modules/gymclass/application/GymClassService'
import type { GymClassRepository } from '../src/modules/gymclass/ports/GymClassRepository'
import type { GymClass, NewGymClass } from '../src/modules/gymclass/domain/GymClass'
import { TrainerService } from '../src/modules/trainers/application/TrainerService'
import type { Trainer, NewTrainer } from '../src/modules/trainers/domain/Trainer'
import type { TrainerRepository } from '../src/modules/trainers/ports/TrainerRepository'

class MemoryTrainerRepository implements TrainerRepository {
  private trainers: Trainer[] = []

  async list() {
    return this.trainers
  }

  async get(id: number) {
    return this.trainers.find((trainer) => trainer.trainerId === id)
  }

  async create(data: NewTrainer) {
    const trainer = { ...data, trainerId: this.trainers.length + 1 }
    this.trainers.push(trainer)
    return trainer
  }
}

class MemoryGymClassRepository implements GymClassRepository {
  private classes: GymClass[] = []

  constructor(private readonly trainers: TrainerRepository) {}

  async list() {
    return this.classes
  }

  async create(data: NewGymClass) {
    const trainer = await this.trainers.get(data.trainerId)
    assert.ok(trainer)
    const gymClass = { ...data, idGymClass: this.classes.length + 1, trainerName: trainer.name }
    this.classes.push(gymClass)
    return gymClass
  }
}

describe('trainer and class services', () => {
  it('creates and lists trainers with normalized input', async () => {
    const service = new TrainerService(new MemoryTrainerRepository())

    await service.create({ name: '  Ana Ruiz ', email: ' ana@example.com ', specialty: ' yoga ' })

    assert.deepEqual(await service.list(), [{
      trainerId: 1,
      name: 'Ana Ruiz',
      email: 'ana@example.com',
      specialty: 'yoga',
    }])
  })

  it('rejects invalid trainer data', () => {
    const service = new TrainerService(new MemoryTrainerRepository())

    assert.throws(
      () => service.create({ name: 'Al', email: 'not-an-email', specialty: 'yoga' }),
      /al menos 3 caracteres/,
    )
  })

  it('creates classes only for existing trainers', async () => {
    const trainerRepository = new MemoryTrainerRepository()
    const trainerService = new TrainerService(trainerRepository)
    const gymClassService = new GymClassService(
      new MemoryGymClassRepository(trainerRepository),
      trainerRepository,
    )
    await trainerService.create({ name: 'Ana Ruiz', email: 'ana@example.com', specialty: 'yoga' })

    const created = await gymClassService.create({ name: 'Yoga', capacity: 12, trainerId: 1 })

    assert.equal(created.trainerName, 'Ana Ruiz')
    assert.deepEqual(await gymClassService.list(), [created])
    await assert.rejects(
      gymClassService.create({ name: 'Spinning', capacity: 10, trainerId: 99 }),
      /entrenador indicado no existe/,
    )
  })
})
