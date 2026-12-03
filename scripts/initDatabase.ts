import 'dotenv/config'
import { Client } from 'pg'

const connectionString = process.env.DATABASE_URL
if (!connectionString) throw new Error('DATABASE_URL es obligatoria')

const databaseUrl = new URL(connectionString)
const databaseName = decodeURIComponent(databaseUrl.pathname.slice(1))
if (!databaseName || databaseName.includes('\0')) {
  throw new Error('DATABASE_URL debe incluir un nombre de base de datos válido')
}

const quoteIdentifier = (identifier: string) => `"${identifier.replace(/"/g, '""')}"`
const maintenanceUrl = new URL(databaseUrl)
maintenanceUrl.pathname = '/postgres'

const initializeDatabase = async () => {
  const maintenanceClient = new Client({ connectionString: maintenanceUrl.toString() })
  await maintenanceClient.connect()
  try {
    const existingDatabase = await maintenanceClient.query(
      'SELECT 1 FROM pg_database WHERE datname = $1',
      [databaseName],
    )
    if (existingDatabase.rowCount === 0) {
      await maintenanceClient.query(`CREATE DATABASE ${quoteIdentifier(databaseName)}`)
      console.log('Base de datos creada.')
    }
  } finally {
    await maintenanceClient.end()
  }

  const databaseClient = new Client({ connectionString: databaseUrl.toString() })
  await databaseClient.connect()
  try {
    await databaseClient.query(`
      CREATE TABLE IF NOT EXISTS trainer (
        "trainerId" SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        specialty VARCHAR(255) NOT NULL
      )
    `)
    await databaseClient.query(`
      CREATE TABLE IF NOT EXISTS "GymClass" (
        "idGymClass" SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        capacity INTEGER NOT NULL,
        "trainerId" INTEGER NOT NULL REFERENCES trainer("trainerId")
      )
    `)
    console.log('Tablas de entrenadores y clases listas.')
  } finally {
    await databaseClient.end()
  }
}

void initializeDatabase()
