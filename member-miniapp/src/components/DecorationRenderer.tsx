/**
 * DecorationRenderer —— 后台装修组件渲染器
 *
 * 职责：接收后台发布的装修组件数组，按组件 type 渲染
 * 数据来源：localStorage（后台 ShopDecorate / PointMallEditor 发布）
 *
 * 与后台装修器组件类型 1:1 对齐：
 *   title / image / singleImage / carousel / hotarea / nav / labelNav /
 *   imageLabel / carouselTheme / video / goods / goodsWaterfall /
 *   coupon / limitedDiscount / broadcast / search / memberInfo / parking
 *
 * 不渲染任何写死内容，完全由装修数据驱动。
 */
import React from 'react'
import { Swiper, Popup, Toast } from 'antd-mobile'
import {
  ChevronRight, ChevronDown, Ticket, MapPin, User, Coins, Crown, Search, Bell,
  Play, Zap, Timer, Gift, ParkingCircle, Car, Sparkles, Building2,
  Users, ClipboardList, Vote, Calendar, UserPlus, Heart, Headphones,
  Settings, Edit3, CalendarCheck, Percent, Award, TrendingUp, ShieldAlert,
  ShieldCheck, Wallet, Package, Star, Clock, LogOut,
  ShoppingCart, QrCode, FileText, Store, Coffee, Home, Tag,
  ArrowUpRight, Gift as GiftBox, CreditCard, Landmark, Factory,
  Wrench, FileSpreadsheet, CircleUserRound, Shield, Cigarette,
  CalendarDays, Notebook, Megaphone, PartyPopper, Users2,
  CheckCircle, BarChart3, Filter, CheckSquare, BatteryCharging,
  LayoutGrid, MapPinned, Store as Store2, HeartHandshake, Calculator,
} from 'lucide-react'
import { Toast } from 'antd-mobile'
import type { DecorationComponent } from '../utils/decoration'
import { getCurrentComplex, setCurrentComplex, getComplexList } from '../utils/decoration'

/* ===================== ICON_MAP — 图标名 → lucide 组件 ===================== */
// mock-server 装修种子里 icon 字段写 lucide 名字字符串，这里映射到真实组件
const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  // 通用
  MapPin, Search, ChevronRight, Bell, User, Crown, Coins, Ticket, Gift, Star,
  // 停车场/出行
  ParkingCircle, Car,
  // 功能入口
  QrCode, CalendarCheck, LogOut, Settings, Edit3, Heart, Headphones,
  Vote, Calendar, UserPlus, ClipboardList, Building2, Sparkles, Package,
  ShieldCheck, Award, Percent, TrendingUp, Wallet, Shield,
  // 装修器新用
  ShoppingCart, Tag, Store, Coffee, FileText, CreditCard, Landmark,
  Factory, Wrench, FileSpreadsheet, CircleUserRound, CalendarDays,
  Notebook, Megaphone, PartyPopper, Users2, ArrowUpRight, GiftBox,
  BatteryCharging, LayoutGrid, Car,
}

/* ---------- 模拟数据源（装修器只配布局，商品/券/活动从这里取） ---------- */

const GOODS_POOL = [
  { id: 1, name: '月饼礼盒',       price: 268, discount: 199, image: '🥮' },
  { id: 2, name: '玉兔保温杯',     price: 168, discount: null, image: '🐰' },
  { id: 3, name: '中秋茶叶礼盒',   price: 388, discount: 288, image: '🍵' },
  { id: 4, name: '茶具套装',       price: 588, discount: null, image: '🫖' },
  { id: 5, name: '香薰蜡烛礼盒',   price: 158, discount: 99,  image: '🕯️' },
  { id: 6, name: '陶瓷餐具套装',   price: 199, discount: null, image: '🍽️' },
  { id: 7, name: '中秋限定满减券', price: 0,   discount: 0,   image: '🎟️' },
  { id: 8, name: '中秋停车全天券', price: 0,   discount: 0,   image: '🅿️' },
]

const COUPON_POOL = [
  { id: 'C1', name: '满299减30券', faceValue: 30, threshold: 299, type: '满减券' },
  { id: 'C2', name: '¥50 月饼抵扣券', faceValue: 50, threshold: 0, type: '无门槛' },
  { id: 'C3', name: '中秋专属8折券', faceValue: 0.8, threshold: 200, type: '折扣券' },
  { id: 'C4', name: '¥20 停车抵扣券', faceValue: 20, threshold: 0, type: '停车券' },
]

/* ---------- 通用 Link 处理 ---------- */

function handleLink(linkType?: string, linkValue?: string, name?: string) {
  // 兼容简写 link 字段：种子数据直接写 link: '/xxx'
  if (!linkType && linkValue && linkValue.startsWith('/')) {
    linkType = 'route'
  }
  if (!linkValue || linkValue === 'none') {
    Toast.show({ content: name ? `${name}·敬请期待` : '敬请期待' })
    return
  }
  // route → 跳小程序真实路由
  if (linkType === 'route') {
    try {
      // 将 linkValue 直接作为 path（已经是真实路由名：parking / checkin / coupon_center 等）
      const path = linkValue.startsWith('/') ? linkValue : '/' + linkValue
      window.location.hash = '#' + path
    } catch { /* noop */ }
    return
  }
  Toast.show({ content: `跳转: ${linkValue}` })
}

/* ---------- 根组件 ---------- */

interface Props {
  components: DecorationComponent[]
  pageType?: 'mall' | 'pointMall' | 'store' | 'member'
  pageData?: any  // 页面动态数据（会员信息/订单统计等，由父页面 request 拿到后传入）
}

export default function DecorationRenderer({ components, pageData }: Props) {
  if (!components || components.length === 0) {
    return (
      <div className="dr-empty">
        <div className="dr-empty-placeholder">
          <div className="dr-empty-icon">📋</div>
          <div className="dr-empty-text">后台尚未装修此页面</div>
          <div className="dr-empty-hint">请在 PC 后台 → 装修管理 中配置页面组件</div>
        </div>
      </div>
    )
  }
  return (
    <div className="dr-root">
      {components.map((comp) => (
        <ComponentNode key={comp.id} comp={comp} pageData={pageData} />
      ))}
    </div>
  )
}

/* ---------- 单节点 ---------- */

function ComponentNode({ comp, pageData }: { comp: DecorationComponent; pageData?: any }) {
  const p = comp.props || {}
  const wrapStyle: React.CSSProperties = {
    marginTop: Number(p.marginTop ?? 0),
    marginBottom: Number(p.marginBottom ?? 0),
  }
  const body = renderByType(comp.type, p, pageData)
  if (!body) return null
  return <div style={wrapStyle}>{body}</div>
}

/* ---------- 类型分发 ---------- */

// type 归一化：PC 后台装修器命名 → 小程序渲染器命名
  const TYPE_ALIAS: Record<string, string> = {
    pointCarousel: 'carousel',
    pointTitle: 'title',
    pointGoods: 'goods',
    pointGoodsWaterfall: 'goodsWaterfall',
    pointFloor: 'goods',
    pointFlashSale: 'limitedDiscount',
    pointCoupon: 'coupon',
    pointLimitedDiscount: 'limitedDiscount',
    pointNav: 'nav',
    pointServiceNav: 'nav',
    pointLabelNav: 'labelNav',
    pointImageLabel: 'imageLabel',
    pointHotarea: 'hotarea',
    pointBroadcast: 'broadcast',
    pointAnnouncement: 'broadcast',
    pointSearch: 'search',
    pointMemberInfo: 'memberInfo',
    pointMember: 'memberInfo',
    pointParking: 'parking',
    pointVideo: 'video',
    pointSingleImage: 'singleImage',
    pointImage: 'image',
    pointImageText: 'image',
    pointCarouselTheme: 'carouselTheme',
    pointCategoryGrid: 'nav',
    pointPointsRank: 'title',
    announcement: 'broadcast',
    couponZone: 'coupon',
    parkingTicketZone: 'parking',
    productGroup: 'goods',
    // 新增：会员专用装修组件别名
    memberCard: 'memberCard',
    memberStats: 'memberStats',
    memberBenefits: 'memberBenefits',
    memberMenu: 'memberMenu',
    memberProfile: 'memberProfile',
    quickActions: 'quickActions',
    activityList: 'activityList',
  }

  function renderByType(type: string, p: Record<string, any>, pageData?: any): React.ReactNode {
    const t = TYPE_ALIAS[type] || type  // 归一化
    switch (t) {
      case 'title': return <CompTitle p={p} />
      case 'image': return <CompImage p={p} />
      case 'singleImage': return <CompSingleImage p={p} />
      case 'carousel': return <CompCarousel p={p} />
      case 'hotarea': return <CompHotArea p={p} />
      case 'nav': return <CompNav p={p} />
      case 'labelNav': return <CompLabelNav p={p} />
      case 'imageLabel': return <CompImageLabel p={p} />
      case 'carouselTheme': return <CompCarouselTheme p={p} />
      case 'video': return <CompVideo p={p} />
      case 'goods': return <CompGoods p={p} />
      case 'goodsWaterfall': return <CompGoodsWaterfall p={p} />
      case 'coupon': return <CompCoupon p={p} />
      case 'limitedDiscount': return <CompLimitedDiscount p={p} />
      case 'broadcast': return <CompBroadcast p={p} />
      case 'search': return <CompSearch p={p} />
      case 'memberInfo': return <CompMemberInfo p={p} />
      case 'parking': return <CompParking p={p} />
      // 新增：装修组件替代写死 HTML
      case 'memberCard': return <CompMemberCard p={p} data={pageData} />
      case 'memberStats': return <CompMemberStats p={p} data={pageData} />
      case 'memberBenefits': return <CompMemberBenefits p={p} data={pageData} />
      case 'memberMenu': return <CompMemberMenu p={p} data={pageData} />
      case 'memberProfile': return <CompMemberProfile p={p} data={pageData} />
      case 'quickActions': return <CompQuickActions p={p} />
      case 'activityList': return <CompActivityList p={p} />
      // 自定义风格扩展组件
      case 'statusBar': return <CompStatusBar p={p} />
      case 'bannerImage': return <CompBannerImage p={p} />
      case 'quickGrid': return <CompQuickGrid p={p} />
      case 'calendarEvent': return <CompCalendarEvent p={p} />
      case 'brandCard': return <CompBrandCard p={p} />
      case 'mineGrid': return <CompMineGrid p={p} />
      case 'earnSection': return <CompEarnSection p={p} />
      case 'topBar': return <CompTopBar p={p} />
      case 'locationBar': return <CompLocationBar p={p} />
      case 'leftImageRightCards': return <CompLeftImageRightCards p={p} />
      case 'doubleBlock': return <CompDoubleBlock p={p} />
      case 'pointsHeader': return <CompPointsHeader p={p} />
      case 'storeGuide': return <CompStoreGuide p={p} />
      case 'brandDirectory': return <CompBrandDirectory p={p} />
      case 'recommendCards': return <CompRecommendCards p={p} />
      default:
        return null
    }
  }

/* ===================== 自定义风格扩展组件 ===================== */

/** 0. StatusBar 顶部定位+搜索 */
function CompStatusBar({ p }: { p: any }) {
  // 🔴 GPS 定位：装修器没配 location 时 → 读 localStorage['hw_city']（GPS 模拟）→ 兜底 '长沙'
  let location = p.location || ''
  if (!location) {
    try { location = localStorage.getItem('hw_city') || '' } catch { /* ignore */ }
  }
  if (!location) location = '长沙'
  const placeholder = p.placeholder || '商品/服务'
  const showBell = p.showBell === true
  // 读未读数（从 localStorage）
  let unreadCount = 0
  try {
    const raw = localStorage.getItem('hw_member_messages')
    if (raw) {
      const parsed = JSON.parse(raw)
      unreadCount = parsed.unreadCount || 0
    }
  } catch { /* ignore */ }
  return (
    <div className="dr-statusbar">
      <div className="dr-statusbar-inner">
        <div className="dr-sb-loc">
          <MapPin size={14} /> {location} <ChevronRight size={12} />
        </div>
        <div className="dr-sb-search">
          <Search size={13} /> {placeholder}
        </div>
        {showBell && (
          <div className="dr-sb-bell" onClick={() => handleLink('route', '/messages', '消息')} aria-label="消息">
            <Bell size={16} />
            {unreadCount > 0 && <span className="dr-sb-bell-badge">{unreadCount > 99 ? '99+' : unreadCount}</span>}
          </div>
        )}
      </div>
    </div>
  )
}

/** 1. BannerImage 大图 Banner */
function CompBannerImage({ p }: { p: any }) {
  const title = p.title || '会员专属福利'
  const subtitle = p.subtitle || '优惠券集合'
  const bg = p.bgColor || 'linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #1e3a8a 100%)'
  const img = p.image || ''           // 🔴 真实图 URL（后台装修上传）
  const height = p.height || 140      // 装修器可改高度
  const isHero = p.style === 'hero'   // 🔴 hero 模式：居中大字活动 KV（天街风）
  const innerStyle: React.CSSProperties = {
    backgroundImage: img ? `url(${img})` : bg,
    backgroundSize: img ? 'cover' : undefined,
    backgroundPosition: img ? 'center' : undefined,
    height: height,
  }
  if (isHero) {
    const imgStrip: string[] = p.imgStrip || []
    return (
      <div className="dr-banner" onClick={() => handleLink('route', p.linkValue || '')}>
        <div className="dr-banner-hero2" style={{ height }}>
          <div className="dr-hero2-title">{title}</div>
          {subtitle && <div className="dr-hero2-subtitle">{subtitle}</div>}
          {img && <div className="dr-hero2-photo" style={{ backgroundImage: `url(${img})` }} />}
          {!img && imgStrip.length > 0 && (
            <div className="dr-hero2-strip">
              {imgStrip.map((u: string, i: number) => (
                <img key={i} src={u} className="dr-hero2-strip-img" alt="" loading="lazy" />
              ))}
            </div>
          )}
          <div className="dr-hero2-dots">
            {[0, 1, 2, 3, 4].map(i => <span key={i} className={`dr-hero2-dot ${i === 0 ? 'on' : ''}`} />)}
          </div>
        </div>
      </div>
    )
  }
  return (
    <div className="dr-banner" onClick={() => handleLink('route', p.linkValue || '')}>
      <div className="dr-banner-inner" style={innerStyle}>
        {/* 真实图上叠加半透明渐变遮罩，保证文字可读 */}
        {img && <div className="dr-banner-mask" />}
        <div className="dr-banner-title">{title}</div>
        {subtitle && <div className="dr-banner-subtitle">{subtitle}</div>}
      </div>
    </div>
  )
}

/** 2. QuickGrid 白色卡片内图标网格 */
function CompQuickGrid({ p }: { p: any }) {
  const items = p.items || [
    { name: '停车缴费', icon: 'ParkingCircle' },
    { name: '快速积分', icon: 'Zap' },
    { name: '会员码', icon: 'QrCode' },
    { name: '会员权益', icon: 'Crown' },
    { name: '联系客服', icon: 'Headphones' },
    { name: '积分商城', icon: 'Gift' },
    { name: '优惠券', icon: 'Ticket' },
    { name: '活动报名', icon: 'Calendar' },
    { name: '门店导航', icon: 'MapPin' },
    { name: '全部服务', icon: 'Store' },
  ]
  const cols = p.count === 10 ? 5 : Math.min(items.length, 5)
  return (
    <div className="dr-nav dr-nav-grid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
      {items.map((it: any, i: number) => {
        const C = ICON_MAP[it.icon]
        return (
          <div key={i} className="dr-nav-item" onClick={() => handleLink(it.linkType, it.linkValue, it.name)}>
            <div className="dr-nav-icon">{C ? <C size={26} /> : navIcon(it.name, i, it.icon)}</div>
            <span className="dr-nav-name">{it.name}</span>
          </div>
        )
      })}
    </div>
  )
}

/** 3. CalendarEvent 日历式活动 */
function CompCalendarEvent({ p }: { p: any }) {
  const title = p.title || '活动预告'
  const items = p.items || []
  return (
    <div className="dr-calendar">
      <div className="dr-cal-title">{title}</div>
      <div className="dr-cal-grid">
        {items.map((it: any, i: number) => {
          const d = new Date(it.date || it.time || Date.now())
          return (
            <div key={i} className="dr-cal-item" onClick={() => handleLink('route', it.linkValue, it.name)}>
              <div className="dr-cal-date">
                <span className="dr-cal-day">{String(d.getDate()).padStart(2, '0')}</span>
                <span className="dr-cal-month">{['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'][d.getMonth()]}</span>
              </div>
              <div className="dr-cal-info">
                <div className="dr-cal-name">{it.name || it.title || '活动'}</div>
                <div className="dr-cal-loc">{it.location || it.desc || ''}</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/** 4. BrandCard 品牌/商户双列卡片 */
function CompBrandCard({ p }: { p: any }) {
  const items = p.items || []
  return (
    <div className="dr-brandcard">
      {items.map((it: any, i: number) => {
        const bg = it.bgColor || `linear-gradient(135deg, #1e3a8a, #0f172a)`
        return (
          <div key={i} className="dr-brand-item" onClick={() => handleLink('route', it.linkValue, it.name)}>
            <div className="dr-brand-bg" style={{ background: bg }}>
              <div className="dr-brand-title">{it.name || it.title || '新店开业'}</div>
              <div className="dr-brand-sub">{it.subtitle || it.desc || ''}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/** 5. MineGrid 我的功能网格 */
function CompMineGrid({ p }: { p: any }) {
  const items = p.items || []
  return (
    <div className="dr-minegrid">
      {items.map((it: any, i: number) => {
        const C = ICON_MAP[it.icon]
        return (
          <div key={i} className="dr-mg-item" onClick={() => handleLink(it.linkType || 'route', it.linkValue, it.name)}>
            <div className="dr-mg-icon">{C ? <C size={20} /> : navIcon(it.name, i, it.icon)}</div>
            <span className="dr-mg-label">{it.name}</span>
          </div>
        )
      })}
    </div>
  )
}

/** 6. EarnSection 赚积分区 */
function CompEarnSection({ p }: { p: any }) {
  const title = p.title || '赚积分'
  const items = p.items || [
    { name: '每日签到赚积分', desc: '日签得 5 积分', icon: 'Edit3', cta: '去签到' },
    { name: '积分商城购物', desc: '购物返积分', icon: 'Zap', cta: '去参与' },
  ]
  return (
    <div className="dr-earn">
      <div className="dr-earn-title">{title}</div>
      <div className="dr-earn-list">
        {items.map((it: any, i: number) => {
          const C = ICON_MAP[it.icon]
          return (
            <div key={i} className="dr-earn-item">
              <div className="dr-earn-icon">{C ? <C size={18} /> : <Gift size={18} />}</div>
              <div className="dr-earn-info">
                <div className="dr-earn-name">{it.name}</div>
                <div className="dr-earn-desc">{it.desc}</div>
              </div>
              <button className="dr-earn-btn" onClick={() => handleLink('route', it.linkValue, it.name)}>
                {it.cta || '去完成'}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ===================== 原有 18 种组件实现 ===================== */

function CompTitle({ p }: { p: any }) {
  const text = p.text || '标题'
  const showMore = !!p.showMore
  const moreText = p.moreText || '查看更多'
  const moreLink = p.moreLink || ''
  const style: React.CSSProperties = {
    fontSize: p.style === 'bold' ? 16 : 14,
    fontWeight: p.style === 'bold' ? 700 : 500,
    color: p.color || '#333333',
    textAlign: p.position === 'center' ? 'center' : p.position === 'right' ? 'right' : 'left',
    paddingTop: Number(p.paddingTop ?? 10),
    paddingBottom: Number(p.paddingBottom ?? 10),
    paddingLeft: 14,
    paddingRight: 14,
    display: 'flex',
    alignItems: 'center',
    justifyContent: p.position === 'center' ? 'center' : p.position === 'right' ? 'flex-end' : 'space-between',
    gap: 6,
  }
  const inner = (
    <>
      <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        {p.position === 'left' ? <span className="dr-title-bar" /> : null}
        {text}
      </span>
      {showMore && (
        <span
          className="dr-title-more"
          onClick={(e) => { e.stopPropagation(); if (moreLink) try { window.location.hash = '#/' + moreLink.replace(/^\//, '') } catch {} }}
        >
          {moreText} <ChevronRight size={12} />
        </span>
      )}
    </>
  )
  return <div style={style} className="dr-title">{inner}</div>
}

function CompImage({ p }: { p: any }) {
  // 图片网格，支持多张
  return <div className="dr-image">image placeholder</div>
}

function CompSingleImage({ p }: { p: any }) {
  return (
    <div
      className="dr-single-img"
      onClick={() => handleLink(p.linkType, p.linkValue)}
    >
      {p.layout === 'full' ? (
        <div className="dr-single-img-ph">
          <Gift size={32} />
          <span>{p.linkValue || '图片占位'}</span>
        </div>
      ) : null}
    </div>
  )
}

function CompCarousel({ p }: { p: any }) {
  const images: { url: string; linkType?: string; linkValue?: string }[] = p.images || []
  if (!images.length) return null
  return (
    <div className="dr-carousel">
      <Swiper
        loop
        autoplay={{ delay: Number(p.interval ?? 5000) }}
        slideSize={100}
        style={{ borderRadius: p.cornerStyle === 'round' ? 16 : 8 }}
      >
        {images.map((img, i) => (
          <Swiper.Item key={i}>
            <div
              className="dr-carousel-item"
              onClick={() => handleLink(img.linkType, img.linkValue)}
            >
              {img.url ? (
                <div className="dr-carousel-bg" style={{ backgroundImage: `url(${img.url})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
              ) : (
                <div className="dr-carousel-bg" style={carouselBg(i)} />
              )}
              {/* 渐变遮罩（真实图时覆盖在上面） */}
              <div className="dr-carousel-mask" />
              <div className="dr-carousel-content">
                <div className="dr-carousel-eyebrow">{img.eyebrow || '精选推荐'}</div>
                <div className="dr-carousel-title">{img.linkValue || '限时特惠'}</div>
                <div className="dr-carousel-cta">立即查看 <ChevronRight size={13} /></div>
              </div>
            </div>
          </Swiper.Item>
        ))}
      </Swiper>
    </div>
  )
}

function carouselBg(i: number): React.CSSProperties {
  const gradients = [
    'linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)',
    'linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%)',
    'linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%)',
    'linear-gradient(135deg, #0ea5e9 0%, #1e40af 100%)',
    'linear-gradient(135deg, #6366f1 0%, #1e3a8a 100%)',
  ]
  return { background: gradients[i % gradients.length] }
}

function CompHotArea({ p }: { p: any }) {
  return (
    <div
      className="dr-hotarea"
      onClick={() => handleLink(p.linkType, p.linkValue)}
    >
      <MapPin size={18} />
      <span>{p.linkValue ? `点击跳转: ${p.linkValue}` : '热区占位'}</span>
    </div>
  )
}

function CompNav({ p }: { p: any }) {
  const items = p.items || []
  const style = p.style === 'grid' ? 'grid' : 'list'
  // 天街风：白色大圆角卡 + 5 列 + 彩色线性图标 + 轻文字
  if (p.theme === 'mall') {
    return (
      <div className="dr-nav-mall" style={{ marginTop: p.marginTop ?? 8, marginBottom: p.marginBottom ?? 12 }}>
        <div className="dr-nav-mall-grid">
          {items.map((it: any, i: number) => {
            const IconComp = ICON_MAP[it.icon] || Store
            return (
              <div key={i} className="dr-nav-mall-item" onClick={() => handleLink(it.linkType || 'route', it.linkValue || it.link, it.name)}>
                <IconComp size={22} strokeWidth={1.8} color={it.color || '#ff6e26'} />
                <span className="dr-nav-mall-name">{it.name}</span>
              </div>
            )
          })}
        </div>
      </div>
    )
  }
  return (
    <div className={`dr-nav dr-nav-${style}`}>
      {items.map((it: any, i: number) => (
        <div
          key={i}
          className="dr-nav-item"
          onClick={() => handleLink(it.linkType, it.linkValue || it.link, it.name)}
        >
          <div className="dr-nav-icon">{navIcon(it.name, i, it.icon)}</div>
          <span className="dr-nav-name">{it.name}</span>
        </div>
      ))}
    </div>
  )
}

/**
 * 图标渲染：优先用 item.icon 里的 lucide 名字，其次用 name 中文映射，最后 fallback
 * 返回 React 元素（lucide 组件或 emoji）
 */
function navIcon(name: string, i: number, icon?: string) {
  // 1) 优先：item.icon 字段直接是 lucide 名字字符串
  if (icon && ICON_MAP[icon]) {
    const C = ICON_MAP[icon]
    return <C size={22} />
  }
  // 2) 用名称猜一个 lucide
  const nameMap: Record<string, string> = {
    '停车缴费': 'ParkingCircle', '金币': 'Coins', '会员权益': 'Crown', '领券中心': 'Ticket',
    '每日签到': 'CalendarCheck', '消息中心': 'Bell', '餐饮导览': 'Coffee', '门店导航': 'MapPin',
    '新品上架': 'Sparkles', '限时特惠': 'Timer', '会员专区': 'User', '全部商品': 'Package',
    '快速积分': 'Zap', '会员码': 'QrCode', '联系客服': 'Headphones', '积分商城': 'Gift',
    '优惠券': 'Ticket', '活动报名': 'Calendar', '全部服务': 'Store',
    '品牌导览': 'Store', '新人礼包': 'Gift', '邀请有礼': 'UserPlus', '助力券': 'Heart',
  }
  const lucideName = nameMap[name]
  if (lucideName && ICON_MAP[lucideName]) {
    const C = ICON_MAP[lucideName]
    return <C size={22} />
  }
  // 3) fallback emoji
  const fallback = ['🎁', '🏷️', '⭐', '🛒', '🎉', '💰', '🎯', '📦']
  return fallback[i % fallback.length]
}

/** 工具函数：从组织树递归提取所有楼层（member-miniapp 直接读 admin 注入的 localStorage） */
function extractFloorsFromOrgTree(headerName: string): { name: string; linkValue: string }[] {
  const header = { name: headerName || '商户导览', linkValue: '' }
  try {
    const raw = localStorage.getItem('hw_org_tree_v1')
    if (!raw) return [header]
    const tree = JSON.parse(raw)
    const floors: { name: string; linkValue: string }[] = []
    function walk(nodes: any[]) {
      for (const n of nodes) {
        if (n.type === 'floor') {
          floors.push({
            name: n.label || n.floorNo,   // 1F / 2F 等
            linkValue: `/store-guide?floor=${encodeURIComponent(n.label || n.floorNo)}`,
          })
        }
        if (n.children?.length) walk(n.children)
      }
    }
    if (Array.isArray(tree)) walk(tree)
    // 去重（多个 building 可能有同名楼层如都叫 "1F"）
    const seen = new Set<string>()
    const unique = floors.filter(f => {
      if (seen.has(f.name)) return false
      seen.add(f.name); return true
    })
    // 排序：按 floorNo 数字排序（1F, 2F, 3F...）
    unique.sort((a, b) => {
      const an = parseInt(a.name.replace(/\D/g, ''), 10) || 999
      const bn = parseInt(b.name.replace(/\D/g, ''), 10) || 999
      return an - bn
    })
    return [header, ...unique]
  } catch {
    return [header]
  }
}

function CompLabelNav({ p }: { p: any }) {
  // 🔴 sourceFromOrgTree → 动态从 hw_org_tree_v1 提取楼层
  const items = p.sourceFromOrgTree
    ? extractFloorsFromOrgTree(p.header)
    : (p.items || [])

  // tab 切换状态
  const [activeIdx, setActiveIdx] = React.useState<number>(() =>
    Math.max(0, items.findIndex((it: any) => it.active === true))
  )

  const handleTabClick = (i: number) => {
    setActiveIdx(i)
    const it = items[i]
    if (it.linkValue) {
      handleLink(it.linkType, it.linkValue, it.name)
    }
  }

  return (
    <div className="dr-labelnav">
      {items.map((it: any, i: number) => (
        <div
          key={i}
          className={`dr-labelnav-item ${i === activeIdx ? 'is-active' : ''}`}
          onClick={() => handleTabClick(i)}
        >
          {it.name}
        </div>
      ))}
    </div>
  )
}

function CompImageLabel({ p }: { p: any }) {
  const items = p.items || []
  return (
    <div className="dr-imagelabel">
      {items.map((it: any, i: number) => (
        <div
          key={i}
          className="dr-imagelabel-item"
          onClick={() => handleLink(it.linkType, it.linkValue, it.name)}
        >
          <div className="dr-imagelabel-img">{it.image || '🖼️'}</div>
          <span>{it.name}</span>
        </div>
      ))}
    </div>
  )
}

function CompCarouselTheme({ p }: { p: any }) {
  return (
    <div className="dr-carousel-theme">
      <div className="dr-theme-label">🎨 主题轮播</div>
      <div className="dr-theme-name">{p.theme || 'default'}</div>
    </div>
  )
}

function CompVideo({ p }: { p: any }) {
  return (
    <div className="dr-video" onClick={() => Toast.show({ content: '视频播放占位' })}>
      <Play size={40} className="dr-video-play" />
      {p.videoUrl ? <div className="dr-video-url">{p.videoUrl}</div> : null}
    </div>
  )
}

function renderGoodsImage(g: any) {
  // 真实图 URL（http/https） → <img>；base64 data:image: → <img>；emoji/文字 → 直接显示
  const img = g.image || ''
  if (img.startsWith('http') || img.startsWith('data:image')) {
    return <img src={img} alt={g.name} className="dr-goods-real-img" loading="lazy" />
  }
  return img || '🛍️'
}

function CompGoods({ p }: { p: any }) {
  const count = Number(p.count ?? 6)
  // 优先用手动传入的 p.items（天街风装修数据），fallback 到 GOODS_POOL
  const goods = (p.items && p.items.length ? p.items : GOODS_POOL).slice(0, count)
  return (
    <div className="dr-goods">
      <div className="dr-goods-grid">
        {goods.map((g: any) => (
          <div
            key={g.id}
            className="dr-goods-card"
            onClick={() => {
              try {
                window.location.hash = '#/goods-detail/' + g.id
              } catch { /* noop */ }
            }}
          >
            <div className="dr-goods-img">{renderGoodsImage(g)}</div>
            <div className="dr-goods-body">
              <div className="dr-goods-name">{g.name}</div>
              {p.showPrice !== false && (
                <div className="dr-goods-price">
                  {g.discount ? (
                    <>
                      <span>¥{g.discount}</span>
                      <small>¥{g.price}</small>
                    </>
                  ) : (
                    <span>¥{g.price}</span>
                  )}
                </div>
              )}
              {g.tag && <div className="dr-goods-tag">{g.tag}</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function CompGoodsWaterfall({ p }: { p: any }) {
  const count = Number(p.count ?? 10)
  const cols = Number(p.columns ?? 2)
  const priceUnit = p.priceUnit ?? '¥'
  const goodsRaw: any[] = (p.items && p.items.length ? p.items : GOODS_POOL).slice(0, count)
  const goods = goodsRaw.map((g: any) => ({
    id: g.id || Math.random().toString(36).slice(2),
    name: g.name || g.title || '商品',
    price: g.price ?? 0,
    discount: g.discount ?? null,
    image: g.image || g.img || GOODS_POOL[0].image,
    stock: g.stock ?? null,
    priceUnit: g.priceUnit ?? priceUnit,
  }))
  return (
    <div className="dr-waterfall" style={{ columnCount: cols }}>
      {goods.map((g) => (
        <div key={g.id} className="dr-waterfall-item"
          onClick={() => { try { window.location.hash = '#/goods-detail/' + g.id } catch {} }}>
          <div className="dr-waterfall-img" style={{ height: 80 + (Number(g.id) % 3) * 40 }}>
            {typeof g.image === 'string' && (g.image.startsWith('http') || g.image.startsWith('/'))
              ? <img src={g.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              : g.image}
          </div>
          <div className="dr-waterfall-name">{g.name}</div>
          {g.stock != null && <div className="dr-waterfall-stock">限量{g.stock}件</div>}
          <div className="dr-waterfall-price">
            <span className="dr-waterfall-unit">{g.priceUnit}</span>{(g.discount || g.price).toLocaleString()}
            {g.discount && g.discount !== g.price && <span className="dr-waterfall-org">{g.priceUnit}{g.price}</span>}
          </div>
        </div>
      ))}
    </div>
  )
}

function CompCoupon({ p }: { p: any }) {
  const count = Number(p.couponCount ?? 3)
  const couponsRaw: any[] = (p.items && p.items.length ? p.items : COUPON_POOL).slice(0, count)
  const coupons = couponsRaw.map((c: any) => ({
    id: c.id || Math.random().toString(36).slice(2),
    name: c.name || c.title || '优惠券',
    faceValue: c.faceValue ?? c.discount ?? 0,
    threshold: c.threshold ?? 0,
    type: c.type || c.tag || '',
    expireText: c.expireText || c.expire || '',
    actionText: c.actionText || '立即领取',
    isDiscount: (c.type || c.tag) === '折扣券' || c.isDiscount === true,
  }))

  // horizontal 布局 —— 积分商城券卡横排设计稿样式
  if (p.layout === 'horizontal') {
    return (
      <div className="dr-coupon-horizontal">
        {coupons.map((c) => (
          <div key={c.id} className="dr-coupon-h-card"
            onClick={() => Toast.show({ content: c.actionText + ' ' + c.name })}>
            <div className="dr-coupon-h-value">
              {c.isDiscount ? `${c.faceValue}折` : `¥${c.faceValue}`}
            </div>
            <div className="dr-coupon-h-body">
              <div className="dr-coupon-h-name">{c.name}</div>
              {c.threshold > 0 && <div className="dr-coupon-h-thr">满{c.threshold}元可用</div>}
              {c.expireText && <div className="dr-coupon-h-expire">{c.expireText}</div>}
            </div>
            <button className={`dr-coupon-h-btn ${c.actionText === '去使用' ? 'is-use' : ''}`}>
              {c.actionText}
            </button>
          </div>
        ))}
      </div>
    )
  }

  if (p.layout === 'slide') {
    return (
      <div className="dr-coupon-slide">
        <Swiper slideSize={80} style={{ paddingLeft: 14 }}>
          {coupons.map((c) => (
            <Swiper.Item key={c.id}>
              <div className="dr-coupon-card" onClick={() => Toast.show({ content: c.actionText + ' ' + c.name })}>
                <div className="dr-coupon-left">
                  <div className="dr-coupon-value">{c.isDiscount ? `${c.faceValue}折` : `¥${c.faceValue}`}</div>
                  {c.threshold > 0 && <div className="dr-coupon-thr">满{c.threshold}可用</div>}
                </div>
                <div className="dr-coupon-right">
                  <div className="dr-coupon-name">{c.name}</div>
                  {c.type && <div className="dr-coupon-type">{c.type}</div>}
                  {c.expireText && <div className="dr-coupon-expire">{c.expireText}</div>}
                  <button className="dr-coupon-btn">{c.actionText}</button>
                </div>
              </div>
            </Swiper.Item>
          ))}
        </Swiper>
      </div>
    )
  }
  // 默认 grid 布局
  return (
    <div className="dr-coupon-grid">
      {coupons.map((c) => (
        <div key={c.id} className="dr-coupon-card">
          <div className="dr-coupon-left">
            <div className="dr-coupon-value">{c.isDiscount ? `${c.faceValue}折` : `¥${c.faceValue}`}</div>
            {c.threshold > 0 && <div className="dr-coupon-thr">满{c.threshold}可用</div>}
          </div>
          <div className="dr-coupon-right">
            <div className="dr-coupon-name">{c.name}</div>
            {c.type && <div className="dr-coupon-type">{c.type}</div>}
            {c.expireText && <div className="dr-coupon-expire">{c.expireText}</div>}
            <button className="dr-coupon-btn">{c.actionText}</button>
          </div>
        </div>
      ))}
    </div>
  )
}

function CompLimitedDiscount({ p }: { p: any }) {
  const count = Number(p.goodsCount ?? 4)
  const goods = GOODS_POOL.filter(g => g.discount).slice(0, count)
  return (
    <div className="dr-limitdiscount">
      <div className="dr-limitdiscount-head">
        <div className="dr-limitdiscount-title">
          <Zap size={14} /> 限时折扣
        </div>
        <div className="dr-limitdiscount-more">全部 <ChevronRight size={12} /></div>
      </div>
      <div className="dr-limitdiscount-list">
        {goods.map((g) => (
          <div key={g.id} className="dr-limitdiscount-item">
            <div className="dr-ld-img">{g.image}</div>
            <div className="dr-ld-info">
              <div className="dr-ld-name">{g.name}</div>
              <div className="dr-ld-price">
                <span className="dr-ld-cur">¥{g.discount}</span>
                <span className="dr-ld-org">¥{g.price}</span>
                <span className="dr-ld-off">限时</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function CompBroadcast({ p }: { p: any }) {
  return (
    <div
      className="dr-broadcast"
      style={{
        background: p.bgColor || '#fff9e6',
        color: p.textColor || '#ff9900',
      }}
    >
      <Bell size={13} />
      <span>{p.text || '广播公告'}</span>
    </div>
  )
}

function CompSearch({ p }: { p: any }) {
  return (
    <div
      className="dr-search"
      style={{ borderRadius: p.style === 'round' ? 24 : 6 }}
      onClick={() => Toast.show({ content: '搜索功能·敬请期待' })}
    >
      <Search size={15} />
      <span className="dr-search-ph">{p.placeholder || '搜索'}</span>
    </div>
  )
}

function CompMemberInfo({ p }: { p: any }) {
  return (
    <div className="dr-member">
      {p.showAvatar && (
        <div className="dr-member-avatar">
          <User size={20} />
        </div>
      )}
      <div className="dr-member-info">
        <div className="dr-member-name">会员先生</div>
        {p.showLevel && (
          <div className="dr-member-level">
            <Crown size={12} /> 金卡会员
          </div>
        )}
      </div>
      {p.showPoint && (
        <div className="dr-member-point">
          <Coins size={14} /> 12,580 积分
        </div>
      )}
    </div>
  )
}

function CompParking({ p }: { p: any }) {
  return (
    <div className="dr-parking">
      <div className="dr-parking-head">
        <ParkingCircle size={16} />
        <span>我的停车</span>
      </div>
      <div className="dr-parking-bodies">
        <div className="dr-parking-body">
          <div className="dr-parking-num">粤B·8888A</div>
          <div className="dr-parking-zone">B1区 · 088 车位</div>
          <div className="dr-parking-enter">入场: 10:32</div>
        </div>
      </div>
    </div>
  )
}

/* ===================== 新增：会员装修组件 ===================== */

/* ---------- memberCard：会员卡片（pageData 驱动） ---------- */
function CompMemberCard({ p, data }: { p: any; data?: any }) {
  if (!data) {
    return (
      <div className="dr-member-card dr-skeleton">加载会员信息中...</div>
    )
  }
  const name = data.name || '会员'
  const initial = name.slice(0, 1)
  const levelName = data.levelName || '普通会员'
  const levelColor = data.levelThemeColor || '#1e3a8a'  // 默认金色
  const progress = Math.min(100, data.progress ?? 0)
  const gap = (data.nextLevelPoints ?? 0) - (data.growthValue ?? 0)

  return (
    <header className="dr-member-card" style={{
      background: `linear-gradient(135deg, ${levelColor}dd, #0f172add)`,
    }}>
      <div className="dr-member-card-glow" />
      <div className="dr-member-top">
        <div className="dr-member-avatar">
          {data.avatar ? (
            <img src={data.avatar} alt={name} />
          ) : (
            <span>{initial}</span>
          )}
        </div>
        <div className="dr-member-info">
          <div className="dr-member-name-row">
            <h2 className="dr-member-name">{name}</h2>
            <span className="dr-member-level-badge" style={{ background: levelColor }}>
              <Crown size={12} />
              {levelName}
            </span>
          </div>
          <p className="dr-member-phone">{data.phone || ''}</p>
          <p className="dr-member-cardno">No. {data.cardNo || '––'}</p>
        </div>
      </div>

      {/* 成长进度 */}
      <div className="dr-member-progress">
        <div className="dr-member-progress-head">
          <span className="dr-member-progress-cur">
            <Sparkles size={12} /> {levelName}
          </span>
          <span className="dr-member-progress-next">
            {data.nextLevel ? `距下一等级还差 ${gap} 积分` : '已是最高等级'}
          </span>
        </div>
        <div className="dr-member-progress-bar">
          <div
            className="dr-member-progress-fill"
            style={{ width: `${progress}%`, background: `linear-gradient(90deg, ${levelColor}, #3b82f6)` }}
          />
        </div>
      </div>

      {/* 降级预警 */}
      {data.downgradeTarget && data.levelExpireTime && (
        <div className="dr-member-warning">
          <span>⚠️</span>
          <span>您的会员等级将于 <b>{data.levelExpireTime}</b> 到期，未达标将降级为 <b>{data.downgradeTarget}</b></span>
        </div>
      )}
    </header>
  )
}

/* ---------- memberStats：统计数据（pageData 驱动） ---------- */
function CompMemberStats({ data }: { p?: any; data?: any }) {
  if (!data) return null
  const items = [
    { label: '积分', value: data.points ?? 0, icon: 'coins', route: '/points' },
    { label: '卡券', value: data.couponCount ?? 0, icon: 'ticket', route: '/coupons' },
    { label: '订单', value: data.orderCount ?? 0, icon: 'package', route: '/orders' },
    { label: '余额', value: `¥${data.balance ?? 0}`, icon: 'wallet', route: '' },
  ]

  const iconMap: Record<string, any> = { coins: Coins, ticket: Ticket, package: Package, wallet: Wallet }

  return (
    <section className="dr-member-stats">
      {items.map((it) => {
        const Icon = iconMap[it.icon] || Star
        return (
          <button
            key={it.label}
            className="dr-member-stat"
            onClick={() => (it.route ? handleLink('route', it.route) : Toast.show({ content: '敬请期待' }))}
          >
            <span className="dr-member-stat-icon"><Icon size={18} /></span>
            <span className="dr-member-stat-value">
              {typeof it.value === 'number' ? it.value.toLocaleString() : it.value}
            </span>
            <span className="dr-member-stat-label">{it.label}</span>
          </button>
        )
      })}
    </section>
  )
}

/* ---------- memberBenefits：会员权益（pageData 驱动） ---------- */
function CompMemberBenefits({ data }: { p?: any; data?: any }) {
  if (!data?.benefits?.length) return null
  const levelColor = data.levelThemeColor || '#1e3a8a'

  const iconMap: Record<string, any> = {
    Discount: Percent, Star, Ticket, Van: Car, Service: ShieldCheck,
    Gift, Crown, Sparkles, Coins, ShieldCheck, Car, Award, TrendingUp, ShieldAlert,
  }

  return (
    <section className="dr-member-benefits">
      <div className="dr-section-head">
        <div className="dr-section-title">
          <span className="dr-accent-bar" style={{ background: `linear-gradient(180deg, ${levelColor}, #3b82f6)` }} />
          <Crown size={17} />
          <span>会员权益</span>
          <span className="dr-level-tag" style={{ color: levelColor }}>· {data.levelName}</span>
        </div>
      </div>
      <div className="dr-benefit-list">
        {(data.benefits as any[]).map((b: any, i: number) => {
          if (typeof b === 'string') {
            return (
              <div key={i} className="dr-benefit">
                <span className="dr-benefit-dot" style={{ background: levelColor }}><Crown size={12} /></span>
                <span className="dr-benefit-text">{b}</span>
              </div>
            )
          }
          const Icon = iconMap[b.icon] || Crown
          return (
            <div key={b.code || i} className="dr-benefit">
              <span className="dr-benefit-dot" style={{ background: levelColor }}><Icon size={12} /></span>
              <span className="dr-benefit-text">
                {b.name}
                {b.value && <span className="dr-benefit-value">{b.value}</span>}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* ---------- memberMenu：菜单列表（props.items 配置） ---------- */
function CompMemberMenu({ p, data }: { p: any; data?: any }) {
  const title = p.title || ''
  // 未配置 items 时使用默认菜单（投诉反馈为固定入口）
  const DEFAULT_MEMBER_MENU = [
    { label: '我的卡券', icon: 'Ticket', route: '/coupons' },
    { label: '我的积分', icon: 'Coins', route: '/points' },
    { label: '停车缴费', icon: 'ParkingCircle', route: '/parking' },
    { label: '投诉反馈', icon: 'ShieldCheck', route: '/complaint' },
    { label: '联系客服', icon: 'Headphones', route: '/online-service' },
  ]
  const items = (p.items && p.items.length) ? p.items : DEFAULT_MEMBER_MENU

  const iconMap: Record<string, any> = {
    Crown, Coins, Ticket, Package, Wallet, Edit3, CalendarCheck, Bell,
    ShieldCheck, Headphones, Settings, Building2, Users, ClipboardList,
    Vote, Calendar, Gift, UserPlus, Heart, Star, Sparkles, Percent, Award,
    LogOut,
  }

  return (
    <section className="dr-member-menu">
      {title && (
        <div className="dr-section-head">
          <div className="dr-section-title">
            <span className="dr-accent-bar" />
            <span>{title}</span>
          </div>
        </div>
      )}
      {items.map((m: any, i: number) => {
        const Icon = iconMap[m.icon] || Sparkles
        const isLogout = m.route === '__logout__' || m.action === 'logout'
        return (
          <button
            key={m.label || i}
            className="dr-member-menu-item"
            onClick={() => {
              if (isLogout) {
                data?.__actions?.logout?.()
              } else {
                handleLink('route', m.route || m.link, m.label)
              }
            }}
          >
            <span className="dr-member-menu-icon" style={isLogout ? { color: '#ef4444', background: 'linear-gradient(135deg,#fef2f2,#fee2e2)' } : undefined}>
              <Icon size={18} />
            </span>
            <span className="dr-member-menu-label" style={isLogout ? { color: '#ef4444', fontWeight: 600 } : undefined}>{m.label}</span>
            <ChevronRight size={16} className="dr-member-menu-arrow" />
          </button>
        )
      })}
    </section>
  )
}

/* ---------- memberProfile：我的资料（pageData 驱动） ---------- */
function CompMemberProfile({ data }: { p?: any; data?: any }) {
  if (!data) return null
  const hasAny = data.registerSource || data.guide || data.gender || data.age > 0 || data.birthday ||
    data.mailProvince || data.mailCity || data.mailDistrict || data.mailDetail
  if (!hasAny) return null

  const fields = [
    { label: '注册来源', value: data.registerSource },
    { label: '推荐人', value: data.guide },
    { label: '性别', value: data.gender },
    { label: '年龄', value: data.age > 0 ? `${data.age}岁` : null },
    { label: '生日', value: data.birthday },
  ].filter((f) => f.value)

  const address = [data.mailProvince, data.mailCity, data.mailDistrict, data.mailDetail].filter(Boolean).join(' ')

  return (
    <section className="dr-member-profile">
      <div className="dr-section-head">
        <div className="dr-section-title">
          <span className="dr-accent-bar" />
          <Edit3 size={16} />
          <span>我的资料</span>
        </div>
      </div>
      <div className="dr-profile-grid">
        {fields.map((f) => (
          <div key={f.label} className="dr-profile-item">
            <span className="dr-profile-label">{f.label}</span>
            <span className="dr-profile-value">{f.value}</span>
          </div>
        ))}
        {address && (
          <div className="dr-profile-item dr-profile-item-full">
            <span className="dr-profile-label">邮寄地址</span>
            <span className="dr-profile-value">{address}</span>
          </div>
        )}
      </div>
    </section>
  )
}

/* ---------- quickActions：快捷入口（props.items 配置） ---------- */
function CompQuickActions({ p }: { p: any }) {
  const items = p.items || []

  // 兼容两套字段格式：
  //   decorSeed: { name, linkValue, icon }
  //   老格式:     { label, link, route, icon }
  const iconMap: Record<string, any> = {
    Car, Building2, Ticket, ShieldCheck, Sparkles, Calendar, Gift,
    Coins, Crown, Star, Package, Wallet,
    // decorSeed / nav 组件用的 lucide-react 图标
    ParkingCircle: Car, CalendarCheck: Calendar,
    Store: Building2, Bell: Star, UserPlus, Megaphone,
    Wrench: Package, ClipboardList, Headphones, Settings, LogOut,
    CheckCircle, Award, BarChart3, FileText, Filter, CheckSquare,
  }

  return (
    <nav className="dr-quick-actions">
      {items.map((it: any, i: number) => {
        const name = it.name || it.label || ''
        const link = it.linkValue || it.link || it.route || ''
        const Icon = iconMap[it.icon] || Sparkles
        return (
          <button
            key={name || i}
            className="dr-quick-item"
            onClick={() => handleLink(it.linkType || 'route', link, name)}
          >
            <div className="dr-quick-icon" style={{ background: it.color || 'linear-gradient(135deg,#1e3a8a,#0f172a)' }}>
              <Icon size={20} />
            </div>
            <span className="dr-quick-label">{name}</span>
          </button>
        )
      })}
    </nav>
  )
}

/* ---------- activityList：活动列表（props.items 配置） ---------- */
function CompActivityList({ p }: { p: any }) {
  let items: any[] = p.items || []
  // filter 模式：从 localStorage 读指定类型活动
  if (p.filter) {
    try {
      const raw = localStorage.getItem('hw_activity_list')
      if (raw) {
        const all = JSON.parse(raw)
        items = all.filter((a: any) => a.category === p.filter || a.scope === p.filter)
      }
    } catch { /* ignore */ }
  }

  return (
    <div className="dr-activity-list">
      {items.map((act: any, i: number) => (
        <div
          key={act.id || i}
          className="dr-activity-card"
          onClick={() => handleLink('route', act.link || act.route, act.title)}
        >
          <div className="dr-activity-icon" style={{ background: act.typeColor || 'linear-gradient(135deg,#f59e0b,#ef4444)' }}>
            {act.icon || '🎉'}
          </div>
          <div className="dr-activity-info">
            <div className="dr-activity-title-row">
              <span className="dr-activity-title">{act.title}</span>
              {act.status && <span className={`dr-badge dr-badge-${act.status}`}>{act.status}</span>}
            </div>
            <div className="dr-activity-desc">{act.description || act.desc || ''}</div>
            {(act.reward?.points || act.reward?.coupons) && (
              <div className="dr-activity-reward">
                {act.reward.points && <span className="dr-reward-tag">🎁 {act.reward.points}积分</span>}
                {act.reward.coupons && <span className="dr-reward-tag">🎫 {act.reward.coupons}张券</span>}
              </div>
            )}
            {act.deadline && (
              <div className="dr-activity-deadline">
                <Clock size={12} /> 截止：{act.deadline}
              </div>
            )}
          </div>
          <ChevronRight className="dr-activity-arrow" size={18} />
        </div>
      ))}
    </div>
  )
}

/* ==================== TopBar 顶栏（分类 tab + 搜索 + 设置 + 铃铛 + 头像） ==================== */
function CompTopBar({ p }: { p: any }) {
  const tabs: { name: string; linkValue: string }[] = p.tabs || [
    { name: '商场', linkValue: '/home' },
    { name: '社区', linkValue: '/community' },
    { name: '租房', linkValue: '/rental' },
  ]
  const showSearch = p.showSearch !== false
  const showBell = p.showBell !== false
  const showSettings = p.showSettings !== false
  const showAvatar = p.showAvatar !== false

  // 读未读数（从 localStorage）
  let unreadCount = 0
  try {
    const raw = localStorage.getItem('hw_member_messages')
    if (raw) {
      const parsed = JSON.parse(raw)
      unreadCount = parsed.unreadCount || 0
    }
  } catch { /* ignore */ }

  const path = window.location.hash.replace('#', '')
  const activeTab = tabs.find(t => path === t.linkValue || path.startsWith(t.linkValue + '/')) || tabs[0]

  return (
    <div className="dr-topbar">
      {/* 分类 tab */}
      <div className="dr-topbar-tabs">
        {tabs.map(tab => (
          <div
            key={tab.linkValue}
            className={`dr-topbar-tab ${activeTab?.linkValue === tab.linkValue ? 'is-active' : ''}`}
            onClick={() => handleLink('route', tab.linkValue, tab.name)}
          >
            {tab.name}
          </div>
        ))}
      </div>

      {/* 右侧按钮组 */}
      <div className="dr-topbar-right">
        {showSearch && (
          <div className="dr-topbar-btn" onClick={() => handleLink('route', '/search', '搜索')} aria-label="搜索">
            <Search size={18} />
          </div>
        )}
        {showBell && (
          <div className="dr-topbar-btn" onClick={() => handleLink('route', '/messages', '消息')} aria-label="消息">
            <Bell size={18} />
            {unreadCount > 0 && <span className="dr-topbar-badge">{unreadCount > 99 ? '99+' : unreadCount}</span>}
          </div>
        )}
        {showSettings && (
          <div className="dr-topbar-btn" onClick={() => Toast.show({ content: '设置·敬请期待' })} aria-label="设置">
            <Settings size={18} />
          </div>
        )}
        {showAvatar && (
          <div className="dr-topbar-btn dr-topbar-avatar" onClick={() => handleLink('route', '/member', '我的')} aria-label="我的">
            <User size={18} />
          </div>
        )}
      </div>
    </div>
  )
}

/* ==================== LocationBar 定位条 ==================== */
function CompLocationBar({ p }: { p: any }) {
  // 多商业体：点击定位条弹出商业体选择弹层（未配置 linkValue 跳转时）
  const [pickerOpen, setPickerOpen] = React.useState(false)
  const [current, setCurrent] = React.useState(getCurrentComplex())
  const complexes = getComplexList()
  const currentLabel = React.useMemo(() => {
    const hit = complexes.find((c) => c.name === current)
    if (hit) return hit.label
    return p.location || '洋湖水街'
  }, [current, p.location])

  function handlePick(name: string, label: string) {
    setCurrent(name)
    setCurrentComplex(name)
    // 通知首页按新商业体重新渲染
    window.dispatchEvent(new CustomEvent('hw_complex_change'))
    setPickerOpen(false)
    Toast.show({ content: `已切换到${label}`, icon: 'success' })
  }

  return (
    <>
      <div
        className="dr-locationbar"
        onClick={() => {
          if (p.clickable !== false && !p.linkValue) setPickerOpen(true)
          else handleLink('route', p.linkValue || '', '切换城市')
        }}
      >
        {p.showIcon !== false && <MapPin size={14} className="dr-locationbar-icon" />}
        <span className="dr-locationbar-text">{currentLabel}</span>
        {p.clickable !== false && <ChevronDown size={12} className="dr-locationbar-arrow" />}
      </div>
      <Popup
        visible={pickerOpen}
        onMaskClick={() => setPickerOpen(false)}
        bodyStyle={{ borderTopLeftRadius: 16, borderTopRightRadius: 16, padding: '16px 16px 20px' }}
      >
        <div className="dr-complex-picker">
          <div className="dr-cp-title">选择商业体</div>
          {complexes.map((c) => {
            const active = c.name === current
            return (
              <div
                key={c.name}
                className={`dr-cp-item ${active ? 'on' : ''}`}
                onClick={() => handlePick(c.name, c.label)}
              >
                <div className="dr-cp-info">
                  <div className="dr-cp-name">{c.label}</div>
                  <div className="dr-cp-sub">{c.name}</div>
                </div>
                {active && <CheckCircle size={18} color="#6366f1" />}
              </div>
            )
          })}
        </div>
      </Popup>
    </>
  )
}

/* ==================== LeftImageRightCards 左图 + 右侧品牌卡 ==================== */
function CompLeftImageRightCards({ p }: { p: any }) {
  const cards: { title: string; subtitle?: string; tag?: string; bgColor?: string; image?: string; linkValue?: string }[] = p.cards || [
    { title: '费大厨', subtitle: '湖南菜', tag: '全场菜品5折起', bgColor: '#DC2626', linkValue: '/shop-detail' },
    { title: 'STARBUCKS', subtitle: '咖啡', tag: '买一送一', bgColor: '#1E3A2E', linkValue: '/shop-detail' },
  ]
  // 天街风：左侧日历风月活动预告长卡 + 右侧图片新店卡
  if (p.theme === 'calendar') {
    const entries: { icon?: string; text: string; sub?: string }[] = p.entries || [
      { text: '数码品类满199减20', sub: '9.06 - 9.09' },
      { text: '咖啡月卡 · 9.9 元', sub: '9.10 - 9.19' },
    ]
    return (
      <div className="dr-lirc-cal" style={{ marginTop: p.marginTop ?? 0, marginBottom: p.marginBottom ?? 12 }}>
        {/* 左：月活动预告日历卡 */}
        <div className="dr-cal-card" onClick={() => handleLink('route', p.linkValue || '/activity-signup', '月活动预告')}>
          <div className="dr-cal-year">{p.year || '2026'}</div>
          <div className="dr-cal-month">{p.month || '09'}</div>
          <div className="dr-cal-entries">
            {entries.map((e, i) => (
              <div key={i} className="dr-cal-entry">
                <span className="dr-cal-entry-dot" />
                <div className="dr-cal-entry-txt">
                  <div className="dr-cal-entry-t">{e.text}</div>
                  {e.sub && <div className="dr-cal-entry-s">{e.sub}</div>}
                </div>
              </div>
            ))}
          </div>
          <div className="dr-cal-foot">
            <div className="dr-cal-title">{p.title || '09月活动预告'}</div>
            {p.subtitle && <div className="dr-cal-sub">{p.subtitle}</div>}
          </div>
        </div>
        {/* 右：新店开业图片卡 */}
        <div className="dr-cal-right">
          {cards.map((c, i) => (
            <div key={i} className="dr-cal-shop" style={{ background: c.image ? undefined : (c.bgColor || 'linear-gradient(135deg,#f59e0b,#ef4444)') }}
              onClick={() => handleLink('route', c.linkValue || '/shop-detail', c.title)}>
              {c.image && <div className="dr-cal-shop-img" style={{ backgroundImage: `url(${c.image})` }} />}
              <div className="dr-cal-shop-badge">新店开业</div>
              <div className="dr-cal-shop-name">{c.title}</div>
              {c.tag && <div className="dr-cal-shop-tag">{c.tag}</div>}
            </div>
          ))}
        </div>
      </div>
    )
  }
  return (
    <div className="dr-lirc">
      {/* 左侧大图 */}
      <div className="dr-lirc-left" onClick={() => handleLink('route', p.linkValue || '', '嗨购节')}>
        <div className="dr-lirc-left-img" style={{ background: p.image ? `url(${p.image}) center/cover` : 'linear-gradient(135deg, #8B5CF6, #EC4899)' }}>
          <div className="dr-lirc-left-overlay">
            <div className="dr-lirc-left-title">{p.title || '首届嗨购节'}</div>
            {p.subtitle && <div className="dr-lirc-left-sub">{p.subtitle}</div>}
            <div className="dr-lirc-left-action">
              {p.actionText || '前往查看'} →
            </div>
          </div>
        </div>
      </div>

      {/* 右侧品牌卡 */}
      <div className="dr-lirc-right">
        <div className="dr-lirc-right-title">{p.rightTitle || '新店开业'}</div>
        {cards.map((c, i) => (
          <div
            key={i}
            className="dr-lirc-card"
            style={{ background: c.bgColor || '#6366F1' }}
            onClick={() => handleLink('route', c.linkValue || '', c.title)}
          >
            <div className="dr-lirc-card-main">
              <div className="dr-lirc-card-title">{c.title}</div>
              {c.subtitle && <div className="dr-lirc-card-sub">{c.subtitle}</div>}
            </div>
            {c.tag && <div className="dr-lirc-card-tag">{c.tag}</div>}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ==================== DoubleBlock 左右双块 ==================== */
function CompDoubleBlock({ p }: { p: any }) {
  const left = p.left || { icon: Gift, title: '8月活动', points: '32999', linkValue: '/activity-signup' }
  const right = p.right || { icon: Coins, title: '5200积分商品', points: '', linkValue: '/mall' }

  const LeftIcon = ICON_MAP[left.icon as string] || Gift
  const RightIcon = ICON_MAP[right.icon as string] || Coins

  return (
    <div className="dr-doubleblock">
      {/* 左块 */}
      <div
        className="dr-db-item dr-db-left"
        style={{ background: left.bgColor || 'linear-gradient(135deg, #6366F1, #8B5CF6)' }}
        onClick={() => handleLink('route', left.linkValue || '', left.title)}
      >
        <div className="dr-db-icon"><LeftIcon size={28} /></div>
        <div className="dr-db-body">
          <div className="dr-db-title">{left.title}</div>
          {left.points && <div className="dr-db-points">{left.points}<Heart size={12} className="dr-db-heart" /></div>}
        </div>
      </div>

      {/* 右块 */}
      <div
        className="dr-db-item dr-db-right"
        style={{ background: right.bgColor || 'linear-gradient(135deg, #F59E0B, #EF4444)' }}
        onClick={() => handleLink('route', right.linkValue || '', right.title)}
      >
        <div className="dr-db-icon"><RightIcon size={28} /></div>
        <div className="dr-db-body">
          <div className="dr-db-title">{right.title}</div>
          {right.points && <div className="dr-db-points">{right.points} 积分</div>}
        </div>
      </div>
    </div>
  )
}

/** ========== CompPointsHeader —— 积分商城专属大卡 ========== */
function CompPointsHeader({ p }: { p: any }) {
  // 优先从 window.__MINIA_PAGE_DATA__ 或 window 全局读，fallback 到 p.points 或默认
  let points = 26868
  try {
    const anyWin = window as any
    if (anyWin.__MINIA_PAGE_DATA__?.total != null) points = Number(anyWin.__MINIA_PAGE_DATA__.total)
    else if (anyWin.__USER_POINTS__ != null) points = Number(anyWin.__USER_POINTS__)
    else if (p.points != null) points = Number(p.points)
    else {
      // 尝试从 request mock 兜底数据读
      const seed = localStorage.getItem('mid_autumn_points_seeded')
      if (seed) points = 26868
    }
  } catch { /* ignore */ }

  const gradient = p.gradient || 'linear-gradient(135deg, #065F46 0%, #047857 50%, #10B981 100%)'
  const title = p.title || '我的积分'
  const detailLink = p.detailLink || '/points-history'

  return (
    <div
      className="dr-points-header"
      style={{ background: gradient }}
      onClick={() => {
        if (detailLink) {
          try { window.location.hash = '#/' + detailLink.replace(/^\//, '') } catch {}
        }
      }}
    >
      {/* 金币装饰 SVG — 右上角大号 */}
      <div className="dr-points-coin-decor" aria-hidden>
        <svg viewBox="0 0 120 120" width="120" height="120" fill="none">
          <defs>
            <radialGradient id="coinGrad" cx="35%" cy="35%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="60%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="52" fill="url(#coinGrad)" stroke="#92400E" strokeWidth="2" />
          <circle cx="60" cy="60" r="42" fill="none" stroke="#FCD34D" strokeWidth="1.5" opacity="0.7" />
          <circle cx="60" cy="60" r="48" fill="none" stroke="#FBBF24" strokeWidth="1" opacity="0.5" strokeDasharray="3 4" />
          <text x="60" y="72" textAnchor="middle" fontSize="36" fontWeight="900" fill="#78350F" fontFamily="serif">★</text>
        </svg>
      </div>

      {/* 次级金币装饰 */}
      <div className="dr-points-coin-decor-small" aria-hidden>
        <svg viewBox="0 0 60 60" width="48" height="48">
          <defs>
            <radialGradient id="coinGradS" cx="35%" cy="35%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#D97706" />
            </radialGradient>
          </defs>
          <circle cx="30" cy="30" r="26" fill="url(#coinGradS)" stroke="#92400E" strokeWidth="1.5" />
          <text x="30" y="38" textAnchor="middle" fontSize="18" fontWeight="900" fill="#78350F" fontFamily="serif">★</text>
        </svg>
      </div>

      <div className="dr-points-body">
        <div className="dr-points-label">{title}</div>
        <div className="dr-points-number">{points.toLocaleString()}</div>
        {p.showDetailLink !== false && (
          <div className="dr-points-detail">
            积分明细 <ChevronRight size={12} />
          </div>
        )}
      </div>
    </div>
  )
}

/* ===================== 样式 ===================== */

export function DecorationRendererStyles() {
  return <style>{`

    /* ==================== 全局容器 ==================== */
    .dr-root {
      display: flex; flex-direction: column;
      padding: 12px 0 24px;
    }
    .dr-empty { padding: 80px 20px; display: flex; justify-content: center; }
    .dr-empty-placeholder { text-align: center; color: var(--ink-3); }
    .dr-empty-icon { font-size: 40px; margin-bottom: 12px; }
    .dr-empty-text { font-size: 15px; font-weight: 600; color: var(--ink-2); }
    .dr-empty-hint { font-size: 12px; margin-top: 6px; }

    /* ==================== 通用标题 ==================== */
    .dr-title {
      margin: 4px 16px 12px; padding: 2px 0;
      display: flex; align-items: center; gap: 10px;
      font-size: 16px; font-weight: 700; color: var(--ink); letter-spacing: 0.5px;
    }
    .dr-title::before {
      content: ''; width: 4px; height: 16px; border-radius: 2px;
      background: linear-gradient(180deg, var(--gold-light), var(--gold-dark));
    }

    /* ==================== section-head 通用 ==================== */
    .dr-section-head { padding: 16px 16px 10px; }
    .dr-section-title {
      display: flex; align-items: center; gap: 8px;
      font-size: 16px; font-weight: 700; color: var(--ink); letter-spacing: 0.5px;
    }
    .dr-accent-bar {
      width: 4px; height: 16px; border-radius: 2px;
      background: linear-gradient(180deg, var(--gold-light), var(--gold-dark));
    }
    .dr-level-tag { font-size: 12px; font-weight: 500; }

    /* ==================== 公告条 ==================== */
    .dr-broadcast {
      margin: 0 16px 16px; padding: 11px 14px;
      background: linear-gradient(135deg, var(--gold-soft), #F9F2E4);
      border-radius: var(--radius);
      display: flex; align-items: center; gap: 8px;
      font-size: 13px; color: var(--gold-deep); font-weight: 500;
      box-shadow: var(--shadow-sm);
    }

    /* ==================== 搜索栏 ==================== */
    .dr-search {
      margin: 4px 16px 16px; background: #fff; border-radius: var(--radius);
      box-shadow: var(--shadow-sm);
      display: flex; align-items: center; gap: 10px;
      padding: 0 14px; height: 42px;
    }
    .dr-search input { flex: 1; border: none; outline: none; background: none; font-size: 14px; color: var(--ink); }

    /* ==================== 轮播图 ==================== */
    .dr-carousel { margin: 0 16px 16px; border-radius: var(--radius-l); overflow: hidden; box-shadow: var(--shadow-lg); }
    .dr-carousel-slide {
      height: 160px; display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      font-size: 20px; font-weight: 700; color: #fff;
      text-shadow: 0 2px 8px rgba(0,0,0,.2); padding: 0 24px; text-align: center;
    }
    .dr-carousel-slide span { font-size: 13px; font-weight: 400; opacity: .9; margin-top: 6px; letter-spacing: 0.5px; }

    /* ==================== nav 快捷入口 ==================== */
    .dr-nav {
      margin: 0 16px 16px; background: #fff; border-radius: var(--radius-l);
      box-shadow: var(--shadow);
      display: grid; grid-template-columns: repeat(5, 1fr);
      padding: 18px 4px 14px; gap: 4px;
    }
    .dr-nav-item { border: none; background: none; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 4px 0; transition: transform .2s ease-out; }
    .dr-nav-item:active { transform: scale(.92); }
    .dr-nav-icon {
  width: 52px; height: 52px; border-radius: 16px;
  background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-size: 24px;
  box-shadow: 0 4px 10px rgba(59, 130, 246, 0.35);
  transition: transform .2s, box-shadow .2s;
}
.dr-nav-grid .dr-nav-item:nth-child(2) .dr-nav-icon { background: linear-gradient(135deg, #065f46 0%, #10b981 100%); box-shadow: 0 4px 10px rgba(16, 185, 129, 0.35); }
.dr-nav-grid .dr-nav-item:nth-child(3) .dr-nav-icon { background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%); box-shadow: 0 4px 10px rgba(168, 85, 247, 0.35); }
.dr-nav-grid .dr-nav-item:nth-child(4) .dr-nav-icon { background: linear-gradient(135deg, #b45309 0%, #f59e0b 100%); box-shadow: 0 4px 10px rgba(245, 158, 11, 0.35); }
    .dr-nav-name { font-size: 12px; color: var(--ink-2); font-weight: 500; text-align: center; }

    /* ==================== labelNav ==================== */
    .dr-labelnav { margin: 0 16px 16px; background: #fff; border-radius: var(--radius); padding: 4px; display: flex; flex-wrap: wrap; gap: 8px; }
    .dr-labelnav { padding: 0 14px; display: flex; gap: 24px; border-bottom: 1px solid #F1F5F9; }
.dr-labelnav-item {
  padding: 10px 0; color: #64748B; font-size: 14px; font-weight: 600; cursor: pointer;
  border: none; background: transparent; position: relative; transition: color .2s;
}
.dr-labelnav-item:hover { color: #334155; }
.dr-labelnav-item.is-active, .dr-labelnav-item.active { color: #0F172A; font-weight: 800; font-size: 15px; }
.dr-labelnav-item.is-active::after, .dr-labelnav-item.active::after {
  content: ''; position: absolute; left: 50%; bottom: -1px; transform: translateX(-50%);
  width: 24px; height: 3px; border-radius: 2px;
  background: linear-gradient(90deg, #6366f1, #8b5cf6);
}

    /* ==================== imageLabel ==================== */
    .dr-image-label { margin: 0 16px 16px; background: #fff; border-radius: var(--radius); box-shadow: var(--shadow); overflow: hidden; }
    .dr-image-label-img { height: 120px; background: linear-gradient(135deg, var(--gold-light), var(--gold)); }
    .dr-image-label-text { padding: 10px 14px; font-size: 14px; font-weight: 600; color: var(--ink); }

    /* ==================== hotarea ==================== */
    .dr-hotarea { margin: 0 16px 16px; padding: 24px; background: #fff; border-radius: var(--radius); border: 1px dashed var(--border); text-align: center; color: var(--ink-3); font-size: 13px; }

    /* ==================== coupon ==================== */
    .dr-coupon { margin: 0 16px 16px; background: #fff; border-radius: var(--radius-l); box-shadow: var(--shadow); overflow: hidden; }
    .dr-coupon-slide { padding: 16px; display: flex; gap: 12px; }
    .dr-coupon-card {
      flex: 1; padding: 14px; border-radius: 12px;
      background: linear-gradient(135deg, var(--gold), var(--gold-deep));
      color: #fff; text-align: center; position: relative; overflow: hidden;
    }
    .dr-coupon-card::before { content: ''; position: absolute; top: -10px; right: -10px; width: 60px; height: 60px; border-radius: 50%; background: rgba(255,255,255,.12); }
    .dr-coupon-face { font-size: 22px; font-weight: 800; letter-spacing: -1px; }
    .dr-coupon-face small { font-size: 12px; font-weight: 500; margin-right: 2px; }
    .dr-coupon-name { font-size: 12px; opacity: .9; margin-top: 4px; font-weight: 500; }
    .dr-coupon-thumb { font-size: 11px; opacity: .75; margin-top: 2px; }

    /* ==================== goods / 商品 ==================== */
    .dr-goods { margin: 0 16px 16px; background: #fff; border-radius: var(--radius-l); box-shadow: var(--shadow); padding: 16px; }
    .dr-goods-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
    .dr-goods-card { background: var(--bg-soft); border-radius: var(--radius); overflow: hidden; transition: transform .2s ease-out; cursor: pointer; }
    .dr-goods-card:active { transform: scale(.98); }
    .dr-goods-img { height: 120px; background: linear-gradient(135deg, var(--gold-soft), var(--gold-light)); display: flex; align-items: center; justify-content: center; font-size: 32px; }
    .dr-goods-body { padding: 10px 12px 12px; }
    .dr-goods-name { font-size: 13px; font-weight: 600; color: var(--ink); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; line-height: 1.4; }
    .dr-goods-price { margin-top: 8px; color: var(--gold-deep); font-size: 17px; font-weight: 700; letter-spacing: -0.5px; }
    .dr-goods-price small { font-size: 12px; font-weight: 500; }
    .dr-goods-tag { display: inline-block; margin-top: 6px; padding: 2px 8px; border-radius: 10px; background: var(--gold-soft); color: var(--gold-deep); font-size: 11px; font-weight: 500; }

    /* ==================== limitedDiscount 秒杀 ==================== */
    .dr-limited { margin: 0 16px 16px; background: linear-gradient(135deg, var(--dark), var(--dark-soft)); border-radius: var(--radius-l); padding: 16px; color: #fff; box-shadow: var(--shadow-lg); }
    .dr-limited-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
    .dr-limited-title { display: flex; align-items: center; gap: 6px; font-size: 16px; font-weight: 700; letter-spacing: 0.5px; }
    .dr-limited-title .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--gold); box-shadow: 0 0 12px var(--gold); }
    .dr-limited-timer { display: flex; align-items: center; gap: 4px; font-size: 12px; opacity: .85; }
    .dr-limited-timer .num { background: rgba(255,255,255,.15); padding: 2px 6px; border-radius: 4px; font-variant-numeric: tabular-nums; }
    .dr-limited-list { display: flex; gap: 12px; overflow-x: auto; }
    .dr-limited-item { flex-shrink: 0; width: 100px; background: rgba(255,255,255,.08); border-radius: var(--radius); padding: 8px; }
    .dr-limited-img { height: 80px; border-radius: 8px; background: linear-gradient(135deg, var(--gold), var(--gold-dark)); display: flex; align-items: center; justify-content: center; font-size: 24px; }
    .dr-limited-name { font-size: 12px; margin-top: 6px; opacity: .95; }
    .dr-limited-price { font-size: 15px; font-weight: 700; color: var(--gold-light); margin-top: 2px; }

    /* ==================== goodsWaterfall ==================== */
    .dr-waterfall { margin: 0 16px 16px; display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
    .dr-waterfall-card { background: #fff; border-radius: var(--radius); box-shadow: var(--shadow-sm); overflow: hidden; }
    .dr-waterfall-img { height: 110px; background: linear-gradient(135deg, var(--gold-soft), var(--gold-light)); display: flex; align-items: center; justify-content: center; font-size: 28px; }
    .dr-waterfall-body { padding: 10px 12px 12px; }
    .dr-waterfall-name { font-size: 13px; font-weight: 600; color: var(--ink); }
    .dr-waterfall-price { font-size: 16px; font-weight: 700; color: var(--gold-deep); margin-top: 4px; }

    /* ==================== image / singleImage ==================== */
    .dr-image { margin: 0 16px 16px; height: 140px; border-radius: var(--radius-l); background: linear-gradient(135deg, var(--gold-soft), var(--gold-light)); display: flex; align-items: center; justify-content: center; color: var(--gold-deep); font-size: 14px; font-weight: 500; box-shadow: var(--shadow-sm); }
    .dr-single-img { margin: 0 16px 16px; height: 100px; border-radius: var(--radius); background: #fff; display: flex; align-items: center; justify-content: center; color: var(--ink-3); }

    /* ==================== carouselTheme ==================== */
    .dr-carousel-theme { margin: 0 16px 16px; padding: 18px; background: linear-gradient(135deg, var(--dark), var(--dark-soft)); border-radius: var(--radius-l); color: var(--gold-light); box-shadow: var(--shadow-lg); }
    .dr-theme-label { font-size: 12px; opacity: .6; }
    .dr-theme-name { font-size: 18px; font-weight: 700; margin-top: 4px; letter-spacing: 0.5px; }

    /* ==================== video ==================== */
    .dr-video { margin: 0 16px 16px; height: 160px; border-radius: var(--radius-l); background: linear-gradient(135deg, var(--dark), var(--dark-soft)); display: flex; align-items: center; justify-content: center; color: #fff; flex-direction: column; gap: 10px; }
    .dr-video-play { opacity: .7; }
    .dr-video-url { font-size: 11px; opacity: .5; }

    /* ==================== memberInfo ==================== */
    .dr-member-info-card { margin: 0 16px 16px; background: linear-gradient(135deg, var(--dark), var(--dark-soft)); border-radius: var(--radius-l); color: #fff; padding: 20px; box-shadow: var(--shadow-lg); }
    .dr-member-info-top { display: flex; align-items: center; gap: 14px; }
    .dr-member-info-avatar { width: 48px; height: 48px; border-radius: 50%; background: var(--gold); color: var(--dark); display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: 700; }
    .dr-member-info-name { font-size: 17px; font-weight: 700; }
    .dr-member-info-level { font-size: 12px; padding: 2px 10px; border-radius: 20px; background: rgba(255,255,255,.15); margin-top: 4px; display: inline-block; }
    .dr-member-info-stats { margin-top: 16px; padding-top: 14px; border-top: 1px solid rgba(255,255,255,.12); display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; }
    .dr-member-stat-num { font-size: 18px; font-weight: 700; color: var(--gold-light); }
    .dr-member-stat-label { font-size: 11px; opacity: .6; margin-top: 2px; }

    /* ==================== parking ==================== */
    .dr-parking { margin: 0 16px 16px; padding: 16px; background: #fff; border-radius: var(--radius-l); box-shadow: var(--shadow); }
    .dr-parking-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
    .dr-parking-title { font-size: 15px; font-weight: 700; color: var(--ink); }
    .dr-parking-link { font-size: 12px; color: var(--gold-deep); }
    .dr-parking-bodies { display: flex; flex-direction: column; gap: 8px; }
    .dr-parking-body { padding: 12px; border-radius: var(--radius); background: var(--gold-soft); }
    .dr-parking-num { font-size: 16px; font-weight: 700; color: var(--ink); letter-spacing: 2px; }
    .dr-parking-zone { font-size: 12px; color: var(--ink-2); margin-top: 4px; }
    .dr-parking-enter { font-size: 11px; color: var(--ink-3); margin-top: 4px; }

    /* ==================== memberCard ==================== */
    .dr-member-card { position: relative; margin: 0 16px 16px; padding: 24px 22px 18px; border-radius: var(--radius-xl); color: #fff; overflow: hidden; box-shadow: var(--shadow-gold); min-height: 220px; }
    .dr-member-card.dr-skeleton { background: linear-gradient(135deg, var(--gold-soft), var(--border)); color: var(--ink-3); display: flex; align-items: center; justify-content: center; }
    .dr-member-card-glow { position: absolute; top: -40%; right: -30%; width: 220px; height: 220px; background: radial-gradient(circle, rgba(255,255,255,.22), transparent 70%); border-radius: 50%; pointer-events: none; }
    .dr-member-top { display: flex; align-items: center; gap: 16px; }
    .dr-member-avatar { width: 60px; height: 60px; border-radius: 50%; background: rgba(255,255,255,.28); border: 2px solid rgba(255,255,255,.45); display: flex; align-items: center; justify-content: center; font-size: 26px; font-weight: 700; color: #fff; overflow: hidden; flex-shrink: 0; }
    .dr-member-avatar img { width: 100%; height: 100%; object-fit: cover; }
    .dr-member-info { flex: 1; min-width: 0; }
    .dr-member-name-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .dr-member-name { font-size: 19px; font-weight: 700; margin: 0; text-shadow: 0 1px 4px rgba(0,0,0,.15); letter-spacing: 0.5px; }
    .dr-member-level-badge { display: inline-flex; align-items: center; gap: 3px; padding: 3px 11px; border-radius: 20px; font-size: 11px; font-weight: 600; color: var(--dark); box-shadow: 0 2px 8px rgba(0,0,0,.15); }
    .dr-member-phone { font-size: 13px; opacity: .85; margin: 5px 0 0; }
    .dr-member-cardno { font-size: 11px; opacity: .55; margin: 2px 0 0; letter-spacing: 1.5px; }
    .dr-member-progress { margin-top: 18px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,.15); }
    .dr-member-progress-head { display: flex; justify-content: space-between; align-items: center; font-size: 12px; opacity: .88; }
    .dr-member-progress-cur { display: inline-flex; align-items: center; gap: 4px; font-weight: 500; }
    .dr-member-progress-next { font-size: 11px; opacity: .75; }
    .dr-member-progress-bar { margin-top: 10px; height: 6px; border-radius: 3px; background: rgba(255,255,255,.2); overflow: hidden; }
    .dr-member-progress-fill { height: 100%; border-radius: 3px; transition: width .4s ease; }
    .dr-member-warning { margin-top: 14px; padding: 10px 14px; background: rgba(255,245,220,.96); color: var(--gold-deep); border-radius: var(--radius); font-size: 12px; display: flex; align-items: flex-start; gap: 8px; border: 1px solid rgba(201,168,106,.3); }
    .dr-member-warning b { color: var(--gold-dark); font-weight: 700; }

    /* ==================== memberProfile ==================== */
    .dr-member-profile { margin: 0 16px 16px; background: #fff; border-radius: var(--radius-l); box-shadow: var(--shadow); overflow: hidden; }
    .dr-profile-grid { display: grid; grid-template-columns: 1fr 1fr; padding: 4px 16px 14px; gap: 12px 16px; }
    .dr-profile-item { display: flex; flex-direction: column; gap: 3px; }
    .dr-profile-item-full { grid-column: 1 / -1; }
    .dr-profile-label { font-size: 12px; color: var(--ink-3); }
    .dr-profile-value { font-size: 14px; color: var(--ink); font-weight: 500; }

    /* ==================== memberStats ==================== */
    .dr-member-stats { margin: 0 16px 16px; background: #fff; border-radius: var(--radius-l); box-shadow: var(--shadow); display: grid; grid-template-columns: repeat(4, 1fr); padding: 18px 4px 14px; gap: 4px; }
    .dr-member-stat { border: none; background: none; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 6px 0; transition: transform .2s ease-out; }
    .dr-member-stat:active { transform: scale(.95); }
    .dr-member-stat-icon { width: 40px; height: 40px; border-radius: 12px; background: var(--gold-soft); color: var(--gold-deep); display: flex; align-items: center; justify-content: center; }
    .dr-member-stat-value { font-size: 17px; font-weight: 700; color: var(--ink); letter-spacing: -0.5px; }
    .dr-member-stat-label { font-size: 11px; color: var(--ink-3); font-weight: 500; }

    /* ==================== memberBenefits ==================== */
    .dr-member-benefits { margin: 0 16px 16px; background: #fff; border-radius: var(--radius-l); box-shadow: var(--shadow); overflow: hidden; }
    /* 圆形徽章横向排列 */
    .dr-benefit-list { padding: 4px 10px 14px; display: flex; flex-wrap: wrap; gap: 12px 8px; }
    .dr-benefit { flex: 1 1 calc(33.33% - 8px); min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px 6px; font-size: 12px; color: var(--ink-2); border-bottom: none; background: var(--gold-soft); border-radius: 14px; }
    .dr-benefit-dot { width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #fff; flex-shrink: 0; box-shadow: 0 4px 12px rgba(30,58,138,.25); }
    .dr-benefit-text { text-align: center; font-weight: 600; color: var(--ink); font-size: 12px; line-height: 1.4; }
    .dr-benefit-value { color: var(--gold); display: block; font-size: 11px; font-weight: 700; margin-top: 2px; }

    /* ==================== memberMenu ==================== */
    .dr-member-menu { margin: 0 16px 16px; background: #fff; border-radius: var(--radius-l); box-shadow: var(--shadow); overflow: hidden; }
    .dr-member-menu-item { width: 100%; border: none; background: none; cursor: pointer; display: flex; align-items: center; gap: 12px; padding: 15px 16px; text-align: left; font-size: 14px; color: var(--ink); font-weight: 500; transition: background .2s ease-out; }
    .dr-member-menu-item + .dr-member-menu-item { border-top: 1px solid var(--line); }
    .dr-member-menu-item:active { background: var(--bg-soft); }
    .dr-member-menu-icon { width: 34px; height: 34px; border-radius: 10px; background: var(--gold-soft); color: var(--gold-deep); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .dr-member-menu-label { flex: 1; }
    .dr-member-menu-arrow { color: var(--ink-4); }

    /* ==================== quickActions ==================== */
    .dr-quick-actions { margin: 0 16px 16px; background: #fff; border-radius: var(--radius-l); box-shadow: var(--shadow); display: grid; grid-template-columns: repeat(6, 1fr); padding: 18px 4px 14px; gap: 4px; }
    .dr-quick-item { border: none; background: none; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 7px; padding: 4px 0; transition: transform .2s ease-out; }
    .dr-quick-item:active { transform: scale(.92); }
    .dr-quick-icon { width: 42px; height: 42px; border-radius: 13px; color: #fff; display: flex; align-items: center; justify-content: center; box-shadow: 0 6px 14px rgba(0,0,0,.12); }
    .dr-quick-label { font-size: 11px; color: var(--ink-2); font-weight: 500; text-align: center; line-height: 1.3; }

    /* ==================== activityList ==================== */
    .dr-activity-list { margin: 0 16px 16px; display: flex; flex-direction: column; gap: 12px; }
    .dr-activity-card { background: #fff; border-radius: var(--radius-l); box-shadow: var(--shadow); padding: 16px; display: flex; align-items: center; gap: 14px; cursor: pointer; transition: all .2s ease-out; }
    .dr-activity-card:active { transform: scale(.98); box-shadow: var(--shadow-sm); }
    .dr-activity-icon { width: 50px; height: 50px; border-radius: 14px; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 24px; flex-shrink: 0; box-shadow: 0 4px 14px rgba(0,0,0,.12); }
    .dr-activity-info { flex: 1; min-width: 0; }
    .dr-activity-title-row { display: flex; align-items: center; gap: 8px; margin-bottom: 5px; }
    .dr-activity-title { font-size: 15px; font-weight: 700; color: var(--ink); }
    .dr-activity-desc { font-size: 12px; color: var(--ink-2); margin-bottom: 5px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; line-height: 1.5; }
    .dr-activity-reward { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 4px; }
    .dr-reward-tag { font-size: 11px; padding: 3px 10px; border-radius: 10px; background: var(--gold-soft); color: var(--gold-deep); font-weight: 500; }
    .dr-activity-deadline { font-size: 11px; color: var(--ink-3); display: flex; align-items: center; gap: 3px; }
    .dr-activity-arrow { color: var(--ink-4); flex-shrink: 0; }

    /* ==================== badge 状态 ==================== */
    .dr-badge { font-size: 11px; padding: 2px 10px; border-radius: 20px; font-weight: 600; }
    .dr-badge-pending { background: var(--gold-soft); color: var(--gold-deep); }
    .dr-badge-approved { background: #E7F5EF; color: var(--success); }
    .dr-badge-onGoing, .dr-badge-ongoing { background: #EFF4FE; color: var(--info); }
    .dr-badge-completed { background: var(--bg-soft); color: var(--ink-3); }

    /* ==================== TopBar 顶栏（紧凑化 —— 紧贴 banner） ==================== */
    .dr-topbar {
      display: flex; align-items: center; justify-content: space-between;
      padding: 6px 16px 2px; background: transparent;
      border-bottom: none; margin-bottom: 0;
    }
    .dr-topbar-tabs { display: flex; align-items: center; gap: 18px; flex: 1; }
    .dr-topbar-tab { font-size: 15px; font-weight: 500; color: #64748B; position: relative; cursor: pointer; padding: 4px 0; transition: color .2s; }
.dr-topbar-tab:hover { color: #334155; }
.dr-topbar-tab.is-active { color: #0F172A; font-weight: 800; font-size: 17px; }
.dr-topbar-tab.is-active::after { content: ''; position: absolute; left: 50%; bottom: -8px; transform: translateX(-50%); width: 28px; height: 3px; border-radius: 2px; background: linear-gradient(90deg, #6366f1, #8b5cf6); }
    .dr-topbar-right { display: flex; align-items: center; gap: 14px; }
    .dr-topbar-btn {
      position: relative; width: 32px; height: 32px;
      display: flex; align-items: center; justify-content: center;
      border-radius: 50%; background: rgba(255,255,255,0.6);
      color: #333; cursor: pointer; transition: all 0.2s;
    }
    .dr-topbar-btn:active { transform: scale(0.92); }
    .dr-topbar-badge {
      position: absolute; top: -2px; right: -2px;
      min-width: 16px; height: 16px; padding: 0 4px;
      background: #EF4444; color: #fff; font-size: 10px; font-weight: 700;
      border-radius: 8px; display: flex; align-items: center; justify-content: center;
    }

    /* ==================== LocationBar 定位条 ==================== */
    .dr-locationbar {
      display: flex; align-items: center; gap: 4px;
      padding: 4px 16px 6px; font-size: 13px; color: rgba(0,0,0,0.7);
      cursor: pointer;
    }
    .dr-locationbar-icon { color: #6366F1; }
    .dr-locationbar-text { font-weight: 500; }
    .dr-locationbar-arrow { color: rgba(0,0,0,0.4); }

    /* ==================== LeftImageRightCards 左图右侧品牌 ==================== */
    .dr-lirc {
      display: flex; gap: 10px; margin: 4px 16px 0;
    }
    .dr-lirc-left { flex: 1; min-width: 0; border-radius: 12px; overflow: hidden; }
    .dr-lirc-left-img { width: 100%; height: 120px; border-radius: 12px; }
    .dr-lirc-left-overlay {
      width: 100%; height: 100%; padding: 12px;
      display: flex; flex-direction: column; justify-content: flex-end;
      background: linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.7) 100%);
    }
    .dr-lirc-left-title { color: #fff; font-size: 16px; font-weight: 700; }
    .dr-lirc-left-sub { color: rgba(255,255,255,0.8); font-size: 12px; margin-top: 2px; }
    .dr-lirc-left-action { color: #fff; font-size: 12px; margin-top: 6px; font-weight: 500; }
    .dr-lirc-right { flex: 0 0 110px; display: flex; flex-direction: column; gap: 8px; }
    .dr-lirc-right-title { font-size: 12px; color: rgba(0,0,0,0.6); margin-bottom: 2px; font-weight: 500; }
    .dr-lirc-card {
      border-radius: 10px; padding: 8px 10px; color: #fff;
      display: flex; flex-direction: column; justify-content: center;
      min-height: 48px; cursor: pointer;
    }
    .dr-lirc-card-title { font-size: 13px; font-weight: 700; letter-spacing: 0.5px; }
    .dr-lirc-card-sub { font-size: 10px; opacity: 0.85; }
    .dr-lirc-card-tag { font-size: 10px; margin-top: 3px; background: rgba(255,255,255,0.2); padding: 2px 6px; border-radius: 4px; align-self: flex-start; }

    /* ==================== DoubleBlock 双块 ==================== */
    .dr-doubleblock { display: flex; gap: 10px; margin: 10px 16px 0; }
    .dr-db-item {
      flex: 1; border-radius: 12px; padding: 14px;
      display: flex; align-items: center; gap: 10px;
      color: #fff; cursor: pointer; min-height: 80px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    }
    .dr-db-item:active { transform: scale(0.98); }
    .dr-db-icon { opacity: 0.9; }
    .dr-db-body { flex: 1; min-width: 0; }
    .dr-db-title { font-size: 14px; font-weight: 700; }
    .dr-db-points { font-size: 12px; margin-top: 4px; opacity: 0.9; display: flex; align-items: center; gap: 3px; }
    .dr-db-heart { display: inline; }

    /* ===== CompTitle showMore ===== */
    .dr-title-more {
      display: inline-flex; align-items: center; gap: 2px;
      font-size: 12px; color: #9CA3AF; font-weight: 400;
    }

    /* ===== CompCoupon horizontal —— 积分商城横排券卡 ===== */
    .dr-coupon-horizontal {
      display: flex; gap: 12px; padding: 0 14px;
    }
    .dr-coupon-h-card {
      flex: 1; min-width: 0;
      background: linear-gradient(135deg, #FFF7ED 0%, #FED7AA 100%);
      border-radius: 12px;
      padding: 14px 14px 14px 0;
      display: flex; align-items: center; gap: 12px;
      cursor: pointer; position: relative; overflow: hidden;
      box-shadow: 0 2px 8px rgba(251, 146, 60, 0.15);
      border: 1px solid rgba(251, 146, 60, 0.25);
      transition: transform 0.2s;
    }
    .dr-coupon-h-card:active { transform: scale(0.97); }
    .dr-coupon-h-value {
      width: 76px; flex-shrink: 0;
      font-size: 28px; font-weight: 900;
      color: #EA580C; text-align: center;
      border-right: 1px dashed #FDBA74;
      padding-right: 12px;
      font-family: 'DIN Alternate', 'Oswald', sans-serif;
      line-height: 1;
    }
    .dr-coupon-h-body { flex: 1; min-width: 0; padding-left: 2px; }
    .dr-coupon-h-name {
      font-size: 13px; font-weight: 700; color: #7C2D12;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .dr-coupon-h-thr { font-size: 11px; color: #C2410C; margin-top: 2px; }
    .dr-coupon-h-expire { font-size: 10px; color: #FB923C; margin-top: 2px; }

    .dr-empty-tip { padding: 30px; text-align: center; color: #9CA3AF; font-size: 13px; }

    .dr-coupon-h-btn {
      flex-shrink: 0;
      background: linear-gradient(135deg, #F97316, #EA580C);
      color: #fff; font-size: 12px; font-weight: 700;
      border: none; border-radius: 14px; padding: 5px 12px;
      box-shadow: 0 2px 6px rgba(249, 115, 22, 0.3);
    }
    .dr-coupon-h-btn.is-use {
      background: linear-gradient(135deg, #10B981, #059669);
      box-shadow: 0 2px 6px rgba(16, 185, 129, 0.3);
    }
    .dr-coupon-expire { font-size: 10px; color: #9CA3AF; margin-top: 2px; }

    /* ===== GoodsWaterfall priceUnit + stock ===== */
    .dr-waterfall-price .dr-waterfall-unit {
      font-size: 11px; margin-right: 1px; font-weight: 500;
    }
    .dr-waterfall-stock {
      font-size: 11px; color: #9CA3AF; margin-top: 2px;
    }

    /* ===== CompPointsHeader —— 积分大卡 ===== */
    .dr-points-header {
      position: relative;
      margin: 0 14px 12px;
      padding: 20px 18px 22px;
      border-radius: 16px;
      overflow: hidden;
      cursor: pointer;
      box-shadow: 0 4px 16px rgba(5, 150, 105, 0.25);
      transition: transform 0.2s;
      min-height: 130px;
    }
    .dr-points-header:active { transform: scale(0.98); }
    .dr-points-coin-decor {
      position: absolute;
      top: -30px;
      right: -20px;
      opacity: 0.55;
      pointer-events: none;
      animation: pointsCoinFloat 6s ease-in-out infinite;
    }
    .dr-points-coin-decor-small {
      position: absolute;
      bottom: -10px;
      right: 60px;
      opacity: 0.35;
      pointer-events: none;
      animation: pointsCoinFloat 8s ease-in-out infinite reverse;
    }
    @keyframes pointsCoinFloat {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(-6px) rotate(5deg); }
    }
    .dr-points-body { position: relative; z-index: 2; }
    .dr-points-label {
      font-size: 13px;
      color: rgba(255, 255, 255, 0.85);
      letter-spacing: 1px;
      margin-bottom: 4px;
    }
    .dr-points-number {
      font-size: 38px;
      font-weight: 900;
      color: #fff;
      letter-spacing: 1px;
      text-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
      font-family: 'DIN Alternate', 'Oswald', sans-serif;
      line-height: 1.1;
    }
    .dr-points-detail {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      margin-top: 8px;
      font-size: 12px;
      color: rgba(255, 255, 255, 0.7);
    }

    /* ==================== Banner 遮罩 ==================== */
    .dr-banner-mask {
      position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 50%, rgba(0,0,0,0.45) 100%);
      border-radius: 12px;
      pointer-events: none;
    }

    /* ===== 天街风：品牌目录 brandDirectory ===== */
    .dr-brand-dir { padding: 0 2px; }
    .dr-bd-tabs2 { display: flex; gap: 14px; overflow-x: auto; margin-bottom: 10px; scrollbar-width: none; align-items: baseline; }
    .dr-bd-tabs2::-webkit-scrollbar { display: none; }
    .dr-bd-tab2 { flex-shrink: 0; font-size: 15px; color: #94a3b8; cursor: pointer; transition: all .15s; white-space: nowrap; }
    .dr-bd-tab2.on { font-size: 17px; font-weight: 800; color: #0f172a; }
    .dr-bd-floorrow { gap: 8px; margin-bottom: 10px; }
    .dr-bd-pill { flex-shrink: 0; font-size: 11px; color: #475569; background: #f1f5f9; border-radius: 999px; padding: 5px 14px; cursor: pointer; transition: all .15s; }
    .dr-bd-pill.on { background: #fff7ed; color: #ea580c; font-weight: 600; box-shadow: inset 0 0 0 1px #fdba74; }
    .dr-bd-empty { text-align: center; font-size: 12px; color: #94a3b8; padding: 24px 0; }
    .dr-bd-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .dr-bd-card2 { background: #fff; border-radius: 12px; overflow: hidden; cursor: pointer; transition: transform .12s; box-shadow: 0 1px 4px rgba(15,23,42,.06); }
    .dr-bd-card2:active { transform: scale(.97); }
    .dr-bd-cover { position: relative; height: 64px; display: flex; align-items: center; justify-content: center; }
    .dr-bd-cover-word { font-size: 24px; font-weight: 800; }
    .dr-bd-cover-floor { position: absolute; right: 6px; bottom: 6px; font-size: 10px; font-weight: 700; color: #0f172a; background: rgba(255,255,255,.92); border-radius: 4px; padding: 1px 6px; }
    .dr-bd-body { padding: 8px 10px 10px; }
    .dr-bd-bname { font-size: 13px; font-weight: 700; color: #0f172a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .dr-bd-hot { display: inline-block; margin-left: 4px; font-size: 9px; color: #fff; background: linear-gradient(135deg, #ef4444, #f97316); border-radius: 3px; padding: 0 3px; vertical-align: middle; }
    .dr-bd-btags { display: flex; gap: 5px; margin-top: 4px; align-items: center; flex-wrap: wrap; }
    .dr-bd-tag { font-size: 10px; font-weight: 600; }
    .dr-bd-tag2 { font-size: 10px; color: #64748b; background: #f1f5f9; border-radius: 999px; padding: 1px 6px; }
    .dr-bd-rating { font-size: 10px; color: #f59e0b; font-weight: 600; margin-left: auto; }
    .dr-bd-more2 { margin: 12px auto 0; width: 60%; text-align: center; font-size: 12px; color: #475569; background: #fff; border: 1px solid #e2e8f0; border-radius: 999px; padding: 8px 0; cursor: pointer; }
    .dr-bd-more2:active { background: #f8fafc; }

    /* ===== 天街风：10宫格 nav-mall ===== */
    .dr-nav-mall { margin: 0 12px; background: #fff; border-radius: 16px; padding: 14px 6px 8px; box-shadow: 0 1px 4px rgba(15,23,42,.05); }
    .dr-nav-mall-grid { display: grid; grid-template-columns: repeat(5, 1fr); row-gap: 14px; }
    .dr-nav-mall-item { display: flex; flex-direction: column; align-items: center; gap: 5px; cursor: pointer; }
    .dr-nav-mall-item:active { opacity: .7; }
    .dr-nav-mall-name { font-size: 11px; color: #334155; }

    /* ===== 天街风：hero 大字 KV ===== */
    .dr-banner-hero2 { position: relative; margin: 0 12px; border-radius: 0; overflow: hidden; background: linear-gradient(180deg, #fafbfc 0%, #f1f3f5 100%); display: flex; flex-direction: column; align-items: center; justify-content: flex-start; padding-top: 26px; cursor: pointer; }
    .dr-hero2-photo { width: calc(100% - 24px); flex: 1; margin: 14px 12px 0; border-radius: 14px 14px 0 0; background-size: cover; background-position: center 20%; box-shadow: 0 4px 16px rgba(15,23,42,.10); }
    .dr-hero2-title { position: relative; font-size: 30px; font-weight: 900; color: #0f172a; letter-spacing: 3px; line-height: 1.2; }
    .dr-hero2-subtitle { position: relative; font-size: 13px; color: #475569; letter-spacing: 2px; margin-top: 8px; font-weight: 500; }
    .dr-hero2-dots { position: absolute; bottom: 10px; display: flex; gap: 5px; }
    .dr-hero2-dot { width: 5px; height: 5px; border-radius: 50%; background: #cbd5e1; }
    .dr-hero2-dot.on { width: 14px; border-radius: 3px; background: #0f172a; }
    .dr-hero2-strip { display: flex; gap: 8px; justify-content: center; margin-top: 14px; position: relative; }
    .dr-hero2-strip-img { width: 56px; height: 70px; object-fit: cover; border-radius: 10px; box-shadow: 0 2px 8px rgba(15,23,42,.12); background: #e2e8f0; }

    /* ===== 天街风：日历风月活动预告 + 新店图片卡 ===== */
    .dr-lirc-cal { display: flex; gap: 10px; margin: 0 12px; }
    .dr-cal-card { flex: 1.15; background: linear-gradient(170deg, #eaf2fe 0%, #dbe9fd 100%); border-radius: 14px; padding: 14px 14px 12px; cursor: pointer; display: flex; flex-direction: column; }
    .dr-cal-card:active { opacity: .9; }
    .dr-cal-year { font-size: 11px; color: #64748b; letter-spacing: 2px; }
    .dr-cal-month { font-size: 34px; font-weight: 900; color: #0f172a; line-height: 1.05; margin-bottom: 10px; }
    .dr-cal-entries { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 10px; }
    .dr-cal-entry { display: flex; gap: 6px; background: rgba(255,255,255,.85); border-radius: 8px; padding: 6px 8px; align-items: center; }
    .dr-cal-entry-dot { width: 4px; height: 4px; border-radius: 50%; background: #ef4444; flex-shrink: 0; }
    .dr-cal-entry-t { font-size: 11px; color: #0f172a; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .dr-cal-entry-s { font-size: 9px; color: #94a3b8; margin-top: 1px; }
    .dr-cal-foot { margin-top: auto; }
    .dr-cal-title { font-size: 14px; font-weight: 800; color: #0f172a; }
    .dr-cal-sub { font-size: 10px; color: #64748b; margin-top: 2px; }
    .dr-cal-right { flex: 1; display: flex; flex-direction: column; gap: 10px; }
    .dr-cal-shop { flex: 1; border-radius: 14px; overflow: hidden; position: relative; cursor: pointer; min-height: 78px; display: flex; flex-direction: column; justify-content: flex-end; padding: 10px; box-sizing: border-box; }
    .dr-cal-shop:active { opacity: .9; }
    .dr-cal-shop-img { position: absolute; inset: 0; background-size: cover; background-position: center; }
    .dr-cal-shop-badge { position: absolute; top: 8px; right: 8px; font-size: 9px; color: #fff; background: rgba(15,23,42,.55); border-radius: 999px; padding: 2px 8px; z-index: 1; }
    .dr-cal-shop-name { position: relative; font-size: 14px; font-weight: 800; color: #fff; text-shadow: 0 1px 4px rgba(0,0,0,.4); }
    .dr-cal-shop-tag { position: relative; font-size: 10px; color: rgba(255,255,255,.85); margin-top: 3px; }

    /* ===== 天街风：热门推荐大图卡 recommendCards ===== */
    .dr-rec-cards { margin: 0 12px; }
    .dr-rc-tabs { display: flex; gap: 14px; margin-bottom: 10px; align-items: baseline; }
    .dr-rc-tab { font-size: 15px; color: #94a3b8; cursor: pointer; white-space: nowrap; }
    .dr-rc-tab.on { font-size: 17px; font-weight: 800; color: #0f172a; }
    .dr-rc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .dr-rc-card { border-radius: 14px; padding: 14px 12px 12px; min-height: 110px; display: flex; flex-direction: column; cursor: pointer; position: relative; overflow: hidden; }
    .dr-rc-card:active { opacity: .92; }
    .dr-rc-badge { align-self: flex-start; font-size: 9px; color: rgba(255,255,255,.9); border: 1px solid rgba(255,255,255,.4); border-radius: 999px; padding: 1px 8px; margin-bottom: 8px; }
    .dr-rc-title { font-size: 15px; font-weight: 800; color: #fff; line-height: 1.3; }
    .dr-rc-sub { font-size: 10px; color: rgba(255,255,255,.75); margin-top: 4px; }
    .dr-rc-price-row { margin-top: auto; display: flex; align-items: center; justify-content: space-between; padding-top: 10px; }
    .dr-rc-price { font-size: 22px; font-weight: 900; color: #fff; }
    .dr-rc-price small { font-size: 11px; font-weight: 500; margin-left: 1px; }
    .dr-rc-btn { font-size: 10px; color: #0f172a; background: #fbbf24; border-radius: 999px; padding: 4px 10px; font-weight: 700; }
    .dr-rc-card-img { position: absolute; bottom: 0; right: 0; width: 96px; height: 72px; object-fit: cover; border-radius: 10px 0 14px 0; opacity: .95; }
    .dr-rc-card-img-wide { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: .85; }

    /* ===== 商业体选择弹层（locationBar） ===== */
    .dr-complex-picker { padding-top: 4px; }
    .dr-cp-title { font-size: 16px; font-weight: 800; color: #0f172a; text-align: center; margin-bottom: 12px; }
    .dr-cp-item {
      display: flex; align-items: center; justify-content: space-between;
      background: #f8fafc; border: 1px solid #f1f5f9; border-radius: 12px;
      padding: 12px 14px; margin-bottom: 8px; cursor: pointer; transition: all .15s;
    }
    .dr-cp-item:active { transform: scale(.98); }
    .dr-cp-item.on { background: #eef2ff; border-color: #c7d2fe; }
    .dr-cp-info { min-width: 0; }
    .dr-cp-name { font-size: 15px; font-weight: 700; color: #0f172a; }
    .dr-cp-item.on .dr-cp-name { color: #6366f1; }
    .dr-cp-sub { font-size: 11px; color: #94a3b8; margin-top: 2px; }

`}</style>
}

/* ===================== 门店导览 storeGuide ===================== */
function CompStoreGuide({ p }: { p: any }) {
  const items: any[] = p?.items || [
    { name: '门店导航', icon: 'MapPin' },
    { name: '商户列表', icon: 'Store' },
    { name: '停车缴费', icon: 'ParkingCircle' },
    { name: '楼层导览', icon: 'Building2' },
  ]
  const cols = p?.columns || 4
  return (
    <div className="dr-store-guide" style={{
      padding: '12px', marginTop: p?.marginTop ?? 0, marginBottom: p?.marginBottom ?? 0,
      display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: '8px',
    }}>
      {items.map((it, i) => {
        const IconComp = ICON_MAP[it.icon] || MapPin
        return (
          <div key={i} className="dr-sg-item" onClick={() => Toast.show(it.name)} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '12px 4px',
            background: '#fff', borderRadius: '10px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
            cursor: 'pointer',
          }}>
            <span style={{ color: '#6366f1' }}><IconComp size={22} /></span>
            <span style={{ fontSize: '12px', color: '#334155', marginTop: '6px' }}>{it.name}</span>
          </div>
        )
      })}
    </div>
  )
}

/* ===================== 品牌目录 brandDirectory ===================== */
// 天街风首页核心区块：业态 tab + 楼层 tab 联动过滤商户卡片
// 数据源：localStorage['hw_org_tree_v1']（commercial→building→floor→store 树，与商户导览同源）

interface BrandStore { id: string; name: string; biz: string; floor: string; tags: string[]; rating?: number; hot?: boolean; image?: string }

const BRAND_COLORS = ['#6366f1', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#06b6d4', '#f97316', '#ec4899']

/** 从 orgTree 提取全部商户（携带楼层号） */
function extractStoresFromOrgTree(): BrandStore[] {
  const list: BrandStore[] = []
  try {
    const raw = localStorage.getItem('hw_org_tree_v1')
    if (!raw) return list
    const tree = JSON.parse(raw)
    function walk(nodes: any[], floor: string) {
      for (const n of nodes || []) {
        if (n.type === 'floor') {
          walk(n.children || [], n.label || n.floorNo || '')
        } else if (n.type === 'store') {
          list.push({
            id: n.code || n.id,
            name: (n.label || '').replace(/^[^-]+-/, ''),   // 去掉"洋湖水街-"等商业体前缀
            biz: n.businessType || '其他',
            floor,
            tags: n.tags || [],
            rating: n.rating,
            hot: n.isHot === true,
          })
        } else if (n.children?.length) {
          walk(n.children, floor)
        }
      }
    }
    if (Array.isArray(tree)) walk(tree, '')
  } catch { /* ignore */ }
  return list
}

function CompBrandDirectory({ p }: { p: any }) {
  // 装修器可配 items（name/biz/floor/tags/image/rating/hot）→ 覆盖 orgTree 动态数据
  const stores: BrandStore[] = React.useMemo(() => {
    if (p?.items?.length) {
      return p.items.map((it: any, i: number) => ({
        id: it.id || 'bi-' + i,
        name: it.name || '',
        biz: it.biz || '其他',
        floor: it.floor || '',
        tags: it.tags || [],
        rating: it.rating,
        hot: it.hot === true,
        image: it.image || '',
      }))
    }
    return extractStoresFromOrgTree()
  }, [])
  const [activeBiz, setActiveBiz] = React.useState('')
  const [activeFloor, setActiveFloor] = React.useState('')

  // 业态 tab：props 可覆盖（bizTabs: [{name,label}]），否则从数据动态统计
  const bizList = React.useMemo(() => {
    if (p?.bizTabs?.length) return p.bizTabs.map((t: any) => ({ name: t.name ?? '', label: t.label ?? t.name ?? '' }))
    const map = new Map<string, number>()
    stores.forEach(s => map.set(s.biz, (map.get(s.biz) || 0) + 1))
    return [{ name: '', label: `全部(${stores.length})` },
      ...[...map.entries()].sort((a, b) => b[1] - a[1]).map(([name, n]) => ({ name, label: `${name}(${n})` }))]
  }, [stores, p])

  // 楼层 tab：props 可覆盖（floorTabs: ['全部楼层','1F',...]），否则从数据动态统计
  const floorList = React.useMemo(() => {
    if (p?.floorTabs?.length) return p.floorTabs as string[]
    const set = new Set(stores.map(s => s.floor).filter(Boolean))
    const floors = [...set].sort((a, b) => (parseInt(a.replace(/\D/g, ''), 10) || 999) - (parseInt(b.replace(/\D/g, ''), 10) || 999))
    return ['', ...floors]
  }, [stores, p])

  const filtered = stores.filter(s =>
    (!activeBiz || s.biz === activeBiz) && (!activeFloor || s.floor === activeFloor))
  const showCount = Number(p?.count ?? 8)
  const visible = filtered.slice(0, showCount)
  const hasMore = filtered.length > showCount

  return (
    <div className="dr-brand-dir" style={{ marginTop: p?.marginTop ?? 8, marginBottom: p?.marginBottom ?? 8 }}>
      {/* 分类 tab：天街风选中黑粗体 */}
      <div className="dr-bd-tabs2">
        {bizList.map((b: { name: string; label: string }) => (
          <span key={b.name} className={`dr-bd-tab2 ${activeBiz === b.name ? 'on' : ''}`}
            onClick={() => setActiveBiz(b.name)}>{b.label}</span>
        ))}
      </div>
      {/* 楼层 tab：浅灰胶囊 */}
      <div className="dr-bd-tabs2 dr-bd-floorrow">
        {floorList.map(f => (
          <span key={f} className={`dr-bd-pill ${activeFloor === f ? 'on' : ''}`}
            onClick={() => setActiveFloor(f)}>{f === '' ? '全部楼层' : f}</span>
        ))}
      </div>
      {/* 商户卡片 2 列：上图下文 */}
      {visible.length === 0 ? (
        <div className="dr-bd-empty">暂无匹配商户</div>
      ) : (
        <div className="dr-bd-grid2">
          {visible.map((s, i) => {
            const color = BRAND_COLORS[i % BRAND_COLORS.length]
            return (
              <div key={s.id + i} className="dr-bd-card2" onClick={() => handleLink('route', '/shop-detail', s.name)}>
                <div className="dr-bd-cover" style={s.image ? { background: `url(${s.image}) center/cover` } : { background: `linear-gradient(135deg, ${color}22, ${color}55)` }}>
                  {!s.image && <span className="dr-bd-cover-word" style={{ color }}>{s.name.slice(0, 1)}</span>}
                  {s.floor && <span className="dr-bd-cover-floor">{s.floor}</span>}
                </div>
                <div className="dr-bd-body">
                  <div className="dr-bd-bname">
                    {s.name}
                    {s.hot && <span className="dr-bd-hot">热</span>}
                  </div>
                  <div className="dr-bd-btags">
                    <span className="dr-bd-tag" style={{ color }}>{s.biz}</span>
                    {s.tags.slice(0, 1).map(t => <span key={t} className="dr-bd-tag2">{t}</span>)}
                    {s.rating && <span className="dr-bd-rating">★{s.rating}</span>}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
      {hasMore && (
        <div className="dr-bd-more2" onClick={() => handleLink('route', '/community', '全部品牌')}>
          查看全部品牌
        </div>
      )}
    </div>
  )
}

/* ===================== 热门推荐 recommendCards（天街风大图卡） ===================== */
// tab 行（选中黑粗体）+ 2 列大图卡：渐变底 + 角标 + 标题 + 副标 + 大价格/按钮
function CompRecommendCards({ p }: { p: any }) {
  const tabs: { label: string; linkValue?: string }[] = p.tabs || [
    { label: '热门推荐' }, { label: '品牌优惠' }, { label: '会员福利' },
  ]
  const cards: { title: string; sub?: string; badge?: string; price?: string; priceLabel?: string; btnText?: string; bgColor?: string; image?: string; linkValue?: string }[] = p.cards || [
    { title: '参与活动赢新机', sub: '龙光小米之家已开启预约', badge: 'Xiaomi 15 系列', price: '36.6', priceLabel: '元', btnText: '立即抢购', bgColor: '#111827', linkValue: '/coupon-center' },
    { title: '中秋节月饼礼盒券', badge: '新客专享', price: '36.6', priceLabel: '元', btnText: '马上兑换', bgColor: '#7c2d12', linkValue: '/points' },
  ]
  const [active, setActive] = React.useState(0)
  return (
    <div className="dr-rec-cards" style={{ marginTop: p?.marginTop ?? 8, marginBottom: p?.marginBottom ?? 0 }}>
      <div className="dr-rc-tabs">
        {tabs.map((t, i) => (
          <span key={i} className={`dr-rc-tab ${active === i ? 'on' : ''}`}
            onClick={() => { setActive(i); if (t.linkValue) handleLink('route', t.linkValue, t.label) }}>{t.label}</span>
        ))}
      </div>
      <div className="dr-rc-grid">
        {cards.map((c, i) => (
          <div key={i} className="dr-rc-card" style={{ background: c.bgColor || '#111827' }}
            onClick={() => handleLink('route', c.linkValue || '/coupon-center', c.title)}>
            {c.image && <img src={c.image} className="dr-rc-card-img" alt="" loading="lazy" />}
            {c.badge && <span className="dr-rc-badge">{c.badge}</span>}
            <div className="dr-rc-title">{c.title}</div>
            {c.sub && <div className="dr-rc-sub">{c.sub}</div>}
            {c.price && (
              <div className="dr-rc-price-row">
                <span className="dr-rc-price">{c.price}<small>{c.priceLabel || '元'}</small></span>
                <span className="dr-rc-btn">{c.btnText || '立即抢购'}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}


