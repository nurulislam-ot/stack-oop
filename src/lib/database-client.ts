import { drizzle } from "drizzle-orm/node-postgres"
import { Pool } from "pg"
import * as schema from "../database/schema"

type DrizzleClient = ReturnType<typeof drizzle<typeof schema>>
type DatabaseConfig = {
  url: string
  maxConnections?: number
  ssl?: boolean
  idleTimeout?: number
}

export interface DatabaseClientI {
  connect(): Promise<void>
  disconnect(): Promise<void>
  getClient(): DrizzleClient
  isConnected(): boolean
  executeQuery<T>(
    label: string,
    queryFn: (db: DrizzleClient) => Promise<T>
  ): Promise<T>
}

export class DatabaseClientPool implements DatabaseClientI {
  private readonly pool: Pool
  private readonly client: DrizzleClient
  private connected: boolean = false

  constructor(config: DatabaseConfig) {
    this.pool = new Pool({
      connectionString: config.url,
    })
    this.client = drizzle(this.pool, { schema })
  }

  async connect() {
    if (this.connected) return
    await this.pool.connect()
    this.connected = true
  }

  async disconnect() {
    if (this.connected) {
      await this.pool.end()
      this.connected = false
    }
  }

  getClient() {
    if (!this.connected) {
      throw new Error("Database client is not connected")
    }
    return this.client
  }

  isConnected() {
    return this.connected
  }

  executeQuery<T>(label: string, queryFn: (db: DrizzleClient) => Promise<T>) {
    const start = performance.now()

    try {
      const result = queryFn(this.client)
      const duration = performance.now() - start
      console.log(`Query ${label} executed in ${duration.toFixed(2)}ms`)
      return result
    } catch (error) {
      const duration = performance.now() - start
      console.error(
        `Query ${label} failed after ${duration.toFixed(2)}ms`,
        error
      )
      console.error(error)
      throw new Error(
        `Query ${label} failed: ${
          error instanceof Error ? error.message : String(error)
        }`
      )
    }
  }
}

async function main() {
  try {
    const pool = new DatabaseClientPool({
      url: process.env.DB_URL!,
    })
    await pool.connect()

    const results = await pool.executeQuery("Get all users", async (db) => {
      return db.query.UsersTable.findMany()
    })

    console.log("users", results)
  } catch (error) {
    if (error instanceof Error) {
      console.log(error)
    }
  }
}

main()
