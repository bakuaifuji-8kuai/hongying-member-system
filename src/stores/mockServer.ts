/**
 * Mock Server Store
 * ============================================
 * 模拟后端二维码/领券/会员码三个模块的接口，全部用 localStorage 持久化。
 * 替换原先散落在各页面里的 fetch('http://localhost:8080/...') 硬编码。
 *
 * 接口签名和原 mock-server 保持一致：
 *   GET  /v1/qrcode/activities       → activities
 *   GET  /v1/qrcode/coupons          → coupons
 *   GET  /v1/qrcode/stats            → stats
 *   POST /v1/qrcode/generate         → current QR token
 *   POST /v1/qrcode/refresh          → 刷新 token
 *   POST /v1/qrcode/invalidate        → 作废 token
 *   POST /v1/qrcode/create-activity  → 创建活动
 *   GET  /v1/member/code/{phone}      → 会员码
 *   GET  /v1/member/receives/{phone}  → 会员的领取记录
 *   GET  /v1/qrcode/receives          → 全部领券记录
 *   POST /v1/qrcode/receive           → 模拟扫码领券
 */
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

// ---- 类型 ----
export interface ActivityItem {
  id: string
  name: string
  type: 'scan_coupon' | 'member_code'
  store: string
  status: '待审核' | '审核通过' | '已驳回'
  couponIds?: string[]
  couponNames?: string[]
  storeId?: string
  refreshSeconds?: number
  maxPerPhone?: number
  antiForward?: boolean
  landingUrl?: string
  createTime?: string
  auditTime?: string
  auditOpinion?: string
}

export interface CouponItem {
  id: string
  name: string
  type: string
  value: number
  minSpend?: number
  startTime?: string
  endTime?: string
  storeScope?: string
  status?: string
}

export interface QRCodeToken {
  token: string
  activityId: string
  activityName: string
  couponIds: string[]
  couponNames: string[]
  storeName: string
  sourceType: 'scan_coupon' | 'member_code'
  expireAt: number
  refreshSeconds: number
  maxPerPhone: number
  invalidated?: boolean
  createTime: string
}

export interface ReceiveRecord {
  id: string
  phone: string
  token?: string
  memberCode?: string
  activityId: string
  activityName: string
  couponId?: string
  couponName: string
  storeName: string
  sourceType: 'scan_coupon' | 'member_code'
  receiveTime: string
  status: '已领取' | '已核销' | '已过期'
  // 核销相关字段（核销时才填）
  verifyCode?: string     // 核销码，唯一编号
  verifyTime?: string     // 核销时间
  verifyBy?: string       // 核销员
  verifyStore?: string    // 核销门店
}

export interface MemberCode {
  memberCode: string
  phone: string
  memberUrl: string
  createTime: string
}

/** 门店导览单店配置（单个门店） */
export interface GuideStoreConfig {
  storeId: string
  visible: boolean
  sort: number
  isBanner?: boolean
}
/** 单个商业体的导览配置 */
export interface GuideConfigGroup {
  commercialId: string
  commercialName: string
  stores: GuideStoreConfig[]
}

// ---- localStorage keys ----
const LS = {
  activities: 'mock_qr_activities_v1',
  coupons: 'mock_qr_coupons_v1',
  tokens: 'mock_qr_tokens_v1',
  receives: 'mock_qr_receives_v1',
  memberCodes: 'mock_member_codes_v1',
  guideConfigs: 'hw_guide_configs_v1',
}

function now(): string {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

function genId(prefix: string): string {
  return prefix + Date.now() + Math.random().toString(36).slice(2, 6).toUpperCase()
}

function readLS<T>(key: string): T[] {
  try { return JSON.parse(localStorage.getItem(key) || '[]') } catch { return [] }
}
function writeLS(key: string, v: any) { localStorage.setItem(key, JSON.stringify(v)) }

/** Seed demo 数据 —— 仅首次（空数据时）注入 */
function seedIfEmpty() {
  // 券
  const _couponsLS = readLS<any>(LS.coupons); if (_couponsLS.length === 0 || !_couponsLS[0]?.name) {
    writeLS(LS.coupons, [
      { id: 'CP-001', name: '中秋满减券 30', type: '满减券', value: 30, minSpend: 299, storeScope: '全部门店', status: '可用' },
      { id: 'CP-002', name: '月饼礼盒抵扣券 50', type: '无门槛券', value: 50, storeScope: '全部门店', status: '可用' },
      { id: 'CP-003', name: '停车免费券 4小时', type: '停车券', value: 4, storeScope: '全部门店', status: '可用' },
      { id: 'CP-004', name: '瑞幸咖啡买一送一', type: '折扣券', value: 50, storeScope: '洋湖水街-瑞幸咖啡', status: '可用' },
      { id: 'CP-005', name: '罗森满50减10', type: '满减券', value: 10, minSpend: 50, storeScope: '洋湖水街-罗森', status: '可用' },
    ])
  }

  // 活动（默认全部审核通过，让二维码生成页能直接选）
  if (readLS<ActivityItem>(LS.activities).length === 0) {
    writeLS(LS.activities, [
      { id: 'QA-001', name: '中秋月圆·扫码领券', type: 'scan_coupon', store: '全部门店', status: '审核通过',
        couponIds: ['CP-001', 'CP-002'], couponNames: ['中秋满减券 30', '月饼礼盒抵扣券 50'],
        refreshSeconds: 30, maxPerPhone: 1, antiForward: true,
        createTime: '2026-09-10 09:00:00', auditTime: '2026-09-10 10:30:00', auditOpinion: '活动设置合理' },
      { id: 'QA-002', name: '洋湖水街·停车券快领', type: 'scan_coupon', store: '洋湖水街', status: '审核通过',
        couponIds: ['CP-003'], couponNames: ['停车免费券 4小时'],
        refreshSeconds: 30, maxPerPhone: 2, antiForward: true,
        createTime: '2026-09-10 14:00:00', auditTime: '2026-09-10 15:20:00', auditOpinion: '同意上线' },
      { id: 'QA-003', name: '瑞幸·会员码专属', type: 'member_code', store: '洋湖水街-瑞幸咖啡', status: '审核通过',
        couponIds: ['CP-004'], couponNames: ['瑞幸咖啡买一送一'],
        refreshSeconds: 60, maxPerPhone: 1, antiForward: false,
        createTime: '2026-09-10 15:00:00', auditTime: '2026-09-10 16:00:00', auditOpinion: '老带新活动设置合理' },
    ])
  }

  // 领券记录（历史 seed，让领券记录页打开就有数据）
  if (readLS<ReceiveRecord>(LS.receives).length === 0) {
    const stores = ['全部门店', '洋湖水街', '洋湖水街-瑞幸咖啡']
    const coupons = [['中秋满减券 30', 'CP-001'], ['月饼礼盒抵扣券 50', 'CP-002'], ['停车免费券 4小时', 'CP-003'], ['瑞幸咖啡买一送一', 'CP-004']]
    const activities = [['QA-001', '中秋月圆·扫码领券'], ['QA-002', '洋湖水街·停车券快领'], ['QA-003', '瑞幸·会员码专属']]
    const phones = ['138****1234', '139****5678', '136****9999', '135****0011', '137****2233', '186****4455', '187****6677', '188****8899', '159****0101', '158****0202', '157****0303', '156****0404', '155****0505', '150****0606', '131****0707']
    const list: ReceiveRecord[] = []
    for (let i = 0; i < 27; i++) {
      const cIdx = i % coupons.length
      const aIdx = i % activities.length
      const hoursAgo = Math.floor(Math.random() * 72)
      const d = new Date(Date.now() - hoursAgo * 3600_000)
      const p = (n: number) => String(n).padStart(2, '0')
      list.push({
        id: genId('RCV'),
        phone: phones[i % phones.length],
        activityId: activities[aIdx][0],
        activityName: activities[aIdx][1],
        couponId: coupons[cIdx][1],
        couponName: coupons[cIdx][0],
        storeName: stores[aIdx],
        sourceType: activities[aIdx][0] === 'QA-003' ? 'member_code' : 'scan_coupon',
        receiveTime: `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:00`,
        status: Math.random() > 0.3 ? '已核销' : '已领取',
      })
    }
    list.sort((a, b) => b.receiveTime.localeCompare(a.receiveTime))
    // 给已核销的补全核销字段（让核销页 seed 出来就有真实核销记录）
    const nowStr = now()
    list.forEach((r, idx) => {
      if (r.status === '已核销') {
        r.verifyCode = 'VH' + nowStr.slice(0, 10).replace(/-/g, '') + String(1000 + idx)
        const receiveDate = new Date(r.receiveTime.replace(' ', 'T'))
        const verifyDate = new Date(receiveDate.getTime() + Math.random() * 3 * 3600_000 + 10 * 60_000)
        r.verifyTime = verifyDate.toISOString().slice(0, 19).replace('T', ' ')
        r.verifyBy = ['管理员', '核销员-张姐', '核销员-李哥'][idx % 3]
        r.verifyStore = stores[idx % stores.length]
      }
    })
    writeLS(LS.receives, list)
  }

  // 会员码（历史 seed）
  if (readLS<MemberCode>(LS.memberCodes).length === 0) {
    const phones = ['13812341234', '13987654321']
    const mc: MemberCode[] = phones.map((p, i) => ({
      memberCode: 'HW' + p.slice(-6) + (i + 1),
      phone: p,
      memberUrl: `https://hw.hw.com/member/${'HW' + p.slice(-6) + (i + 1)}`,
      createTime: now(),
    }))
    writeLS(LS.memberCodes, mc)
  }

  // ---- 门店导览配置 seed ----
  const _guideLS = readLS<GuideConfigGroup>(LS.guideConfigs)
  if (_guideLS.length === 0) {
    const stores: Record<string, string[]> = {
      kaide: ['kd-010', 'kd-005', 'kd-003', 'kd-002', 'kd-008', 'kd-004', 'kd-001', 'kd-006', 'kd-007', 'kd-009'],
      bixiang: ['bx-001', 'bx-002', 'bx-003', 'bx-004', 'bx-006', 'bx-005', 'bx-007', 'bx-008', 'bx-009', 'bx-010'],
    }
    const names: Record<string, string> = { kaide: '洋湖水街', bixiang: '天心阁古玩城' }
    const gcfg: GuideConfigGroup[] = Object.entries(stores).map(([cid, sids]) => ({
      commercialId: cid,
      commercialName: names[cid],
      stores: sids.map((sid, i) => ({
        storeId: sid, visible: true, sort: i + 1,
        isBanner: (cid === 'kaide' && sid === 'kd-010') || (cid === 'bixiang' && sid === 'bx-001'),
      })),
    }))
    writeLS(LS.guideConfigs, gcfg)
  }
}

// ============================================
export const useMockServerStore = defineStore('mockServer', () => {
  // ---- state ----
  const activities = ref<ActivityItem[]>(readLS<ActivityItem>(LS.activities))
  const coupons = ref<CouponItem[]>(readLS<CouponItem>(LS.coupons))
  const tokens = ref<QRCodeToken[]>(readLS<QRCodeToken>(LS.tokens))
  const receives = ref<ReceiveRecord[]>(readLS<ReceiveRecord>(LS.receives))
  const memberCodes = ref<MemberCode[]>(readLS<MemberCode>(LS.memberCodes))
  const guideConfigs = ref<GuideConfigGroup[]>(readLS<GuideConfigGroup>(LS.guideConfigs))

  // ---- 持久化 ----
  watch(activities, v => writeLS(LS.activities, v), { deep: true })
  watch(coupons, v => writeLS(LS.coupons, v), { deep: true })
  watch(tokens, v => writeLS(LS.tokens, v), { deep: true })
  watch(receives, v => writeLS(LS.receives, v), { deep: true })
  watch(memberCodes, v => writeLS(LS.memberCodes, v), { deep: true })
  watch(guideConfigs, v => writeLS(LS.guideConfigs, v), { deep: true })

  // ---- 首次注入 ----
  seedIfEmpty()

  // ---- getters ----
  const stats = computed(() => ({
    activeTokenCount: tokens.value.filter(t => !t.invalidated && t.expireAt > Date.now()).length,
    usedTokenCount: tokens.value.filter(t => t.invalidated || t.expireAt <= Date.now()).length,
    totalReceiveCount: receives.value.length,
  }))

  const passedActivities = computed(() =>
    activities.value.filter(a => a.status === '审核通过')
  )

  // ===== actions =====

  /** GET /v1/qrcode/activities */
  function getActivities(): ActivityItem[] {
    return activities.value
  }

  /** GET /v1/qrcode/coupons */
  function getCoupons(): CouponItem[] {
    return coupons.value
  }

  /** GET /v1/qrcode/stats */
  function getStats() {
    return stats.value
  }

  /** POST /v1/qrcode/generate —— 生成二维码 token */
  function generateQRToken(payload: {
    activityId: string
    couponIds: string[]
    couponNames: string[]
    storeId?: string
    storeName: string
    refreshSeconds: number
    maxPerPhone: number
    sourceType: 'scan_coupon' | 'member_code'
  }): QRCodeToken {
    const token: QRCodeToken = {
      token: genId('QR'),
      activityId: payload.activityId,
      activityName: payload.activityName || activities.value.find(a => a.id === payload.activityId)?.name || '',
      couponIds: payload.couponIds,
      couponNames: payload.couponNames,
      storeName: payload.storeName,
      sourceType: payload.sourceType,
      expireAt: Date.now() + payload.refreshSeconds * 1000,
      refreshSeconds: payload.refreshSeconds,
      maxPerPhone: payload.maxPerPhone,
      createTime: now(),
    }
    tokens.value.unshift(token)
    return token
  }

  /** POST /v1/qrcode/refresh */
  function refreshQRToken(token: string): QRCodeToken | null {
    const t = tokens.value.find(x => x.token === token)
    if (!t) return null
    t.expireAt = Date.now() + t.refreshSeconds * 1000
    t.invalidated = false
    return t
  }

  /** POST /v1/qrcode/invalidate */
  function invalidateQRToken(token: string): boolean {
    const t = tokens.value.find(x => x.token === token)
    if (!t) return false
    t.invalidated = true
    return true
  }

  /** GET /v1/qrcode/tokens —— 获取全部二维码生成记录（支持过滤） */
  function getTokens(filter?: {
    keyword?: string; activityId?: string; sourceType?: string;
    storeName?: string; status?: 'active' | 'expired' | 'invalid';
    createStart?: string; createEnd?: string;
  }): QRCodeToken[] {
    let list = [...tokens.value]
    if (filter?.keyword) {
      const kw = filter.keyword.toLowerCase()
      list = list.filter(t =>
        t.token.toLowerCase().includes(kw) ||
        t.activityName.toLowerCase().includes(kw) ||
        t.storeName.toLowerCase().includes(kw)
      )
    }
    if (filter?.activityId) list = list.filter(t => t.activityId === filter.activityId)
    if (filter?.sourceType) list = list.filter(t => t.sourceType === filter.sourceType)
    if (filter?.storeName) list = list.filter(t => t.storeName.includes(filter.storeName!))
    if (filter?.status) {
      const now = Date.now()
      if (filter.status === 'active') list = list.filter(t => !t.invalidated && t.expireAt > now)
      if (filter.status === 'expired') list = list.filter(t => !t.invalidated && t.expireAt <= now)
      if (filter.status === 'invalid') list = list.filter(t => t.invalidated)
    }
    if (filter?.createStart || filter?.createEnd) {
      list = list.filter(t => {
        const ts = new Date(t.createTime).getTime()
        if (filter!.createStart && ts < new Date(filter!.createStart).getTime()) return false
        if (filter!.createEnd && ts > new Date(filter!.createEnd).getTime() + 86400000) return false
        return true
      })
    }
    return list
  }

  /** DELETE /v1/qrcode/token/:token */
  function deleteToken(token: string): boolean {
    const idx = tokens.value.findIndex(x => x.token === token)
    if (idx < 0) return false
    tokens.value.splice(idx, 1)
    return true
  }

  /** GET /v1/qrcode/tokens/stats —— 生成记录统计（用于列表页顶部看板） */
  function getTokenStats() {
    const now = Date.now()
    const total = tokens.value.length
    const active = tokens.value.filter(t => !t.invalidated && t.expireAt > now).length
    const expired = tokens.value.filter(t => !t.invalidated && t.expireAt <= now).length
    const invalid = tokens.value.filter(t => t.invalidated).length
    // 领取人数（从 receives 按 token 关联）
    const allReceives = receives.value
    const receiveByToken: Record<string, number> = {}
    allReceives.forEach(r => { if (r.token) receiveByToken[r.token] = (receiveByToken[r.token] || 0) + 1 })
    const totalReceives = Object.values(receiveByToken).reduce((a, b) => a + b, 0)
    // 今日生成
    const today = new Date().toISOString().slice(0, 10)
    const todayNew = tokens.value.filter(t => t.createTime.startsWith(today)).length
    // 今日领取
    const todayReceives = allReceives.filter(r => r.receiveAt?.startsWith(today)).length
    return { total, active, expired, invalid, totalReceives, todayNew, todayReceives, receiveByToken }
  }

  /** POST /v1/qrcode/create-activity */
  function createActivity(payload: Omit<ActivityItem, 'id' | 'createTime' | 'status'>): ActivityItem {
    const a: ActivityItem = {
      ...payload,
      id: genId('QA'),
      status: '待审核',
      createTime: now(),
    }
    activities.value.unshift(a)
    return a
  }

  /** GET /v1/qrcode/receives —— 全部领券记录 */
  function getReceives(): ReceiveRecord[] {
    return receives.value
  }

  /** 按活动 ID 过滤领券记录 */
  function getReceivesByActivity(activityId: string): ReceiveRecord[] {
    return receives.value.filter(r => r.activityId === activityId)
  }

  /** POST /v1/qrcode/receive —— 模拟扫码领券（内部用） */
  function addReceive(payload: Omit<ReceiveRecord, 'id' | 'receiveTime' | 'status'>): ReceiveRecord {
    const r: ReceiveRecord = {
      ...payload,
      id: genId('RCV'),
      receiveTime: now(),
      status: '已领取',
    }
    receives.value.unshift(r)
    return r
  }

  /** GET /v1/member/code/{phone} —— 会员码查询（没查到就创建） */
  function getMemberCode(phone: string): MemberCode {
    let m = memberCodes.value.find(x => x.phone === phone)
    if (!m) {
      m = {
        memberCode: 'HW' + phone.slice(-8),
        phone,
        memberUrl: `https://hw.hw.com/member/HW${phone.slice(-8)}`,
        createTime: now(),
      }
      memberCodes.value.unshift(m)
    }
    return m
  }

  /** GET /v1/member/receives/{phone} —— 通过该会员码的领取记录 */
  function getMemberReceives(phone: string): ReceiveRecord[] {
    const code = memberCodes.value.find(x => x.phone === phone)?.memberCode
    if (!code) return []
    return receives.value.filter(r => r.memberCode === code || r.phone === phone)
  }

  // ---- 券核销 ----
  /** GET /v1/verify/by-phone —— 按手机号查会员的券（默认未核销排最前） */
  function getReceivesByPhone(phone: string): ReceiveRecord[] {
    if (!phone) return []
    const list = receives.value.filter(r => r.phone.includes(phone))
    sortByStatus(list)
    return list
  }

  /** GET /v1/verify/by-code —— 按核销码精确查单张券 */
  function getReceiveByVerifyCode(code: string): ReceiveRecord | null {
    if (!code) return null
    return receives.value.find(r => r.verifyCode === code) || null
  }

  /** GET /v1/verify/by-token —— 按扫码 token 查（摄像头扫到的二维码里带 token） */
  function getReceivesByToken(token: string): ReceiveRecord[] {
    if (!token) return []
    const list = receives.value.filter(r => r.token?.includes(token))
    sortByStatus(list)
    return list
  }

  function sortByStatus(list: ReceiveRecord[]) {
    list.sort((a, b) => {
      if (a.status === '已领取' && b.status !== '已领取') return -1
      if (a.status !== '已领取' && b.status === '已领取') return 1
      return b.receiveTime.localeCompare(a.receiveTime)
    })
  }

  /** GET /v1/verify/pending —— 查所有「已领取」状态的券（可核销） */
  function getPendingReceives(): ReceiveRecord[] {
    return receives.value.filter(r => r.status === '已领取')
  }

  /** POST /v1/verify/receive —— 执行核销 */
  function verifyReceive(id: string, operator: string): ReceiveRecord | { error: string } {
    const r = receives.value.find(x => x.id === id)
    if (!r) return { error: '券不存在' }
    if (r.status === '已核销') return { error: '这张券已核销，不能重复操作' }
    if (r.status === '已过期') return { error: '这张券已过期，无法核销' }
    // 有效期校验（如果有明确过期时间字段的话，当前 ReceiveRecord 没有，跳过）
    r.status = '已核销'
    r.verifyCode = 'VH' + now().slice(0, 10).replace(/-/g, '') + String(100000 + receives.value.indexOf(r)).padStart(3, '0')
    r.verifyTime = now()
    r.verifyBy = operator
    return r
  }

  /** GET /v1/verify/stats —— 今日核销统计（核销页顶部看板用） */
  function getVerifyStats() {
    const today = now().slice(0, 10)
    const allVerified = receives.value.filter(r => r.status === '已核销')
    const todayVerified = receives.value.filter(r => r.verifyTime?.startsWith(today))
    const pending = receives.value.filter(r => r.status === '已领取')
    return {
      totalVerified: allVerified.length,
      todayVerified: todayVerified.length,
      pending: pending.length,
      totalReceives: receives.value.length,
      byOperator: aggregate(todayVerified, 'verifyBy'),
      byStore: aggregate(todayVerified, 'verifyStore'),
    }
  }

  function aggregate<T extends Record<string, any>>(list: T[], key: string): Record<string, number> {
    const map: Record<string, number> = {}
    list.forEach(x => {
      const k = x[key] as string
      if (k) map[k] = (map[k] || 0) + 1
    })
    return map
  }

  // ---- 门店导览配置 ----
  /** 获取某个商业体的导览配置 */
  function getGuideConfig(commercialId: string): GuideConfigGroup | undefined {
    return guideConfigs.value.find(g => g.commercialId === commercialId)
  }
  /** 保存某个商业体的导览配置（整体替换触发 watch） */
  function saveGuideConfig(commercialId: string, stores: GuideStoreConfig[]) {
    const arr = [...guideConfigs.value]
    const idx = arr.findIndex(g => g.commercialId === commercialId)
    if (idx >= 0) {
      arr[idx] = { ...arr[idx], stores: JSON.parse(JSON.stringify(stores)) }
    } else {
      arr.push({ commercialId, commercialName: commercialId, stores: JSON.parse(JSON.stringify(stores)) })
    }
    guideConfigs.value = arr
  }

  /** 重置所有数据（调试用） */
  function resetAll() {
    activities.value = []
    coupons.value = []
    tokens.value = []
    receives.value = []
    memberCodes.value = []
    guideConfigs.value = []
  }

  /** 重新 seed（清数据 + 重新注入 demo） */
  function reseed() {
    resetAll()
    seedIfEmpty()
  }

  return {
    // state
    activities, coupons, tokens, receives, memberCodes, guideConfigs,
    // getters
    stats, passedActivities,
    // actions
    getActivities, getCoupons, getStats,
    generateQRToken, refreshQRToken, invalidateQRToken,
    getTokens, deleteToken, getTokenStats,
    createActivity,
    getReceives, getReceivesByActivity, addReceive,
    getMemberCode, getMemberReceives,
    // 券核销
    getReceivesByPhone, getReceiveByVerifyCode, getReceivesByToken,
    getPendingReceives, verifyReceive, getVerifyStats,
    getGuideConfig, saveGuideConfig,
    resetAll, reseed,
  }
})
