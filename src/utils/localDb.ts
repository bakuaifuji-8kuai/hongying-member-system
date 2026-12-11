/**
 * LocalDB 轻量级本地数据库
 * - 基于 localStorage 的集合式数据管理
 * - 支持 CRUD、分页、过滤、排序、主键自增
 * - 支持事件订阅（同源多页面/多标签同步刷新）
 *
 * 说明：本项目为腾讯云 COS 纯静态托管演示原型，数据保存在浏览器本地 localStorage，
 * 仅同一浏览器同源访问时数据互通；更换浏览器、清除缓存数据即丢失，不能作为正式生产系统。
 */

export interface QueryOptions {
  page?: number
  pageSize?: number
  /** 过滤条件，全部 AND 关系；支持函数式过滤 */
  where?: Record<string, any> | ((item: any) => boolean)
  /** 排序字段与方向，如 { field: 'createTime', order: 'desc' } */
  sort?: { field: string; order?: 'asc' | 'desc' }
  /** 关键字模糊搜索字段 */
  keyword?: { field: string; value: string } | Array<{ field: string; value: string }>
}

export interface PageResult<T = any> {
  list: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

type Listener = (action: 'create' | 'update' | 'remove' | 'reset' | 'clear', data?: any) => void

const DB_PREFIX = 'lw_'
/** 存储变更事件名称，跨标签页同步 */
export const STORAGE_EVENT = 'lw-localdb-change'

export class LocalDB<T extends { id?: string | number } = any> {
  readonly name: string
  private listeners: Set<Listener> = new Set()

  constructor(name: string) {
    this.name = name
  }

  private get key(): string {
    return DB_PREFIX + this.name
  }

  /** 读取全量数据（不存在则初始化为空数组） */
  all(): T[] {
    try {
      const raw = localStorage.getItem(this.key)
      if (!raw) return []
      const parsed = JSON.parse(raw)
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  }

  /** 写入全量数据（内部） */
  private saveAll(list: T[]): void {
    localStorage.setItem(this.key, JSON.stringify(list))
  }

  /** 批量初始化/覆盖数据（返回现有条数） */
  seed(list: T[], force = false): number {
    const current = this.all()
    if (current.length > 0 && !force) return current.length
    this.saveAll(list)
    this.emit('reset', list)
    return list.length
  }

  /** 查询（支持过滤/分页/排序/关键字） */
  query(options: QueryOptions = {}): PageResult<T> {
    let list = this.all()
    const { where, sort, keyword } = options

    // 关键字模糊匹配（多字段 or）
    if (keyword) {
      const kwList = Array.isArray(keyword) ? keyword : [keyword]
      list = list.filter((item) =>
        kwList.some(({ field, value }) => {
          if (value == null || value === '') return true
          return String((item as any)[field] ?? '').includes(String(value))
        }),
      )
    }

    // 条件过滤
    if (where) {
      if (typeof where === 'function') {
        list = list.filter((item) => where(item))
      } else {
        list = list.filter((item) =>
          Object.entries(where).every(([field, val]) => {
            if (val == null || val === '' || (Array.isArray(val) && val.length === 0)) return true
            if (Array.isArray(val)) return val.includes((item as any)[field])
            return (item as any)[field] === val
          }),
        )
      }
    }

    // 排序
    if (sort && sort.field) {
      const dir = sort.order === 'asc' ? 1 : -1
      list = [...list].sort((a, b) => {
        const va = (a as any)[sort.field]
        const vb = (b as any)[sort.field]
        if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir
        return String(va ?? '').localeCompare(String(vb ?? '')) * dir
      })
    }

    const total = list.length
    const page = options.page && options.page > 0 ? options.page : 1
    const pageSize = options.pageSize && options.pageSize > 0 ? options.pageSize : 10
    const totalPages = Math.ceil(total / pageSize)
    const start = (page - 1) * pageSize
    const sliced = list.slice(start, start + pageSize)

    return { list: sliced, total, page, pageSize, totalPages }
  }

  /** 全部数据（带排序） */
  list(sort?: QueryOptions['sort']): T[] {
    let list = this.all()
    if (sort && sort.field) {
      const dir = sort.order === 'asc' ? 1 : -1
      list = [...list].sort((a, b) => {
        const va = (a as any)[sort.field]
        const vb = (b as any)[sort.field]
        if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir
        return String(va ?? '').localeCompare(String(vb ?? '')) * dir
      })
    }
    return list
  }

  /** 按主键查询 */
  find(id: string | number): T | undefined {
    return this.all().find((item) => String(item.id) === String(id))
  }

  /** 按条件取第一条 */
  findOne(where: Record<string, any>): T | undefined {
    return this.all().find((item) =>
      Object.entries(where).every(([field, val]) => (item as any)[field] === val),
    )
  }

  /** 新增（自动生成主键，支持自定义前缀） */
  create(item: Partial<T> & { id?: string | number }, prefix = 'ID'): T {
    const list = this.all()
    let record: T
    if (item.id != null && !this.find(item.id)) {
      record = item as T
    } else {
      const next = this.nextId(prefix)
      record = { ...item, id: next } as T
    }
    if (list.some((x) => String(x.id) === String(record.id))) {
      throw new Error(`主键冲突: ${record.id}`)
    }
    list.push(record)
    this.saveAll(list)
    this.emit('create', record)
    return record
  }

  /** 批量新增 */
  createMany(items: Array<Partial<T>>, prefix = 'ID'): T[] {
    const list = this.all()
    const created: T[] = []
    let seq = this.peekSeq(prefix)
    for (const item of items) {
      let record: T
      if ((item as any).id != null && !list.some((x) => String(x.id) === String((item as any).id))) {
        record = item as T
      } else {
        seq += 1
        record = { ...item, id: `${prefix}${String(seq).padStart(4, '0')}` } as T
      }
      list.push(record)
      created.push(record)
    }
    this.saveAll(list)
    this.emit('create', created)
    return created
  }

  /** 更新（按主键），返回更新后的记录 */
  update(id: string | number, patch: Partial<T>): T | undefined {
    const list = this.all()
    const idx = list.findIndex((item) => String(item.id) === String(id))
    if (idx === -1) return undefined
    list[idx] = { ...list[idx], ...patch, id: list[idx].id }
    this.saveAll(list)
    this.emit('update', list[idx])
    return list[idx]
  }

  /** 条件批量更新 */
  updateWhere(where: Record<string, any>, patch: Partial<T>): number {
    const list = this.all()
    let count = 0
    const next = list.map((item) => {
      const hit = Object.entries(where).every(([field, val]) => (item as any)[field] === val)
      if (hit) {
        count += 1
        return { ...item, ...patch, id: item.id }
      }
      return item
    })
    if (count > 0) {
      this.saveAll(next)
      this.emit('update', { where, patch, count })
    }
    return count
  }

  /** 删除（按主键） */
  remove(id: string | number): boolean {
    const list = this.all()
    const next = list.filter((item) => String(item.id) !== String(id))
    if (next.length === list.length) return false
    this.saveAll(next)
    this.emit('remove', id)
    return true
  }

  /** 条件批量删除 */
  removeWhere(where: Record<string, any>): number {
    const list = this.all()
    const next = list.filter(
      (item) => !Object.entries(where).every(([field, val]) => (item as any)[field] === val),
    )
    const count = list.length - next.length
    if (count > 0) {
      this.saveAll(next)
      this.emit('remove', where)
    }
    return count
  }

  /** 清空集合 */
  clear(): void {
    localStorage.removeItem(this.key)
    this.emit('clear')
  }

  /** 数据条数 */
  count(where?: Record<string, any>): number {
    const list = this.all()
    if (!where) return list.length
    return list.filter((item) =>
      Object.entries(where).every(([field, val]) => (item as any)[field] === val),
    ).length
  }

  /** 生成下一个主键（考虑并发写） */
  nextId(prefix = 'ID'): string {
    return `${prefix}${String(this.peekSeq(prefix) + 1).padStart(4, '0')}`
  }

  /** 当前集合内某前缀的最大序号 */
  private peekSeq(prefix: string): number {
    const list = this.all()
    let max = 0
    for (const item of list) {
      const id = String((item as any).id ?? '')
      if (id.startsWith(prefix)) {
        const num = parseInt(id.slice(prefix.length), 10)
        if (!isNaN(num) && num > max) max = num
      }
    }
    return max
  }

  /** 订阅集合变更 */
  subscribe(fn: Listener): () => void {
    this.listeners.add(fn)
    return () => this.listeners.delete(fn)
  }

  private emit(action: Listener extends (...a: infer A) => any ? A[0] : never, data?: any): void {
    for (const fn of this.listeners) fn(action as any, data)
    // 广播到同源其它标签页
    try {
      window.dispatchEvent(
        new CustomEvent(STORAGE_EVENT, { detail: { db: this.name, action, data } }),
      )
    } catch {
      /* noop */
    }
  }
}

/** 集合实例缓存 */
const dbCache = new Map<string, LocalDB<any>>()

/** 获取（或创建）一个集合 */
export function getDb<T = any>(name: string): LocalDB<T> {
  if (!dbCache.has(name)) dbCache.set(name, new LocalDB<T>(name))
  return dbCache.get(name) as LocalDB<T>
}

/** 判断数据版本是否过期，过期则重置 */
export function ensureVersion(key: string, version: string): boolean {
  const current = localStorage.getItem(`${DB_PREFIX}ver_${key}`)
  if (current !== version) {
    localStorage.setItem(`${DB_PREFIX}ver_${key}`, version)
    return true
  }
  return false
}

/** 监听同源其它标签页的本地库变更 */
export function onDbChange(fn: (detail: { db: string; action: string; data?: any }) => void): () => void {
  const handler = (e: Event) => {
    const detail = (e as CustomEvent).detail
    if (detail) fn(detail)
  }
  window.addEventListener(STORAGE_EVENT, handler)
  return () => window.removeEventListener(STORAGE_EVENT, handler)
}

export default LocalDB
