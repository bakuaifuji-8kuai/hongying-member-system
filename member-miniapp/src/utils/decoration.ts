/**
 * 装修数据读取工具
 *
 * 数据来源优先级：
 *   1. mock-server（跨端共享，PC 后台装修器发布时同步到 JSON 文件持久化）
 *   2. localStorage（同源直接读，或 seedIfEmpty 种子数据兜底）
 *
 * 使用场景：积分商城页面、会员首页、店铺页面等需要展示后台装修内容的小程序页面
 */
import { orgTreeSeed } from './orgSeed'

export interface DecorationComponent {
  id: string
  type: string
  props: Record<string, any>
}

export interface DecorationPage {
  id: number | string
  name: string
  status?: string
  components: DecorationComponent[]
  [key: string]: any
}

// localStorage key，和 admin 端保持一致
const STORAGE_KEYS: Record<string, string> = {
  pointMall: 'point_mall_decorations',        // 积分商城装修
  mall: 'hw_miniapp_pages_v2',                 // 商城首页装修（pageData.ts PAGE_TYPE mall）
  store: 'mall_decorations',                   // 店铺装修
  member: 'member_page_decorations',           // "我的"页面装修
}

/**
 * 从 localStorage 拿已发布装修页面列表
 */
function readFromLocal(key: string): DecorationPage[] {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) return parsed as DecorationPage[]
    return []
  } catch {
    return []
  }
}

/** 同步读 mock-server（跨端共享已发布装修）；biz 用于多商业体分桶 */
function readFromServerSync(pageType: string, biz?: string): DecorationPage | null {
  try {
    const xhr = new XMLHttpRequest()
    let url = '/v1/decoration/render?pageType=' + encodeURIComponent(pageType)
    if (biz) url += '&biz=' + encodeURIComponent(biz)
    xhr.open('GET', url, false)
    xhr.send(null)
    if (xhr.status !== 200) return null
    const resp = JSON.parse(xhr.responseText)
    const data = resp?.data
    if (!data || !data.components || !Array.isArray(data.components)) return null
    return {
      id: pageType + '_server',
      name: data.name || (pageType === 'pointMall' ? '积分商城首页' : '商城首页'),
      status: '已发布',
      isDefault: true,
      components: data.components,
    }
  } catch {
    return null
  }
}

/** 从已发布装修页面里挑一条：isDefault 优先 → 任一已发布 */
function pickPublished(list: DecorationPage[]): DecorationPage | null {
  const isPub = (p: DecorationPage) => {
    const s = String(p.status || '')
    return s.includes('发布') || s === 'published'
  }
  let page = list.find((p) => isPub(p) && p.isDefault === true)
  if (!page) page = list.find((p) => isPub(p))
  return page || null
}

/**
 * 找"已发布"的装修页面
 * 数据源优先级：mock-server（跨端共享）> localStorage（同源兜底）
 * @param biz 商业体名（多商业体首页按 biz 过滤；无匹配时回退全局默认首页）
 */
export function getPublishedPage(pageType: keyof typeof STORAGE_KEYS, biz?: string): DecorationPage | null {
  // 1️⃣ 优先读 mock-server（PC 后台装修器发布后自动同步）
  const fromServer = readFromServerSync(pageType, biz)
  if (fromServer && fromServer.components.length) return fromServer

  // 2️⃣ fallback 读本地 localStorage
  const key = STORAGE_KEYS[pageType]
  const list = readFromLocal(key)
  if (!list.length) return null

  // 指定商业体：先在该商业体的页面里挑
  if (biz) {
    const scoped = list.filter((p) => String(p.biz || '') === biz)
    const page = pickPublished(scoped)
    if (page) return page
  }
  // 回退：全局默认首页（无 biz 匹配时）
  return pickPublished(list)
}

/* ===================== 多商业体：当前商业体 ===================== */

/** 当前商业体 localStorage key（存商业体名，如"洋湖水街"） */
export const CURRENT_COMPLEX_KEY = 'hw_current_complex'

/** 读当前商业体名（空串 = 未选择，走默认首页） */
export function getCurrentComplex(): string {
  try {
    return localStorage.getItem(CURRENT_COMPLEX_KEY) || ''
  } catch {
    return ''
  }
}

/** 写当前商业体名（调用方需自行触发首页刷新） */
export function setCurrentComplex(name: string): void {
  try {
    localStorage.setItem(CURRENT_COMPLEX_KEY, name)
  } catch { /* ignore */ }
}

export interface ComplexOption {
  /** 商业体名（装修页 biz 字段值），如"洋湖水街" */
  name: string
  /** 定位条展示名（含城市前缀），如"长沙洋湖水街" */
  label: string
}

/**
 * 商业体列表（orgTree commercial 节点 → 下拉/弹层选项）
 * 优先读 localStorage['hw_org_tree_v1']（decorSeed 注入），兜底用 orgSeed 静态种子
 */
export function getComplexList(): ComplexOption[] {
  let commercials: any[] = []
  try {
    const raw = localStorage.getItem('hw_org_tree_v1')
    if (raw) {
      const tree = JSON.parse(raw)
      if (Array.isArray(tree)) commercials = tree.filter((n: any) => n?.type === 'commercial')
    }
  } catch { /* ignore */ }
  if (!commercials.length) {
    commercials = (orgTreeSeed || []).filter((n) => n.type === 'commercial')
  }
  return commercials.map((n: any) => {
    const name = String(n.label || '').replace(/商业体$/, '')
    const city = String(n.city || '')
    return { name, label: city ? city + name : name }
  })
}

/**
 * 从已发布装修页面中提取特定类型组件，方便小程序页面按区块渲染
 */
export function extractComponents(page: DecorationPage | null, type?: string): DecorationComponent[] {
  if (!page || !Array.isArray(page.components)) return []
  if (!type) return page.components
  return page.components.filter((c) => c.type === type)
}
