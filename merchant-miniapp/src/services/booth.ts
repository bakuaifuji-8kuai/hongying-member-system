/**
 * 天心阁古玩城 · 摊位租用（商家助手端）
 *
 * 优先调用 mock-server /v1/booth/*；服务未启动时自动回退到浏览器本地演示数据，
 * 保证演示可跑通。本地演示数据仅同一浏览器可见，清除缓存即丢失。
 */
import request, { getUserInfo } from './request'

export type BoothSessionStatus = '未开放' | '报名中' | '已截止' | '已结束'
export type BoothOrderStatus =
  | '待审核' | '已驳回' | '待缴费' | '租用中' | '已到期'
  | '已完成' | '已取消' | '退款中' | '已退款'

export interface BoothSession {
  id: string
  code: string
  name: string
  startDate: string
  endDate: string
  applyDeadline: string
  status: BoothSessionStatus
  rentAmount: number
  depositAmount: number
  remark: string
}

export interface BoothUnit {
  id: string
  code: string
  zone: string
  area: number
  size: string
  position: string
  enabled: boolean
  /** 是否已租（占用事实源，商户端购买成交后服务端置位，禁选） */
  rented?: boolean
  occupied?: boolean
  occupantName?: string
}

export interface BoothOrder {
  id: string
  orderNo: string
  sessionId: string
  sessionName: string
  boothId: string
  boothCode: string
  tenantId?: string
  tenantName: string
  category: string
  contact: string
  phone: string
  startDate: string
  endDate: string
  rentAmount: number
  depositAmount: number
  discountAmount: number
  receivable: number
  paidAmount: number
  payMethod: string
  status: BoothOrderStatus
  auditOpinion: string
  auditTime?: string
  payTime: string
  refundAmount: number
  createdAt: string
  remark: string
}

const LS_KEY = 'booth-merchant-demo-v1'
const DEMO_PHONE = '13800000000'

export function demoIdentity() {
  const info = getUserInfo()
  return {
    tenantName: info?.shopName || '海迪旗舰店',
    contact: info?.name || info?.username || '商户管理员',
    phone: DEMO_PHONE,
  }
}

const FALLBACK_SESSIONS: BoothSession[] = [
  { id: 'S001', code: 'DJ20261001', name: '十月古玩交流会', startDate: '2026-10-01', endDate: '2026-10-07', applyDeadline: '2026-09-25', status: '已结束', rentAmount: 600, depositAmount: 400, remark: '已结束' },
  { id: 'S002', code: 'DJ20261101', name: '十一月文玩集市', startDate: '2026-11-01', endDate: '2026-11-15', applyDeadline: '2026-10-28', status: '已截止', rentAmount: 800, depositAmount: 500, remark: '正在进行中' },
  { id: 'S003', code: 'DJ20261201', name: '十二月迎新年大集', startDate: '2026-12-01', endDate: '2026-12-10', applyDeadline: '2026-11-28', status: '报名中', rentAmount: 800, depositAmount: 500, remark: '当前报名档期' },
  { id: 'S004', code: 'DJ20270101', name: '元旦非遗手作专场', startDate: '2027-01-01', endDate: '2027-01-03', applyDeadline: '2026-12-28', status: '未开放', rentAmount: 900, depositAmount: 600, remark: '待开放报名' },
]

function fallbackUnits(): BoothUnit[] {
  const zones = ['A区古玩字画', 'B区文玩杂项', 'C区非遗手作']
  // 初始已租摊位：与占用态订单对应（UA02/UB03 租用中、UC04 待缴费、UB06 待审核）
  const rentedIds = new Set(['UA02', 'UB03', 'UC04', 'UB06'])
  const list: BoothUnit[] = []
  zones.forEach((zone, zi) => {
    const prefix = ['A', 'B', 'C'][zi]
    for (let i = 1; i <= 8; i++) {
      const no = String(i).padStart(2, '0')
      const id = `U${prefix}${no}`
      list.push({
        id, code: `${prefix}${no}`, zone, area: 12, size: '3m×4m',
        position: `${zone}第${i}排`, enabled: true,
        rented: rentedIds.has(id),
      })
    }
  })
  return list
}

/** 静态占用映射：与服务端种子保持一致，避免本地演示出现重复出租 */
const SEED_OCCUPIED: Record<string, string> = {
  'S001:UA01': '沁芳斋文化传播有限公司',
  'S002:UB03': '文玩老李',
  'S002:UA02': '藏雅轩艺术品有限公司',
  'S003:UC04': '老长沙旧物',
  'S003:UB06': '湘绣坊',
}

interface DemoStore {
  orders: BoothOrder[]
}

function loadDemo(): DemoStore {
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (raw) return JSON.parse(raw) as DemoStore
  } catch { /* ignore */ }
  const identity = demoIdentity()
  const seeded: BoothOrder[] = [
    {
      id: 'DO001', orderNo: 'BT20261026003', sessionId: 'S002', sessionName: '十一月文玩集市',
      boothId: 'UB05', boothCode: 'B05', tenantName: identity.tenantName, category: '文玩杂项',
      contact: identity.contact, phone: identity.phone,
      startDate: '2026-11-01', endDate: '2026-11-15', rentAmount: 800, depositAmount: 500,
      discountAmount: 0, receivable: 1300, paidAmount: 1300, payMethod: '线上支付', status: '租用中',
      auditOpinion: '同意出租', payTime: '2026-10-26 15:20:00', refundAmount: 0,
      createdAt: '2026-10-26 11:30:00', remark: '本地演示订单',
    },
    {
      id: 'DO002', orderNo: 'BT20261108002', sessionId: 'S003', sessionName: '十二月迎新年大集',
      boothId: 'UA03', boothCode: 'A03', tenantName: identity.tenantName, category: '文玩杂项',
      contact: identity.contact, phone: identity.phone,
      startDate: '2026-12-01', endDate: '2026-12-10', rentAmount: 800, depositAmount: 500,
      discountAmount: 0, receivable: 1300, paidAmount: 0, payMethod: '', status: '待缴费',
      auditOpinion: '审核通过，请按期缴费', payTime: '', refundAmount: 0,
      createdAt: '2026-11-08 16:20:00', remark: '本地演示订单',
    },
  ]
  const store = { orders: seeded }
  saveDemo(store)
  return store
}

function saveDemo(store: DemoStore) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(store))
  } catch { /* ignore */ }
}

function nowText(): string {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

function nextOrderNo(orders: BoothOrder[]): string {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  const prefix = `BT${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`
  let seq = orders.filter(o => o.orderNo.startsWith(prefix)).length + 1
  let no = `${prefix}${String(seq).padStart(3, '0')}`
  while (orders.some(o => o.orderNo === no)) no = `${prefix}${String(++seq).padStart(3, '0')}`
  return no
}

/* ============ 对外方法（含本地回退） ============ */

export async function listSessions(): Promise<{ list: BoothSession[]; fallback: boolean }> {
  try {
    const list = await request.get<unknown, BoothSession[]>('/booth/sessions', { timeout: 3000 })
    if (Array.isArray(list)) return { list, fallback: false }
  } catch { /* fallback */ }
  return { list: FALLBACK_SESSIONS, fallback: true }
}

export async function listUnits(sessionId: string): Promise<{ list: BoothUnit[]; fallback: boolean }> {
  try {
    const list = await request.get<unknown, BoothUnit[]>('/booth/units', { params: { sessionId }, timeout: 3000 })
    if (Array.isArray(list)) return { list, fallback: false }
  } catch { /* fallback */ }
  const local = loadDemo()
  const list = fallbackUnits().map(u => {
    const seedName = SEED_OCCUPIED[`${sessionId}:${u.id}`]
    const localOrder = local.orders.find(o => o.sessionId === sessionId && o.boothId === u.id
      && ['待审核', '待缴费', '租用中', '退款中'].includes(o.status))
    const name = seedName || localOrder?.tenantName || ''
    return { ...u, occupied: !!name, occupantName: name }
  })
  return { list, fallback: true }
}

export async function listMyOrders(): Promise<{ list: BoothOrder[]; fallback: boolean }> {
  const { phone } = demoIdentity()
  try {
    const list = await request.get<unknown, BoothOrder[]>('/booth/orders', { params: { phone }, timeout: 3000 })
    if (Array.isArray(list)) return { list, fallback: false }
  } catch { /* fallback */ }
  const local = loadDemo()
  const list = local.orders
    .filter(o => o.phone === phone || o.tenantName === demoIdentity().tenantName)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  return { list, fallback: true }
}

export interface CreateRentalInput {
  sessionId: string
  boothId: string
  boothCode: string
  sessionName: string
  startDate: string
  endDate: string
  rentAmount: number
  depositAmount: number
  category: string
  remark: string
}

export async function createRental(input: CreateRentalInput): Promise<{ order: BoothOrder; fallback: boolean }> {
  const identity = demoIdentity()
  const payload = {
    ...input,
    tenantName: identity.tenantName,
    contact: identity.contact,
    phone: identity.phone,
  }
  try {
    const order = await request.post<unknown, BoothOrder>('/booth/orders', payload, { timeout: 4000 })
    if (order && order.orderNo) return { order, fallback: false }
  } catch (e) {
    // 业务校验错误（如摊位被占）需要抛给页面；网络错误则本地回退
    const err = e as { response?: unknown; message?: string }
    if (err?.response) throw e
  }
  const local = loadDemo()
  const occupied = SEED_OCCUPIED[`${input.sessionId}:${input.boothId}`]
  if (occupied || local.orders.some(o => o.sessionId === input.sessionId && o.boothId === input.boothId
    && ['待审核', '待缴费', '租用中', '退款中'].includes(o.status))) {
    throw new Error('该摊位在本档期已被占用，请选择其他摊位')
  }
  const order: BoothOrder = {
    id: `DO${Date.now()}`,
    orderNo: nextOrderNo(local.orders),
    sessionId: input.sessionId,
    sessionName: input.sessionName,
    boothId: input.boothId,
    boothCode: input.boothCode,
    tenantName: identity.tenantName,
    category: input.category,
    contact: identity.contact,
    phone: identity.phone,
    startDate: input.startDate,
    endDate: input.endDate,
    rentAmount: input.rentAmount,
    depositAmount: input.depositAmount,
    discountAmount: 0,
    receivable: input.rentAmount + input.depositAmount,
    paidAmount: 0,
    payMethod: '',
    status: '待审核',
    auditOpinion: '',
    payTime: '',
    refundAmount: 0,
    createdAt: nowText(),
    remark: input.remark,
  }
  local.orders.unshift(order)
  saveDemo(local)
  return { order, fallback: true }
}

/**
 * 购买制下单：模拟支付直接成交并锁定摊位（需求#7 方案A）
 * 服务端成交后 rented=true 锁定；网络异常时本地回退同样直接成交。
 */
export async function buyRental(input: CreateRentalInput): Promise<{ order: BoothOrder; fallback: boolean }> {
  const identity = demoIdentity()
  const payload = {
    ...input,
    tenantName: identity.tenantName,
    contact: identity.contact,
    phone: identity.phone,
  }
  try {
    const order = await request.post<unknown, BoothOrder>('/booth/orders/buy', payload, { timeout: 4000 })
    if (order && order.orderNo) return { order, fallback: false }
  } catch (e) {
    // 业务校验错误（摊位已被租用等）抛给页面；网络错误才本地回退
    const err = e as { response?: unknown }
    if (err?.response) throw e
  }
  const local = loadDemo()
  const rentedSeed = ['UA02', 'UB03', 'UC04', 'UB06'].includes(input.boothId)
  const occupied = SEED_OCCUPIED[`${input.sessionId}:${input.boothId}`]
  if (rentedSeed || occupied || local.orders.some(o => o.sessionId === input.sessionId && o.boothId === input.boothId
    && ['待审核', '待缴费', '租用中', '退款中'].includes(o.status))) {
    throw new Error('该摊位已被租用，请选择其他摊位')
  }
  const order: BoothOrder = {
    id: `DO${Date.now()}`,
    orderNo: nextOrderNo(local.orders),
    sessionId: input.sessionId,
    sessionName: input.sessionName,
    boothId: input.boothId,
    boothCode: input.boothCode,
    tenantName: identity.tenantName,
    category: input.category,
    contact: identity.contact,
    phone: identity.phone,
    startDate: input.startDate,
    endDate: input.endDate,
    rentAmount: input.rentAmount,
    depositAmount: input.depositAmount,
    discountAmount: 0,
    receivable: input.rentAmount + input.depositAmount,
    paidAmount: input.rentAmount + input.depositAmount,
    payMethod: '线上支付(模拟)',
    status: '租用中',
    auditOpinion: '商户端直接购买，系统自动成交',
    payTime: nowText(),
    refundAmount: 0,
    createdAt: nowText(),
    remark: input.remark || '商户端购买（模拟支付）',
  }
  local.orders.unshift(order)
  saveDemo(local)
  return { order, fallback: true }
}

export async function payMyOrder(orderNo: string): Promise<{ fallback: boolean }> {
  try {
    await request.post(`/booth/orders/${orderNo}/pay`, { method: '线上支付' }, { timeout: 4000 })
    return { fallback: false }
  } catch (e) {
    const err = e as { response?: unknown }
    if (err?.response) throw e
  }
  const local = loadDemo()
  const order = local.orders.find(o => o.orderNo === orderNo)
  if (!order) throw new Error('订单不存在')
  if (order.status !== '待缴费') throw new Error('当前订单状态不可缴费')
  order.paidAmount = order.receivable
  order.payMethod = '线上支付'
  order.payTime = nowText()
  order.status = '租用中'
  saveDemo(local)
  return { fallback: true }
}

export async function refundMyOrder(orderNo: string, reason: string, penalty = 0): Promise<{ fallback: boolean }> {
  try {
    await request.post(`/booth/orders/${orderNo}/refund`, { reason, penalty }, { timeout: 4000 })
    return { fallback: false }
  } catch (e) {
    const err = e as { response?: unknown }
    if (err?.response) throw e
  }
  const local = loadDemo()
  const order = local.orders.find(o => o.orderNo === orderNo)
  if (!order) throw new Error('订单不存在')
  if (order.status !== '租用中') throw new Error('仅租用中的订单可申请退租')
  order.status = '已退款'
  order.refundAmount = Math.max(0, order.depositAmount - penalty)
  order.remark = `退租原因：${reason || '档期冲突'}；违约金 ${penalty} 元`
  saveDemo(local)
  return { fallback: true }
}
