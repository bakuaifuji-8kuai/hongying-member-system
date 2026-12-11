/**
 * 装修数据持久化工具（pageData.ts）
 * 统一管理后台 4 类装修数据的保存 / 发布 / 读取：
 *  1. mall          - 小程序装修（商城页面：首页/商业体子页面/固定Tab页面）
 *  2. pointMall     - 积分商城装修
 *  3. shopDecorate  - 门店装修
 *  4. storeDecorate - 门店装修（小程序端）
 *
 * 数据全部保存在 localStorage（COS 纯静态托管演示原型，前后台同源互通）
 */

import { getDb, onDbChange } from './localDb'

export type DecoratePageType = 'home' | 'subpage' | 'tab' | 'pointMall' | 'store'

export interface DecorateComponent {
  id: string
  type: string
  title?: string
  props?: Record<string, any>
  children?: DecorateComponent[]
}

export interface DecoratePage {
  id: string
  /** 页面名称 */
  name: string
  /** 页面类型 */
  pageType: DecoratePageType
  /** 所属商业体 */
  biz?: string
  /** 组件列表 */
  components: DecorateComponent[]
  /** 状态：草稿 / 已发布 */
  status: 'draft' | 'published'
  /** 保存时间 */
  saveTime?: string
  /** 发布时间 */
  publishTime?: string
  /** 是否默认首页 */
  isDefault?: boolean
  /** 路由（固定Tab页面） */
  route?: string
}

/** 各装修域的 localStorage 键 */
export const PAGE_KEYS: Record<string, string> = {
  mall: 'hw_miniapp_pages_v2',
  pointMall: 'point_mall_decorations',
  shopDecorate: 'mall_decorations',
  storeDecorate: 'store_decorations',
  member: 'member_page_decorations',
}

/** 默认首页模板（空模板，由编辑器中组件决定） */
export function emptyPage(domain: string, name: string, pageType: DecoratePageType): DecoratePage {
  return {
    id: `${domain}_${Date.now()}`,
    name,
    pageType,
    components: [],
    status: 'draft',
    saveTime: nowStr(),
  }
}

function nowStr(): string {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

/** 读取某域全部页面 */
export function loadPages(domain: string): DecoratePage[] {
  try {
    const raw = localStorage.getItem(PAGE_KEYS[domain] || domain)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    /* ignore */
  }
  return []
}

/** 保存某域全部页面（不变更状态） */
export function savePages(domain: string, pages: DecoratePage[]): void {
  localStorage.setItem(PAGE_KEYS[domain] || domain, JSON.stringify(pages))
}

/** 保存单个页面（新增或更新） */
export function savePage(domain: string, page: DecoratePage): DecoratePage[] {
  const pages = loadPages(domain)
  const idx = pages.findIndex((p) => p.id === page.id)
  const record: DecoratePage = { ...page, saveTime: nowStr(), status: 'draft' }
  if (idx === -1) pages.push(record)
  else pages[idx] = record
  savePages(domain, pages)
  return pages
}

/** 发布页面：状态置为已发布，记录发布时间 */
export function publishPage(domain: string, pageId: string): DecoratePage[] {
  const pages = loadPages(domain)
  const idx = pages.findIndex((p) => p.id === pageId)
  let result: DecoratePage[] = pages
  if (idx !== -1) {
    pages[idx] = { ...pages[idx], status: 'published', publishTime: nowStr() }
    savePages(domain, pages)
    result = pages
    // 同时发布到 mock-server 持久化（跨端共享）
    const pageData = pages[idx]
    const pageTypeMap: Record<string, string> = { mall: 'mall', pointMall: 'pointMall' }
    const pageType = pageTypeMap[domain] || pageData.pageType || 'mall'
    fetch('/v1/decoration/publish', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + (localStorage.getItem('lw_admin_token') || '') },
      body: JSON.stringify({ pageType, pageData: { components: pageData.components || [], config: pageData.config || {}, name: pageData.name } })
    }).catch(() => { /* 演示系统失败忽略 */ })
  }
  return result
}

/** 发布某域默认首页（若存在） */
export function publishDefault(domain: string): void {
  const pages = loadPages(domain)
  const def = pages.find((p) => p.isDefault) || pages[0]
  if (def) publishPage(domain, def.id)
}

/** 删除页面 */
export function removePage(domain: string, pageId: string): DecoratePage[] {
  const pages = loadPages(domain).filter((p) => p.id !== pageId)
  savePages(domain, pages)
  return pages
}

/** 重置某域数据为默认（返回是否执行了重置） */
export function resetPages(domain: string, defaults: DecoratePage[] = []): void {
  localStorage.removeItem(PAGE_KEYS[domain] || domain)
  if (defaults.length) savePages(domain, defaults)
}

/** 获取某域已发布页面（小程序端读取） */
export function getPublished(domain: string): DecoratePage[] {
  return loadPages(domain).filter((p) => p.status === 'published')
}

/** 获取某域默认首页（优先 isDefault，其次第一个已发布） */
export function getDefaultPage(domain: string): DecoratePage | undefined {
  const published = getPublished(domain)
  return published.find((p) => p.isDefault) || published[0]
}

/** 按 id 读取单个页面（小程序端动态渲染用） */
export function getPageById(domain: string, pageId: string): DecoratePage | undefined {
  return loadPages(domain).find((p) => p.id === pageId)
}

/** 固定 Tab 页面默认数据（底部导航：首页/金币/卡券/我的） */
export const DEFAULT_TAB_PAGES: DecoratePage[] = [
  { id: 'tab_home', name: '首页', pageType: 'tab', route: '/home', components: [], status: 'published', isDefault: true, publishTime: nowStr() },
  { id: 'tab_points', name: '金币', pageType: 'tab', route: '/points', components: [], status: 'published', publishTime: nowStr() },
  { id: 'tab_coupons', name: '卡券', pageType: 'tab', route: '/coupons', components: [], status: 'published', publishTime: nowStr() },
  { id: 'tab_member', name: '我的', pageType: 'tab', route: '/member', components: [], status: 'published', publishTime: nowStr() },
]

/** 初始化各域默认数据 */
export function initDecorateData(): void {
  if (loadPages('mall').length === 0) {
    // 多商业体：每商业体一条首页记录（id 与 member-miniapp decorSeed 对齐：tab_home__<商业体名>）
    // 装修器按商业体切换编辑；小程序按当前商业体 biz 渲染
    const starterHome = (biz: string, location: string, heroTitle: string, heroSub: string) => ({
      id: 'tab_home__' + biz,
      name: biz + '-官方首页',
      pageType: 'home' as const,
      biz,
      status: 'published' as const,
      isDefault: biz === '洋湖水街',
      saveTime: nowStr(),
      publishTime: nowStr(),
      components: [
        { id: biz + '-status', type: 'statusBar', name: '定位搜索栏', iconName: 'MapPin', props: { location, placeholder: '会员 / 卡券', showBell: true, marginTop: 0, marginBottom: 8 } },
        { id: biz + '-hero', type: 'bannerImage', name: '首页大字KV', iconName: 'Picture', props: { style: 'hero', title: heroTitle, subtitle: heroSub, height: 300, linkValue: '/activity-signup', marginTop: 0, marginBottom: 8 } },
        { id: biz + '-nav', type: 'nav', name: '金刚区导航', iconName: 'Menu', props: { theme: 'mall', columns: 5, marginTop: 8, marginBottom: 16 } },
        { id: biz + '-brand', type: 'brandDirectory', name: '品牌目录', iconName: 'Shop', props: { count: 9, marginTop: 0, marginBottom: 18 } },
        { id: biz + '-rec', type: 'recommendCards', name: '热门推荐', iconName: 'PictureFilled', props: { marginTop: 0, marginBottom: 0 } },
      ],
    })
    savePages('mall', [
      starterHome('洋湖水街', '长沙洋湖水街', '2026 水街数码节', '狂撒千万补贴 礼遇百万会员'),
      starterHome('太平老街', '长沙太平老街', '2026 老街年货节', '千年老街烟火气 会员好礼天天领'),
      starterHome('天心阁古玩城', '长沙天心阁古玩城', '2026 古玩城收藏节', '藏尽千年文脉 会员专属礼遇'),
    ])
  }
  // 积分商城：必须有 published 种子 + 有内容，否则小程序 Mall/Points 两个 tab 都渲染空白
  // 升级覆盖保护：只覆盖"仍是旧版默认种子"的页面，绝不动运营已自定义/装修发布的页面
  const pmPages = loadPages('pointMall')
  const pmHasPublished = pmPages.some(p => p.status === 'published')
  const pmHome = pmPages.find(p => p.id === 'pm_home')
  // 旧版默认种子的组件 id 集合（无大转盘入口 pm-wheelnav 即为旧版）
  const pmIsOldSeed = !!pmHome && !pmHome.components?.some(c => c.id === 'pm-wheelnav')
  const pmSelfPages = pmPages.filter(p => p.id !== 'pm_home')
  if (pmPages.length === 0 || (!pmHasPublished && pmSelfPages.length === 0) || pmIsOldSeed) {
    savePages('pointMall', [
      {
        id: 'pm_home',
        name: '积分商城首页',
        pageType: 'pointMall',
        status: 'published',
        isDefault: true,
        saveTime: nowStr(),
        publishTime: nowStr(),
        components: [
          { id: 'pm-title',     type: 'title',            name: '页面标题',     iconName: 'Type', props: { text: '🎁 积分商城', subText: '积分不浪费 · 好物换不停', marginTop: 12, marginBottom: 8 } },
          { id: 'pm-broadcast', type: 'broadcast',        name: '活动公告',     iconName: 'Megaphone', props: {
              items: [{ text: '🔥 本月限时5折兑换 / 会员双倍积分日 每周三', linkType: 'none', linkValue: '' }],
              marginTop: 4, marginBottom: 8 } },
          { id: 'pm-coupon',    type: 'coupon',           name: '优惠券兑换',   iconName: 'Ticket', props: { layout: 'horizontal', couponCount: 3, marginTop: 0, marginBottom: 8 } },
          { id: 'pm-wheelnav',  type: 'nav',              name: '快捷入口',     iconName: 'LayoutGrid', props: { style: 'grid', items: [
              { name: '🎡 积分大转盘', linkType: 'route', linkValue: '/lucky-wheel' },
              { name: '🎟️ 优惠券中心', linkType: 'route', linkValue: '/coupon-center' },
              { name: '📅 签到有礼',   linkType: 'route', linkValue: '/checkin' },
              { name: '📋 积分明细',   linkType: 'route', linkValue: '/points-history' },
            ], marginTop: 0, marginBottom: 8 } },
          { id: 'pm-flash',     type: 'limitedDiscount',  name: '限时折扣',     iconName: 'Zap', props: { goodsCount: 4, marginTop: 0, marginBottom: 8 } },
          { id: 'pm-goods',     type: 'goodsWaterfall',   name: '热门好物',     iconName: 'Package', props: { count: 8, columns: 2, marginTop: 0, marginBottom: 0 } },
        ],
      },
    ])
  }
  if (loadPages('shopDecorate').length === 0) {
    savePages('shopDecorate', [...DEFAULT_TAB_PAGES])
  }
  // 会员页（独立域）——让后台装修器"会员页"radio 能正确存取，小程序 Member.tsx 才能读到
  if (loadPages('member').length === 0) {
    savePages('member', [
      {
        id: 'member_main',
        name: '我的-默认页',
        pageType: 'tab',
        route: '/member',
        biz: '洋湖水街',
        status: 'published',
        isDefault: true,
        saveTime: nowStr(),
        publishTime: nowStr(),
        components: [
          { id: 'm-card',   type: 'memberCard',     name: '会员卡',     iconName: 'Medal',       props: { marginTop: 12, marginBottom: 12 } },
          { id: 'm-stats',  type: 'memberStats',    name: '会员等级/积分', iconName: 'TrendCharts', props: { marginTop: 0, marginBottom: 12 } },
          { id: 'm-menu',   type: 'memberMenu',     name: '会员菜单入口', iconName: 'Menu',         props: { items: [
            { name: '我的订单', linkType: 'route', linkValue: '/orders' },
            { name: '我的卡券', linkType: 'route', linkValue: '/coupons' },
            { name: '我的积分', linkType: 'route', linkValue: '/points' },
            { name: '停车缴费', linkType: 'route', linkValue: '/parking' },
            { name: '常用地址', linkType: 'route', linkValue: '/address' },
            { name: '我的收藏', linkType: 'route', linkValue: '/favorites' },
            { name: '联系客服', linkType: 'route', linkValue: '/service' },
          ], marginTop: 0, marginBottom: 12 } },
          { id: 'm-benefit', type: 'memberBenefits',name:'会员权益',    iconName: 'Gift',        props: { marginTop: 0, marginBottom: 0 } },
        ],
      },
    ])
  }
}

/** 监听同源其它页面（后台 <-> 小程序）装修数据变更 */
export function watchDecorateChange(fn: () => void): () => void {
  return onDbChange(() => fn())
}

/** 供编辑器使用的数据集合（兼容 LocalDB 事件） */
export const pageDb = getDb<DecoratePage>('decorate_pages')

export default {
  loadPages,
  savePage,
  publishPage,
  removePage,
  resetPages,
  getPublished,
  getDefaultPage,
  getPageById,
  initDecorateData,
}



