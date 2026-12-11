/**
 * 天心阁古玩城 · 摊位租用业务 Store
 *
 * 数据落地：Pinia + localStorage（booth_data_v1），mock-server 未启动也能完整演示。
 * 上下游闭环：摊主档案 → 档期 → 摊位 → 租用订单 → 收款/退款记录。
 * 审核联动：新订单进入审核中心（业务类型「古玩城摊位预定」，targetModule=BoothOrder）。
 */
import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { useAuditStore } from './audit'
import {
  SEED_ORDERS,
  SEED_RECEIPTS,
  SEED_SESSIONS,
  SEED_TENANTS,
  SEED_UNITS,
  OCCUPIED_STATUSES,
  today,
  nowTime,
  type BoothOrder,
  type BoothReceipt,
  type BoothSession,
  type BoothTenant,
  type BoothUnit,
  type CreditStatus,
  type PayMethod,
  type ReceiptType,
} from '@/views/booth/data/boothData'

const LS_KEY = 'booth_data_v1'

interface BoothState {
  tenants: BoothTenant[]
  sessions: BoothSession[]
  units: BoothUnit[]
  orders: BoothOrder[]
  receipts: BoothReceipt[]
}

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v)) as T
}

function seedState(): BoothState {
  return {
    tenants: clone(SEED_TENANTS),
    sessions: clone(SEED_SESSIONS),
    units: clone(SEED_UNITS),
    orders: clone(SEED_ORDERS),
    receipts: clone(SEED_RECEIPTS),
  }
}

function loadState(): BoothState {
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (!raw) return seedState()
    const parsed = JSON.parse(raw) as Partial<BoothState>
    const base = seedState()
    return {
      tenants: parsed.tenants || base.tenants,
      sessions: parsed.sessions || base.sessions,
      units: parsed.units || base.units,
      orders: parsed.orders || base.orders,
      receipts: parsed.receipts || base.receipts,
    }
  } catch {
    return seedState()
  }
}

function uid(prefix: string): string {
  return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 5)
}

function dateStamp(d = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`
}

export interface CreateOrderInput {
  sessionId: string
  boothId: string
  tenantId: string
  category?: string
  contact?: string
  phone?: string
  discountAmount?: number
  remark?: string
}

export const useBoothStore = defineStore('booth', () => {
  const initial = loadState()

  const tenants = ref<BoothTenant[]>(initial.tenants)
  const sessions = ref<BoothSession[]>(initial.sessions)
  const units = ref<BoothUnit[]>(initial.units)
  const orders = ref<BoothOrder[]>(initial.orders)
  const receipts = ref<BoothReceipt[]>(initial.receipts)

  watch([tenants, sessions, units, orders, receipts], () => {
    const data: BoothState = {
      tenants: tenants.value,
      sessions: sessions.value,
      units: units.value,
      orders: orders.value,
      receipts: receipts.value,
    }
    localStorage.setItem(LS_KEY, JSON.stringify(data))
  }, { deep: true })

  /* ============ 派生数据 ============ */

  /** 已占用摊位集合，key = sessionId:boothId */
  const occupiedKeys = computed(() => {
    const set = new Set<string>()
    orders.value.forEach(o => {
      if (OCCUPIED_STATUSES.includes(o.status)) set.add(`${o.sessionId}:${o.boothId}`)
    })
    return set
  })

  function isOccupied(sessionId: string, boothId: string): boolean {
    return occupiedKeys.value.has(`${sessionId}:${boothId}`)
  }

  /** 当前报名中的档期（无报名中则取最近一期） */
  const currentSession = computed<BoothSession | null>(() => {
    const open = sessions.value
      .filter(s => s.status === '报名中')
      .sort((a, b) => a.startDate.localeCompare(b.startDate))
    if (open.length) return open[0]
    const all = [...sessions.value].sort((a, b) => b.startDate.localeCompare(a.startDate))
    return all[0] || null
  })

  const tenantMap = computed(() => {
    const map: Record<string, BoothTenant> = {}
    tenants.value.forEach(t => { map[t.id] = t })
    return map
  })

  const sessionMap = computed(() => {
    const map: Record<string, BoothSession> = {}
    sessions.value.forEach(s => { map[s.id] = s })
    return map
  })

  /** 摊主历史订单 */
  function ordersOfTenant(tenantId: string): BoothOrder[] {
    return orders.value.filter(o => o.tenantId === tenantId)
  }

  /** 订单收款/退款记录 */
  function receiptsOfOrder(orderNo: string): BoothReceipt[] {
    return receipts.value.filter(r => r.orderNo === orderNo)
  }

  /* ============ 摊主档案 ============ */

  function nextTenantNo(): string {
    const year = new Date().getFullYear()
    const seq = tenants.value.length + 1
    let no = `TZ${year}${String(seq).padStart(3, '0')}`
    while (tenants.value.some(t => t.tenantNo === no)) {
      no = `TZ${year}${String(++seq).padStart(3, '0')}`
    }
    return no
  }

  function saveTenant(payload: Omit<BoothTenant, 'id' | 'tenantNo' | 'createdAt'> & { id?: string; tenantNo?: string; createdAt?: string }): BoothTenant {
    if (payload.id) {
      const idx = tenants.value.findIndex(t => t.id === payload.id)
      if (idx === -1) throw new Error('摊主不存在')
      tenants.value[idx] = { ...tenants.value[idx], ...payload, id: payload.id }
      return tenants.value[idx]
    }
    const tenant: BoothTenant = {
      ...payload,
      id: uid('T'),
      tenantNo: payload.tenantNo || nextTenantNo(),
      createdAt: nowTime(),
    }
    tenants.value.unshift(tenant)
    return tenant
  }

  function setCreditStatus(tenantId: string, status: CreditStatus) {
    const t = tenants.value.find(x => x.id === tenantId)
    if (!t) throw new Error('摊主不存在')
    t.creditStatus = status
  }

  /* ============ 档期与摊位 ============ */

  function saveSession(payload: Partial<BoothSession> & { id?: string }): BoothSession {
    if (payload.id) {
      const idx = sessions.value.findIndex(s => s.id === payload.id)
      if (idx === -1) throw new Error('档期不存在')
      sessions.value[idx] = { ...sessions.value[idx], ...payload, id: payload.id }
      return sessions.value[idx]
    }
    const session: BoothSession = {
      id: uid('S'),
      code: payload.code || `DJ${Date.now()}`,
      name: payload.name || '未命名档期',
      startDate: payload.startDate || today(),
      endDate: payload.endDate || today(),
      applyDeadline: payload.applyDeadline || today(),
      status: payload.status || '未开放',
      rentAmount: Number(payload.rentAmount || 0),
      depositAmount: Number(payload.depositAmount || 0),
      remark: payload.remark || '',
    }
    sessions.value.push(session)
    return session
  }

  function saveUnit(payload: Partial<BoothUnit> & { id?: string }): BoothUnit {
    if (payload.id) {
      const idx = units.value.findIndex(u => u.id === payload.id)
      if (idx === -1) throw new Error('摊位不存在')
      units.value[idx] = { ...units.value[idx], ...payload, id: payload.id }
      return units.value[idx]
    }
    if (!payload.code) throw new Error('请填写摊位编号')
    if (units.value.some(u => u.code === payload.code)) throw new Error('摊位编号已存在')
    const unit: BoothUnit = {
      id: uid('U'),
      code: payload.code,
      zone: payload.zone || 'A区古玩字画',
      area: Number(payload.area || 12),
      size: payload.size || '3m×4m',
      position: payload.position || '',
      enabled: payload.enabled !== false,
      rented: payload.rented === true,
    }
    units.value.push(unit)
    return unit
  }

  function toggleUnit(unitId: string) {
    const u = units.value.find(x => x.id === unitId)
    if (u) u.enabled = !u.enabled
  }

  /** 批量设置摊位是否已租（运营制造火爆场景 / 释放摊位），返回更新数量 */
  function setUnitsRented(ids: string[], rented: boolean): number {
    let updated = 0
    units.value.forEach(u => {
      if (ids.includes(u.id)) {
        u.rented = rented
        updated++
      }
    })
    return updated
  }

  /* ============ 订单 ============ */

  function nextOrderNo(): string {
    const prefix = `BT${dateStamp()}`
    const seq = orders.value.filter(o => o.orderNo.startsWith(prefix)).length + 1
    let no = `${prefix}${String(seq).padStart(3, '0')}`
    while (orders.value.some(o => o.orderNo === no)) {
      no = `${prefix}${String(++seq).padStart(3, '0')}`
    }
    return no
  }

  function nextReceiptNo(type: ReceiptType): string {
    const prefix = `${type === '退款' ? 'TK' : 'SK'}${dateStamp()}`
    const seq = receipts.value.filter(r => r.receiptNo.startsWith(prefix)).length + 1
    let no = `${prefix}${String(seq).padStart(3, '0')}`
    while (receipts.value.some(r => r.receiptNo === no)) {
      no = `${prefix}${String(++seq).padStart(3, '0')}`
    }
    return no
  }

  /**
   * 新建租用订单：校验摊主信用、摊位启用状态、同档期占位，提交审核中心
   */
  function createOrder(input: CreateOrderInput): BoothOrder {
    const session = sessions.value.find(s => s.id === input.sessionId)
    if (!session) throw new Error('档期不存在')
    const booth = units.value.find(u => u.id === input.boothId)
    if (!booth) throw new Error('摊位不存在')
    if (!booth.enabled) throw new Error('该摊位已停用，暂不可租')
    const tenant = tenants.value.find(t => t.id === input.tenantId)
    if (!tenant) throw new Error('摊主档案不存在')
    if (tenant.creditStatus === '黑名单') throw new Error('该摊主已被列入黑名单，禁止下单')
    if (isOccupied(session.id, booth.id)) throw new Error('该摊位在本档期已被占用，请选择其他摊位')

    const rentAmount = Number(session.rentAmount || 0)
    const depositAmount = Number(session.depositAmount || 0)
    const discountAmount = Math.max(0, Math.min(Number(input.discountAmount || 0), rentAmount + depositAmount))
    const order: BoothOrder = {
      id: uid('O'),
      orderNo: nextOrderNo(),
      sessionId: session.id,
      sessionName: session.name,
      boothId: booth.id,
      boothCode: booth.code,
      tenantId: tenant.id,
      tenantName: tenant.name,
      category: input.category || tenant.category,
      contact: input.contact || tenant.contact,
      phone: input.phone || tenant.phone,
      startDate: session.startDate,
      endDate: session.endDate,
      rentAmount,
      depositAmount,
      discountAmount,
      receivable: rentAmount + depositAmount - discountAmount,
      paidAmount: 0,
      payMethod: '',
      status: '待审核',
      auditOpinion: '',
      auditTime: '',
      payTime: '',
      refundAmount: 0,
      createdAt: nowTime(),
      remark: input.remark || '',
    }
    orders.value.unshift(order)

    // 进入审核中心
    const audit = useAuditStore()
    audit.submit({
      bizType: '古玩城摊位预定',
      name: `${order.tenantName} · ${order.sessionName} ${order.boothCode}`,
      code: order.orderNo,
      targetId: order.id,
      targetModule: 'BoothOrder',
      payloadData: {
        订单号: order.orderNo,
        档期: order.sessionName,
        摊位: order.boothCode,
        摊主: order.tenantName,
        租期: `${order.startDate} 至 ${order.endDate}`,
        应收: order.receivable,
      },
    })
    return order
  }

  /** 审核通过 → 待缴费 */
  function approveOrder(orderId: string, opinion = '审核通过') {
    const o = orders.value.find(x => x.id === orderId)
    if (!o || o.status !== '待审核') return
    o.status = '待缴费'
    o.auditTime = nowTime()
    o.auditOpinion = opinion
  }

  /** 审核驳回 */
  function rejectOrder(orderId: string, opinion: string) {
    const o = orders.value.find(x => x.id === orderId)
    if (!o || o.status !== '待审核') return
    o.status = '已驳回'
    o.auditTime = nowTime()
    o.auditOpinion = opinion
  }

  /** 驳回后重新提交 */
  function resubmitOrder(orderId: string) {
    const o = orders.value.find(x => x.id === orderId)
    if (!o || o.status !== '已驳回') return
    o.status = '待审核'
    o.auditTime = ''
    o.auditOpinion = ''
  }

  /** 缴费（线下转账登记 / 模拟线上支付）→ 生成收款记录并转租用中 */
  function payOrder(orderId: string, method: PayMethod) {
    const o = orders.value.find(x => x.id === orderId)
    if (!o) throw new Error('订单不存在')
    if (o.status !== '待缴费') throw new Error('当前订单状态不可缴费')
    const payAmount = o.receivable - o.paidAmount
    if (payAmount <= 0) throw new Error('该订单已缴清')
    const time = nowTime()
    const rentActual = Math.max(0, o.rentAmount - o.discountAmount)
    const rows: BoothReceipt[] = []
    if (rentActual > 0) {
      rows.push({
        id: uid('R'), receiptNo: nextReceiptNo('租金'), orderNo: o.orderNo, tenantName: o.tenantName,
        type: '租金', amount: rentActual, method, status: '已到账', time, operator: method === '线上支付' ? '系统' : '财务-周敏',
      })
    }
    if (o.depositAmount > 0) {
      rows.push({
        id: uid('R'), receiptNo: nextReceiptNo('押金'), orderNo: o.orderNo, tenantName: o.tenantName,
        type: '押金', amount: o.depositAmount, method, status: '已到账', time, operator: method === '线上支付' ? '系统' : '财务-周敏',
      })
    }
    receipts.value.unshift(...rows)
    o.paidAmount = o.receivable
    o.payMethod = method
    o.payTime = time
    o.status = '租用中'
    // 缴费成交：默认锁定摊位
    const paidUnit = units.value.find(x => x.id === o.boothId)
    if (paidUnit) paidUnit.rented = true
  }

  /** 退租：按违约金扣减后退押金，释放摊位 */
  function refundOrder(orderId: string, penalty: number, reason: string) {
    const o = orders.value.find(x => x.id === orderId)
    if (!o) throw new Error('订单不存在')
    if (o.status !== '租用中') throw new Error('仅租用中的订单可发起退租')
    const p = Math.max(0, Number(penalty || 0))
    if (p > o.depositAmount) throw new Error('违约金不能超过押金金额')
    const refund = o.depositAmount - p
    o.status = '已退款'
    o.refundAmount = refund
    o.remark = `退租原因：${reason || '摊主申请退租'}；违约金 ${p} 元`
    if (refund > 0) {
      receipts.value.unshift({
        id: uid('R'), receiptNo: nextReceiptNo('退款'), orderNo: o.orderNo, tenantName: o.tenantName,
        type: '退款', amount: refund, method: (o.payMethod || '线下转账') as PayMethod, status: '已退款',
        time: nowTime(), operator: '财务-周敏',
      })
    }
    // 退租释放摊位：无其他占用态订单时自动解锁
    const hasOtherActive = orders.value.some(x => x.boothId === o.boothId && x.orderNo !== o.orderNo && OCCUPIED_STATUSES.includes(x.status))
    if (!hasOtherActive) {
      const released = units.value.find(x => x.id === o.boothId)
      if (released) released.rented = false
    }
  }

  /** 取消订单（待审核 / 待缴费） */
  function cancelOrder(orderId: string) {
    const o = orders.value.find(x => x.id === orderId)
    if (!o) return
    if (!['待审核', '待缴费'].includes(o.status)) throw new Error('当前订单状态不可取消')
    o.status = '已取消'
  }

  /** 续租：基于原摊位生成下一档期订单，原订单转为已到期 */
  function renewOrder(orderId: string): BoothOrder {
    const o = orders.value.find(x => x.id === orderId)
    if (!o) throw new Error('订单不存在')
    const current = sessions.value.find(s => s.id === o.sessionId)
    if (!current) throw new Error('原档期不存在')
    const next = sessions.value
      .filter(s => s.startDate > current.endDate && s.status !== '已结束')
      .sort((a, b) => a.startDate.localeCompare(b.startDate))[0]
    if (!next) throw new Error('暂无后续档期可续租')
    if (isOccupied(next.id, o.boothId)) throw new Error(`摊位 ${o.boothCode} 在「${next.name}」已被占用`)
    const created = createOrder({
      sessionId: next.id,
      boothId: o.boothId,
      tenantId: o.tenantId,
      category: o.category,
      contact: o.contact,
      phone: o.phone,
      remark: `由订单 ${o.orderNo} 续租`,
    })
    if (o.status === '租用中' || o.status === '已到期') o.status = '已到期'
    return created
  }

  /* ============ 商户端订单合并（mock-server） ============ */

  function mergeServerOrders(serverOrders: any[]): number {
    let merged = 0
    serverOrders.forEach(raw => {
      if (!raw || !raw.orderNo) return
      if (orders.value.some(o => o.orderNo === raw.orderNo)) return
      let tenant = tenants.value.find(t => t.phone === raw.phone)
      if (!tenant) {
        tenant = {
          id: uid('T'), tenantNo: nextTenantNo(), tenantType: '个人', name: raw.tenantName || '商户端摊主',
          idCard: '', creditCode: '', category: raw.category || '其他', contact: raw.contact || raw.tenantName || '',
          phone: raw.phone || '', bankName: '', bankAccount: '', materials: [], creditStatus: '正常',
          remark: '商户端提交订单自动建档', createdAt: nowTime(),
        }
        tenants.value.unshift(tenant)
      }
      const booth = units.value.find(u => u.code === raw.boothCode)
      orders.value.unshift({
        id: uid('O'),
        orderNo: raw.orderNo,
        sessionId: raw.sessionId || '',
        sessionName: raw.sessionName || '',
        boothId: booth?.id || raw.boothId || '',
        boothCode: raw.boothCode || '',
        tenantId: tenant.id,
        tenantName: raw.tenantName || tenant.name,
        category: raw.category || tenant.category,
        contact: raw.contact || tenant.contact,
        phone: raw.phone || tenant.phone,
        startDate: raw.startDate || '',
        endDate: raw.endDate || '',
        rentAmount: Number(raw.rentAmount || 0),
        depositAmount: Number(raw.depositAmount || 0),
        discountAmount: Number(raw.discountAmount || 0),
        receivable: Number(raw.receivable || 0),
        paidAmount: Number(raw.paidAmount || 0),
        payMethod: raw.payMethod || '',
        status: raw.status || '待审核',
        auditOpinion: '',
        auditTime: '',
        payTime: '',
        refundAmount: 0,
        createdAt: raw.createdAt || nowTime(),
        remark: raw.remark || '商户端提交',
      })
      merged++
    })
    return merged
  }

  /** 尝试从 mock-server 拉取商户端新订单，失败不影响演示 */
  async function syncFromServer(): Promise<number> {
    try {
      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), 2500)
      const res = await fetch('/v1/booth/orders', { signal: controller.signal })
      clearTimeout(timer)
      if (!res.ok) return 0
      const payload = await res.json()
      const list: any[] = Array.isArray(payload) ? payload : (payload?.data?.list || payload?.data || [])
      if (!Array.isArray(list)) return 0
      return mergeServerOrders(list)
    } catch {
      return 0
    }
  }

  /* ============ 初始化：租期结束自动转已到期 ============ */

  function markExpired() {
    const t = today()
    orders.value.forEach(o => {
      if (o.status === '租用中' && o.endDate && o.endDate < t) o.status = '已到期'
    })
  }
  markExpired()

  function resetDemoData() {
    const s = seedState()
    tenants.value = s.tenants
    sessions.value = s.sessions
    units.value = s.units
    orders.value = s.orders
    receipts.value = s.receipts
  }

  return {
    tenants,
    sessions,
    units,
    orders,
    receipts,
    occupiedKeys,
    currentSession,
    tenantMap,
    sessionMap,
    isOccupied,
    ordersOfTenant,
    receiptsOfOrder,
    saveTenant,
    setCreditStatus,
    saveSession,
    saveUnit,
    toggleUnit,
    setUnitsRented,
    createOrder,
    approveOrder,
    rejectOrder,
    resubmitOrder,
    payOrder,
    refundOrder,
    cancelOrder,
    renewOrder,
    mergeServerOrders,
    syncFromServer,
    markExpired,
    resetDemoData,
  }
})
