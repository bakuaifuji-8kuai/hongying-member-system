/**
 * 泓盈后台 API 工具类 —— 双轨模式
 *
 * 【主通路】优先请求 mock-server（Vite 代理 /api → localhost:8080），
 *           使 admin / miniapp 共享同一份 defineModule 数据。
 * 【兜底通路】mock-server 未启动或请求失败时，回落到 localStorage fake。
 *
 * 数据持久化：mock-server 的 CRUD 会自动写入 mock-data.json（203KB+），
 * 下次启动自动恢复，跨 admin/miniapp 实时同步。
 */

const TOKEN_KEY = 'lw_admin_token'
const MOCK_VER = 'mock_v1'

/** mock-server 可达性缓存（首次请求探测，后续走缓存） */
let mockServerOk: boolean | null = null

/* ============ localStorage 持久化 ============ */

const LS_MEMBERS = 'lw_mock_members'
const LS_COUPON_TEMPLATES = 'lw_mock_coupon_templates'

function loadLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (raw) return JSON.parse(raw) as T
  } catch { /* ignore */ }
  localStorage.setItem(key, JSON.stringify(fallback))
  return fallback
}

function saveLS<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value))
}

/* ============ Mock 会员数据 ============ */

interface MockMember {
  id: number
  name: string
  wechatName: string
  phone: string
  cardNo: string
  level: string
  status: string           // 'enabled' | 'disabled'
  points: number
  becomeTime: string
  cardTime: string
  firstLoginTime: string
  gender: string
  birthday: string
  guide: string
  tags: string[]
  remark: string
  /** 注册来源-商业体ID（关联 org store，如 'org-kaide'） */
  commercialId?: string
  /** 注册来源-门店ID（关联 org store，选填；为空表示只定位到商业体） */
  storeId?: string
  /** 兼容历史纯文本注册来源，commercialId 为空时作兜底展示 */
  registerSource?: string
  mailProvince?: string
  mailCity?: string
  mailDistrict?: string
  mailDetail?: string
}

const DEFAULT_MEMBERS: MockMember[] = [
  { id: 1, name: '张伟', wechatName: 'zhangwei_888', phone: '188****7928', cardNo: 'M001', level: '黄金会员', status: 'enabled', points: 12580, becomeTime: '2025-12-15 10:30:00', cardTime: '2025-12-15 10:30:00', firstLoginTime: '2026-01-02 09:15:00', gender: '男', birthday: '1988-05-20', guide: '李雅', tags: ['高价值', '活跃'], remark: '泓盈老会员', commercialId: 'org-kaide', storeId: 'org-kaide-a-f1-02', registerSource: '洋湖水街旗舰店', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
  { id: 2, name: '李娜', wechatName: 'lina_2024', phone: '139****5678', cardNo: 'M002', level: '白银会员', status: 'enabled', points: 6820, becomeTime: '2026-01-08 14:20:00', cardTime: '2026-01-08 14:20:00', firstLoginTime: '2026-01-10 08:45:00', gender: '女', birthday: '1992-11-10', guide: '王芳', tags: ['家庭主妇'], remark: '', registerSource: '奥特莱斯', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
  { id: 3, name: '王芳', wechatName: 'wangfang_d', phone: '136****9012', cardNo: 'M003', level: '钻石会员', status: 'enabled', points: 35200, becomeTime: '2025-08-20 09:15:00', cardTime: '2025-08-20 09:15:00', firstLoginTime: '2025-09-01 10:00:00', gender: '女', birthday: '1985-03-15', guide: '刘强', tags: ['高价值', '活跃'], remark: '钻石VIP客户', commercialId: 'org-bixiang', storeId: 'org-bixiang-a-f1-01', registerSource: '天心阁古玩城', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
  { id: 4, name: '刘强', wechatName: 'liuqiang_dev', phone: '137****3456', cardNo: 'M004', level: '普通会员', status: 'enabled', points: 320, becomeTime: '2026-07-01 16:45:00', cardTime: '2026-07-01 16:45:00', firstLoginTime: '2026-07-01 16:50:00', gender: '男', birthday: '1998-09-25', guide: '-', tags: ['新会员'], remark: '刚注册', registerSource: '南郊生活广场', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
  { id: 5, name: '陈静', wechatName: 'chenjing_c', phone: '135****7890', cardNo: 'M005', level: '黄金会员', status: 'enabled', points: 9860, becomeTime: '2026-02-14 11:00:00', cardTime: '2026-02-14 11:00:00', firstLoginTime: '2026-02-15 14:20:00', gender: '女', birthday: '1990-07-08', guide: '张伟', tags: ['年轻白领'], remark: '情人节注册有礼', commercialId: 'org-kaide', storeId: 'org-kaide-b-f1-02', registerSource: '洋湖水街旗舰店', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
  { id: 6, name: '赵磊', wechatName: 'zhaolei_r', phone: '186****6789', cardNo: 'M006', level: '白银会员', status: 'enabled', points: 4150, becomeTime: '2026-04-22 13:30:00', cardTime: '2026-04-22 13:30:00', firstLoginTime: '2026-04-23 09:10:00', gender: '男', birthday: '1995-12-01', guide: '-', tags: ['消费潜力大'], remark: '', registerSource: '奥特莱斯', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
  { id: 7, name: '孙丽', wechatName: 'sunli_sr', phone: '159****0123', cardNo: 'M007', level: '钻石会员', status: 'disabled', points: 28900, becomeTime: '2025-06-10 08:45:00', cardTime: '2025-06-10 08:45:00', firstLoginTime: '2025-06-12 11:00:00', gender: '女', birthday: '1987-02-18', guide: '王芳', tags: ['沉睡'], remark: '已冻结，长期未消费', commercialId: 'org-bixiang', storeId: undefined, registerSource: '天心阁古玩城', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
  { id: 8, name: '周军', wechatName: 'zhoujun_gg', phone: '189****4567', cardNo: 'M008', level: '普通会员', status: 'enabled', points: 80, becomeTime: '2026-08-01 20:10:00', cardTime: '2026-08-01 20:10:00', firstLoginTime: '2026-08-02 08:30:00', gender: '男', birthday: '2000-10-22', guide: '-', tags: ['新会员'], remark: '', registerSource: '南郊生活广场', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
  { id: 9, name: '吴敏', wechatName: 'wumin_wm', phone: '133****8901', cardNo: 'M009', level: '黄金会员', status: 'enabled', points: 15600, becomeTime: '2025-11-05 15:25:00', cardTime: '2025-11-05 15:25:00', firstLoginTime: '2025-11-06 10:15:00', gender: '女', birthday: '1991-04-30', guide: '陈静', tags: ['高价值', '活跃'], remark: '', commercialId: 'org-kaide', storeId: 'org-kaide-a-f2-01', registerSource: '洋湖水街旗舰店', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
  { id: 10, name: '郑涛', wechatName: 'zhengtao_zt', phone: '158****2345', cardNo: 'M010', level: '白银会员', status: 'enabled', points: 5430, becomeTime: '2026-03-18 12:00:00', cardTime: '2026-03-18 12:00:00', firstLoginTime: '2026-03-19 09:05:00', gender: '男', birthday: '1993-06-14', guide: '-', tags: [], remark: '', registerSource: '奥特莱斯', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
  { id: 11, name: '黄莉', wechatName: 'huangli_hl', phone: '177****6677', cardNo: 'M011', level: '黄金会员', status: 'enabled', points: 11200, becomeTime: '2026-01-20 10:30:00', cardTime: '2026-01-20 10:30:00', firstLoginTime: '2026-01-22 15:20:00', gender: '女', birthday: '1989-08-05', guide: '李娜', tags: ['活跃'], remark: '高活跃会员', commercialId: 'org-bixiang', storeId: undefined, registerSource: '天心阁古玩城', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
  { id: 12, name: '刘洋', wechatName: 'liuyang_ly', phone: '152****3344', cardNo: 'M012', level: '普通会员', status: 'enabled', points: 560, becomeTime: '2026-06-15 09:15:00', cardTime: '2026-06-15 09:15:00', firstLoginTime: '2026-06-16 11:00:00', gender: '男', birthday: '1997-01-30', guide: '-', tags: ['新会员'], remark: '', registerSource: '南郊生活广场', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
]

/* ============ Mock 结算实体等（用于 settlement 页面） ============ */

const DEFAULT_ENTITIES = [
  { id: 1, name: '洋湖水街', type: '商业体', status: 'active', createdAt: '2025-01-01 00:00:00' },
  { id: 2, name: '天心阁古玩城', type: '商业体', status: 'active', createdAt: '2025-06-01 00:00:00' },
  { id: 3, name: '瑞幸咖啡', type: '商户', entityId: 1, status: 'active', createdAt: '2025-03-15 00:00:00' },
  { id: 4, name: '麦当劳', type: '商户', entityId: 1, status: 'active', createdAt: '2025-04-10 00:00:00' },
]

/* ============ Mock 请求分发 ============ */

async function mockDispatch(url: string, method: string, body?: any): Promise<any> {
  // --- 认证 ---
  if (url === '/v1/auth/login') {
    localStorage.setItem(TOKEN_KEY, 'mock_admin_token')
    return { code: 200, message: 'ok', data: { token: 'mock_admin_token' } }
  }

  // --- 会员列表 GET /v1/member/list ---
  if (url === '/v1/member/list' && method === 'GET') {
    const members: MockMember[] = loadLS(LS_MEMBERS, DEFAULT_MEMBERS)
    // 简易服务端筛选（前端也做了前端过滤，这里返回全量即可）
    return { code: 200, data: { list: members, total: members.length } }
  }

  // --- 新建会员 POST /v1/member/list ---
  if (url === '/v1/member/list' && method === 'POST') {
    const members: MockMember[] = loadLS(LS_MEMBERS, DEFAULT_MEMBERS)
    const payload = body || {}
    const newId = Math.max(0, ...members.map(m => m.id)) + 1
    const newMember: MockMember = {
      id: newId,
      name: payload.name || '',
      wechatName: payload.wechatName || '',
      phone: payload.phone || '',
      cardNo: payload.cardNo || `M${String(newId).padStart(3, '0')}`,
      level: payload.level || '普通会员',
      status: payload.status === 'disabled' ? 'disabled' : 'enabled',
      points: payload.points ?? 0,
      becomeTime: payload.becomeTime || new Date().toISOString().replace('T', ' ').slice(0, 19),
      cardTime: payload.cardTime || new Date().toISOString().replace('T', ' ').slice(0, 19),
      firstLoginTime: payload.firstLoginTime || new Date().toISOString().replace('T', ' ').slice(0, 19),
      gender: payload.gender || '男',
      birthday: payload.birthday || '',
      guide: payload.guide || '',
      tags: payload.tags || [],
      remark: payload.remark || '',
    }
    members.push(newMember)
    saveLS(LS_MEMBERS, members)
    return { code: 200, data: { id: newId } }
  }

  // --- 更新会员 PUT /v1/member/list/:id ---
  const matchUpdate = url.match(/^\/v1\/member\/list\/(\d+)$/)
  if (matchUpdate && method === 'PUT') {
    const targetId = Number(matchUpdate[1])
    const members: MockMember[] = loadLS(LS_MEMBERS, DEFAULT_MEMBERS)
    const idx = members.findIndex(m => m.id === targetId)
    if (idx === -1) return { code: 404, message: '会员不存在' }
    const payload = body || {}
    if (payload.status !== undefined) {
      // 状态变更专用
      members[idx].status = payload.status
    } else {
      Object.assign(members[idx], payload)
    }
    saveLS(LS_MEMBERS, members)
    return { code: 200, data: {} }
  }

  // --- 删除会员 DELETE /v1/member/list/:id ---
  const matchDelete = url.match(/^\/v1\/member\/list\/(\d+)$/)
  if (matchDelete && method === 'DELETE') {
    const targetId = Number(matchDelete[1])
    const members: MockMember[] = loadLS(LS_MEMBERS, DEFAULT_MEMBERS)
    saveLS(LS_MEMBERS, members.filter(m => m.id !== targetId))
    return { code: 200, data: {} }
  }

  // --- 优惠券模板 GET /v1/coupon/templates ---
  if (url === '/v1/coupon/templates' && method === 'GET') {
    const templates = loadLS(LS_COUPON_TEMPLATES, [
      { id: 'CT001', name: '满200减20券', type: '满减券', threshold: 200, value: 20, scope: '全品类' },
      { id: 'CT002', name: '50元无门槛券', type: '无门槛券', threshold: 0, value: 50, scope: '全品类' },
      { id: 'CT003', name: '百货满500减80券', type: '满减券', threshold: 500, value: 80, scope: '百货品类' },
      { id: 'CT004', name: '超市9折券', type: '折扣券', threshold: 0, value: 90, scope: '超市品类' },
      { id: 'CT005', name: '20元停车券', type: '停车券', threshold: 0, value: 20, scope: '停车服务' },
    ])
    return { code: 200, data: templates }
  }

  // --- 结算实体 GET /v1/settlement/entities ---
  if (url === '/v1/settlement/entities' && method === 'GET') {
    return { code: 200, data: DEFAULT_ENTITIES }
  }

  // --- 结算用户 ---
  if (url === '/v1/settlement/entity-users' && method === 'GET') {
    return { code: 200, data: [] }
  }

  // --- 积分调整 ---
  if (url === '/v1/settlement/points-adjust' && method === 'POST') {
    return { code: 200, data: { id: Date.now() } }
  }

  // --- 手动生成积分账单 ---
  if (url === '/v1/settlement/points-bills/manual-generate' && method === 'POST') {
    return { code: 200, data: { id: Date.now() } }
  }

  // --- 钱包账户 ---
  if (url === '/v1/wallet/accounts' && method === 'GET') {
    return { code: 200, data: { list: [], total: 0 } }
  }

  // --- 其它未知 endpoint，兜底返回空 ---
  console.warn('[Mock API] 未匹配的 endpoint:', method, url)
  return { code: 200, data: null }
}

/* ============ 对外 API ============ */

function getToken(): string {
  return localStorage.getItem(TOKEN_KEY) || ''
}

function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token)
}

function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY)
}

/** 获取 token，优先已有缓存 */
async function ensureToken(realLogin = false): Promise<string> {
  let token = getToken()
  if (token) return token

  if (realLogin) {
    // 尝试真实 mock-server 登录
    try {
      const resp = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'admin', password: 'admin' }),
      })
      const data = await resp.json()
      if (data?.data?.token) {
        token = data.data.token
        setToken(token)
        mockServerOk = true
        return token
      }
    } catch { /* mock-server 未启动，fallback */ }
  }

  // fallback：本地 mock
  const res = await mockDispatch('/v1/auth/login', 'POST')
  token = res?.data?.token || 'mock_admin_token'
  setToken(token)
  return token
}

interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}

/** 通用请求方法（优先 mock-server，兜底 localStorage） */
async function request<T = any>(
  url: string,
  options: RequestInit = {},
): Promise<T> {
  const method = (options.method || 'GET').toUpperCase()

  // --- 1. 先尝试 mock-server ---
  if (mockServerOk !== false) {
    try {
      const token = await ensureToken(true) // 尝试真实登录
      const fetchUrl = `/api${url}`
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      }
      if (token) headers['Authorization'] = `Bearer ${token}`

      const resp = await fetch(fetchUrl, {
        method,
        headers,
        body: options.body || undefined,
        signal: AbortSignal.timeout?.(3000), // 3s 超时（mock-server 未启动时快速 fallback）
      })

      const data = await resp.json()

      // 登录接口特殊处理：拿到 token 就存起来
      if (url === '/v1/auth/login' && data?.data?.token) {
        setToken(data.data.token)
        mockServerOk = true
        return data.data as T
      }

      // mock-server 正常响应
      if (resp.ok && data?.code === 200) {
        mockServerOk = true
        return data.data as T
      }

      // 401：token 过期，清除后重试一次
      if (resp.status === 401 && token) {
        clearToken()
        const newToken = await ensureToken(true)
        if (newToken) {
          headers['Authorization'] = `Bearer ${newToken}`
          const resp2 = await fetch(fetchUrl, {
            method, headers, body: options.body || undefined,
          })
          const data2 = await resp2.json()
          if (resp2.ok && data2?.code === 200) return data2.data as T
        }
      }

      // 404 或其他错误：这个 URL 在 mock-server 没定义，回落到 local mock
      console.warn(`[api] mock-server ${method} ${url} 返回 ${resp.status}，回落到 local mock`)
    } catch (err: any) {
      // 网络错误或超时 → mock-server 没启动，fallback
      if (mockServerOk !== null) {
        // 之前标记为 OK 现在挂了，记录一下
        console.warn('[api] mock-server 断开，切换到 local mock')
      }
      mockServerOk = false
    }
  }

  // --- 2. 兜底：local mockDispatch ---
  await ensureToken()
  let body: any = undefined
  if (options.body) {
    try { body = JSON.parse(String(options.body)) } catch { body = undefined }
  }
  const res: ApiResponse<T> = await mockDispatch(url, method, body)
  if (res.code !== 200) {
    throw new Error(res.message || `请求失败(${res.code})`)
  }
  return res.data
}

export const api = {
  get<T = any>(url: string): Promise<T> {
    return request<T>(url, { method: 'GET' })
  },
  post<T = any>(url: string, body?: any): Promise<T> {
    return request<T>(url, { method: 'POST', body: body ? JSON.stringify(body) : undefined })
  },
  put<T = any>(url: string, body?: any): Promise<T> {
    return request<T>(url, { method: 'PUT', body: body ? JSON.stringify(body) : undefined })
  },
  delete<T = any>(url: string): Promise<T> {
    return request<T>(url, { method: 'DELETE' })
  },
}

export default api
