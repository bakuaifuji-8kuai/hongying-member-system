import axios, { AxiosError } from 'axios'

export const TOKEN_KEY = 'bapp-token'
export const USER_KEY = 'bapp-user'
const DEMO_LOGOUT_KEY = 'bapp-demo-logout'

const request = axios.create({
  baseURL: '/v1',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor — attach bearer token
request.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (token) {
      config.headers = config.headers || {}
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

// Response interceptor — unwrap { code, message, data }
request.interceptors.response.use(
  (response) => {
    const payload = response.data
    // Standard envelope: { code, message, data }
    if (payload && typeof payload === 'object' && 'data' in payload) {
      if (payload.code !== undefined && payload.code !== 200) {
        return Promise.reject(
          new Error(payload.message || '请求失败，请稍后重试'),
        )
      }
      return payload.data
    }
    return payload
  },
  (error: AxiosError<{ message?: string; code?: number }>) => {
    const status = error.response?.status
    const message =
      error.response?.data?.message || error.message || '网络异常，请稍后重试'

    // 401 — clear session and bounce to login（HashRouter 感知：路由在 # 后面）
    if (status === 401) {
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
      if (!window.location.hash.includes('/login')) {
        window.location.hash = '#/login'
      }
    }
    return Promise.reject(new Error(message))
  },
)

export interface LoginPayload {
  username: string
  password: string
}

export interface LoginResult {
  token: string
  userInfo: UserInfo
}

export interface UserInfo {
  id?: string | number
  username?: string
  name?: string
  shopId?: string | number
  shopName?: string
  role?: string
  avatar?: string
  [key: string]: unknown
}

/**
 * 商户登录（双轨）
 * 优先调 mock-server 真实登录接口 /v1/bapp/login（签发有效 JWT，bapp/* 数据接口 miniAuth 必需）；
 * mock-server 未启动/网络失败时回退本地模拟 token（仅 booth 免登录接口可用）。
 * 演示账号：haidilao / starbucks，密码 123456
 */
export async function login(payload: LoginPayload): Promise<LoginResult> {
  try {
    const d = await request.post<unknown, { token: string; userInfo: Record<string, any> }>(
      '/bapp/login',
      { username: payload.username, password: payload.password },
    )
    if (d?.token) {
      const userInfo: UserInfo = {
        id: d.userInfo?.id ?? 1,
        username: d.userInfo?.username ?? payload.username,
        name: d.userInfo?.name ?? payload.username,
        shopId: d.userInfo?.shopId ?? 1001,
        shopName: (d.userInfo?.name ?? '商户') + '旗舰店',
        role: 'merchant',
        avatar: '',
      }
      localStorage.setItem(TOKEN_KEY, d.token)
      localStorage.setItem(USER_KEY, JSON.stringify(userInfo))
      localStorage.removeItem(DEMO_LOGOUT_KEY)
      return { token: d.token, userInfo }
    }
  } catch (err) {
    const msg = (err as Error)?.message || ''
    // 账号密码错误直接抛给登录页提示，不做本地兜底
    if (msg.includes('账号或密码错误')) throw new Error(msg)
    // 其余（服务未启动/网络异常）→ 回退本地模拟
  }

  // 本地模拟登录（mock-server 未启动时的演示兜底）
  await new Promise((r) => setTimeout(r, 400)) // 模拟网络延迟

  if (payload.password !== '123456') {
    throw new Error('密码错误，演示密码为 123456')
  }

  const userInfo: UserInfo = {
    id: 1,
    username: payload.username,
    name: payload.username || '海迪商户',
    shopId: 1001,
    shopName: '海迪旗舰店',
    role: 'merchant',
    avatar: '',
  }

  const token = 'mock-token-' + Date.now()

  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(USER_KEY, JSON.stringify(userInfo))
  localStorage.removeItem(DEMO_LOGOUT_KEY)

  return { token, userInfo }
}

export function logout(): void {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
  // 标记主动退出：本次浏览器会话内不再自动演示登录（重新手动登录后解除）
  localStorage.setItem(DEMO_LOGOUT_KEY, '1')
}

/**
 * 演示模式自动登录：本地直接写入演示身份（海迪旗舰店），不发起网络请求。
 * 用于在线静态托管（GitHub Pages/COS）与本地演示免登录直达首页。
 */
export function demoLogin(): void {
  const userInfo: UserInfo = {
    id: 1,
    username: 'haidilao',
    name: '海迪商户',
    shopId: 1001,
    shopName: '海迪旗舰店',
    role: 'merchant',
    avatar: '',
  }
  localStorage.setItem(TOKEN_KEY, 'mock-token-' + Date.now())
  localStorage.setItem(USER_KEY, JSON.stringify(userInfo))
  localStorage.removeItem(DEMO_LOGOUT_KEY)
}

export function getUserInfo(): UserInfo | null {
  const raw = localStorage.getItem(USER_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as UserInfo
  } catch {
    return null
  }
}

export function isLoggedIn(): boolean {
  return !!localStorage.getItem(TOKEN_KEY)
}

export default request
