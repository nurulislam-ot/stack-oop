import { asc, desc, SQLWrapper } from "drizzle-orm"
import { PgColumn, PgTable } from "drizzle-orm/pg-core"
import { DatabaseClientI } from "../database-client"

type ORDER = "asc" | "desc"
export type FindOptions = {
  where?: SQLWrapper
  limit?: number
  offset?: number
  orderBy?: {
    column: PgColumn
    direction?: ORDER
  }[]
}

type Table = PgTable & { id: SQLWrapper }

interface BaseRepositoryI<TTable extends Table> {
  findById(id: string): Promise<TTable["$inferSelect"] | null>
  findAll(options: FindOptions): Promise<TTable["$inferSelect"][]>
  findOne(query: SQLWrapper): Promise<TTable["$inferSelect"] | null>
  findAndCount(query: SQLWrapper): Promise<{
    items: TTable["$inferSelect"][]
    totalCount: number
  }>
  create(data: TTable["$inferInsert"]): Promise<TTable["$inferSelect"]>
  createMany(data: TTable["$inferInsert"][]): Promise<TTable["$inferSelect"][]>

  update(
    id: string,
    data: Partial<TTable["$inferSelect"]>
  ): Promise<TTable["$inferSelect"] | null>
  updateMany(
    query: SQLWrapper,
    data: (Partial<TTable["$inferSelect"]> & { id: string })[]
  ): Promise<TTable["$inferSelect"][]>

  delete(id: string): Promise<boolean>
  deleteMany(query: SQLWrapper): Promise<boolean>
}

export abstract class BaseRepository<TTable extends Table>
  implements BaseRepositoryI<TTable>
{
  constructor(
    protected readonly db: DatabaseClientI,
    protected readonly table: TTable
  ) {}

  async findAll(options: FindOptions) {
    return await this.db.executeQuery("Find all records", async (db) => {
      let query = db.select().from(this.table).$dynamic()

      if (options.where) {
        query = query.where(options.where.getSQL())
      }

      if (options.orderBy && options.orderBy.length > 0) {
        const orderClause = options.orderBy.map((order) => {
          return order.direction === "desc"
            ? desc(order.column)
            : asc(order.column)
        })

        query = query.orderBy(...orderClause)
      }

      if (options.limit) {
        query = query.limit(options.limit)
      }

      if (options.offset) {
        query = query.offset(options.offset)
      }

      const records = await query.execute()
      return records
    })
  }
}
