import axios, { type AxiosRequestConfig } from 'axios'

const TOKEN_KEY = 'capp-token'
const USER_KEY = 'capp-user'

export interface UserInfo {
  id: number
  phone: string
  name: string
  avatar: string
  level: string
  levelName: string
  points: number
  balance: number
  growthValue: number
  cardNo: string
}

export interface LoginResult {
  token: string
  tokenType: string
  expiresIn: number
  userInfo: UserInfo
}

const instance = axios.create({
  baseURL: '/v1',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor: attach bearer token
instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

// Response interceptor: extract res.data.data and handle auth errors
instance.interceptors.response.use(
  (response) => {
    const body = response.data
    if (body && typeof body === 'object' && 'code' in body) {
      if (body.code === 200) {
        return body.data
      }
      // Business error
      return Promise.reject(new Error(body.message || '请求失败'))
    }
    return body
  },
  (error) => {
    const status = error?.response?.status
    if (status === 401) {
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
      // Redirect to login if not already there
      if (!window.location.hash.includes('/login') && !window.location.pathname.includes('/login')) {
        window.location.href = '/login'
      }
    }
    const msg = error?.response?.data?.message || error.message || '网络异常'
    return Promise.reject(new Error(msg))
  },
)

// Typed wrapper: interceptors already unwrap res.data.data, so methods resolve to T directly.
interface Http {
  get<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T>
  post<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T>
  put<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T>
  delete<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T>
}

const http = instance as unknown as Http

const DEMO_LOGOUT_KEY = 'capp-demo-logout'

/**
 * 模拟登录（COS 静态托管，无真实后端）
 * 演示：验证码固定为 123456，任意手机号 + 123456 即可登录
 */
export async function login(phone: string, code: string): Promise<LoginResult> {
  await new Promise((r) => setTimeout(r, 400)) // 模拟网络延迟

  if (code !== '123456') {
    throw new Error('验证码错误，演示验证码为 123456')
  }

  const userInfo: UserInfo = {
    id: 888,
    phone: phone || '18888888887',
    name: '尊贵会员',
    avatar: '',
    level: 'D',
    levelName: '钻石会员',
    points: 45892,
    balance: 1280.5,
    growthValue: 8860,
    cardNo: 'VIP2024' + (phone || '18888888887').slice(-6),
  }

  const token = 'mock-token-' + Date.now()

  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(USER_KEY, JSON.stringify(userInfo))
  localStorage.removeItem(DEMO_LOGOUT_KEY)

  return {
    token,
    tokenType: 'Bearer',
    expiresIn: 86400,
    userInfo,
  }
}

export function saveAuth(token: string, userInfo: UserInfo) {
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(USER_KEY, JSON.stringify(userInfo))
  localStorage.removeItem(DEMO_LOGOUT_KEY)
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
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

export function logout() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
  // 标记主动退出：本次浏览器会话内不再自动演示登录（重新手动登录后解除）
  localStorage.setItem(DEMO_LOGOUT_KEY, '1')
}

/**
 * 演示模式自动登录：本地直接写入演示会员身份（尊贵会员），不发起网络请求。
 * 用于在线静态托管（GitHub Pages/COS）与本地演示免登录直达首页。
 */
export function demoLogin(): void {
  const userInfo: UserInfo = {
    id: 888,
    phone: '18888888887',
    name: '尊贵会员',
    avatar: '',
    level: 'D',
    levelName: '钻石会员',
    points: 45892,
    balance: 1280.5,
    growthValue: 8860,
    cardNo: 'VIP202488887',
  }
  localStorage.setItem(TOKEN_KEY, 'mock-token-' + Date.now())
  localStorage.setItem(USER_KEY, JSON.stringify(userInfo))
  localStorage.removeItem(DEMO_LOGOUT_KEY)
}

export default http
