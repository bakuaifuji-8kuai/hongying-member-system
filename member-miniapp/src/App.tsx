import { HashRouter, Routes, Route, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect, type ReactNode } from 'react'
import { Home as HomeIcon, Coins, Ticket, Crown, User, ChevronLeft, ShoppingBag } from 'lucide-react'
import { getToken, demoLogin } from './services/request'
import Login from './pages/Login'
import Home from './pages/Home'
import Points from './pages/Points'
import Coupons from './pages/Coupons'
import Mall from './pages/Mall'
import Member from './pages/Member'
import Parking from './pages/Parking'
import RestaurantGuide from './pages/RestaurantGuide'
import ShopDetail from './pages/ShopDetail'
import Orders from './pages/Orders'
import Checkin from './pages/Checkin'
import Search from './pages/Search'
import Messages from './pages/Messages'
import CouponCenter from './pages/CouponCenter'
import Register from './pages/Register'
import ProfileEdit from './pages/ProfileEdit'
import GroupBuy from './pages/GroupBuy'
import Survey from './pages/Survey'
import Vote from './pages/Vote'
import ActivitySignup from './pages/ActivitySignup'
import NewMemberGift from './pages/NewMemberGift'
import LuckyWheel from './pages/LuckyWheel'
import Complaint from './pages/Complaint'
import HelpCoupon from './pages/HelpCoupon'
import ParkingPay from './pages/ParkingPay'
import ParkingExchange from './pages/ParkingExchange'
import PhotoPoints from './pages/PhotoPoints'
import GoodsDetail from './pages/GoodsDetail'
import OnlineService from './pages/OnlineService'
import AIService from './pages/AIService'
import Rental from './pages/Rental'

import { ensureDecorationSeed } from './utils/decorSeed'
import { ensureMessageSeed } from './utils/messageSeed'
ensureDecorationSeed() // 模块加载时立即注入龙湖天街风装修数据
ensureMessageSeed() // 模块加载时注入站内信通知

import GroupVoucher from './pages/GroupVoucher'
import MemberBenefits from './pages/MemberBenefits'
import ScanReceive from './pages/ScanReceive'
import MyMemberCode from './pages/MyMemberCode'
import Community from './pages/Community'

/* ========== tabBar 配置（后台装修器驱动 + 固定 tab 强制保留） ========== */

interface TabConfig {
  path: string
  label: string
  iconName: string   // 'home' | 'coins' | 'ticket' | 'crown' | 'user' | 'shopping'
  sort: number
  enabled: boolean
  fixed?: boolean
}

const LS_TAB_KEY = 'miniapp_tabs_v2'

/** 默认 tabBar（首次无后台装修数据时兜底） */
const DEFAULT_TABS: TabConfig[] = [
  { path: '/home',        label: '首页',     iconName: 'home',      sort: 1, enabled: true },
  { path: '/mall',        label: '积分商城', iconName: 'shopping',  sort: 2, enabled: true },
  { path: '/coupons',     label: '卡券',     iconName: 'ticket',    sort: 3, enabled: true },
  { path: '/member',      label: '我的',     iconName: 'crown',     sort: 4, enabled: true, fixed: true },
]

/** 图标映射（lucide-react 运行时按需选） */
const ICON_MAP: Record<string, any> = {
  home: HomeIcon,
  coins: Coins,
  shopping: ShoppingBag,
  ticket: Ticket,
  crown: Crown,
  user: User,
}

/** 强制固定 tab（装修器删不掉） */
const FORCED_FIXED_PATHS = ['/member']

function getEffectiveTabs(): TabConfig[] {
  let raw: TabConfig[] = DEFAULT_TABS
  try {
    const ls = localStorage.getItem(LS_TAB_KEY)
    if (ls) raw = JSON.parse(ls)
  } catch { /* ignore */ }

  // 1. 只保留 enabled 的
  let tabs = raw.filter(t => t.enabled !== false)

  // 2. 强制保证 固定 tab 存在
  FORCED_FIXED_PATHS.forEach(p => {
    const exists = tabs.find(t => t.path === p)
    if (!exists) {
      // 从 DEFAULT_TABS 里挖出来补
      const def = DEFAULT_TABS.find(t => t.path === p)
      if (def) tabs.push({ ...def, fixed: true })
    } else {
      exists.fixed = true
    }
  })

  // 3. 按 sort 排序
  tabs.sort((a, b) => a.sort - b.sort)
  return tabs
}

function TabBar() {
  const location = useLocation()
  const navigate = useNavigate()
  const current = '/' + location.pathname.split('/')[1]
  // 用一个 tick 强制响应 localStorage 变化
  const [, setTabTick] = useState(0)
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === LS_TAB_KEY) setTabTick(t => t + 1)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])
  const tabs = getEffectiveTabs()

  return (
    <nav className="tabbar">
      {tabs.map((item) => {
        const Icon = ICON_MAP[item.iconName] || HomeIcon
        const active = current === item.path
        return (
          <button
            key={item.path}
            className={`tabbar-item ${active ? 'active' : ''}`}
            onClick={() => navigate(item.path)}
          >
            <Icon size={22} strokeWidth={active ? 2.4 : 1.8} />
            <span>{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

function TabLayout() {
  return (
    <div className="app-shell">
      <Outlet />
      <TabBar />
    </div>
  )
}

const SUB_TITLES: Record<string, string> = {
  '/points': '我的金币',
  '/parking': '智慧停车',
  '/restaurant': '餐饮导览',
  '/orders': '我的订单',
  '/checkin': '每日签到',
  '/messages': '消息中心',
  '/coupon-center': '领券中心',
  '/profile-edit': '编辑资料',
  '/group-buy': '拼团专区',
  '/survey': '问卷调查',
  '/vote': '投票',
  '/activity-signup': '活动报名',
  '/new-member-gift': '新人礼包',
    '/help-coupon': '助力券',
  '/parking-pay': '停车缴费',
  '/parking-exchange': '金币兑停车',
  '/photo-points': '拍照金币',
  '/online-service': '在线客服',
  '/ai-service': 'AI客服',
  '/rental': '租借服务',
  '/group-voucher': '团抵券专区',
  '/member-benefits': '会员等级权益',
  '/member-code': '我的会员码',
}

function SubLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const title = SUB_TITLES[location.pathname] || ''
  return (
    <div className="app-shell">
      <header className="sub-header">
        <button className="sub-back" onClick={() => navigate(-1)} aria-label="返回">
          <ChevronLeft size={22} />
        </button>
        <span className="sub-title">{title}</span>
        <span className="sub-placeholder" />
      </header>
      <Outlet />
    </div>
  )
}

function ProtectedRoute({ children }: { children?: ReactNode }) {
  const token = getToken()
  // children 直接包裹（如 /search）时渲染 children；嵌套路由时渲染 Outlet
  const render = children !== undefined ? <>{children}</> : <Outlet />
  if (!token) {
    // 未标记主动退出时，自动以演示会员身份登录，免登录直达（在线静态托管/本地演示）
    if (!localStorage.getItem('capp-demo-logout')) {
      demoLogin()
      return render
    }
    return <Navigate to="/login" replace />
  }
  return render
}

export default function App() {
  return (
    <HashRouter basename={import.meta.env.VITE_BASE_PATH || '/'}>
      <Routes>
        <Route path="/scan-receive" element={<ScanReceive />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<TabLayout />}>
            <Route path="/home"         element={<Home />} />
            <Route path="/mall"         element={<Mall />} />
            <Route path="/coupons"      element={<Coupons />} />
            <Route path="/member"       element={<Member />} />
          </Route>

          <Route element={<SubLayout />}>
            <Route path="/points"             element={<Points />} />
            <Route path="/parking"            element={<Parking />} />
            <Route path="/restaurant"         element={<RestaurantGuide />} />
            <Route path="/orders"             element={<Orders />} />
            <Route path="/checkin"            element={<Checkin />} />
            <Route path="/messages"           element={<Messages />} />
            <Route path="/coupon-center"      element={<CouponCenter />} />
            <Route path="/profile-edit"       element={<ProfileEdit />} />
            <Route path="/group-buy"          element={<GroupBuy />} />
            <Route path="/survey"             element={<Survey />} />
            <Route path="/vote"               element={<Vote />} />
            <Route path="/activity-signup"    element={<ActivitySignup />} />
            <Route path="/new-member-gift"    element={<NewMemberGift />} />
            <Route path="/lucky-wheel"        element={<LuckyWheel />} />
            <Route path="/complaint"          element={<Complaint />} />
                        <Route path="/help-coupon"        element={<HelpCoupon />} />
            <Route path="/parking-pay"        element={<ParkingPay />} />
            <Route path="/parking-exchange"   element={<ParkingExchange />} />
            <Route path="/photo-points"       element={<PhotoPoints />} />
            <Route path="/goods-detail/:id"   element={<GoodsDetail />} />
            <Route path="/online-service"     element={<OnlineService />} />
            <Route path="/ai-service"         element={<AIService />} />
            <Route path="/shop-detail" element={<ShopDetail />} />
        <Route path="/rental"             element={<Rental />} />
<Route path="/community"           element={<Community />} />
            <Route path="/group-voucher"      element={<GroupVoucher />} />
            <Route path="/member-benefits"    element={<MemberBenefits />} />
            <Route path="/member-code"        element={<MyMemberCode />} />
          </Route>
          {/* Search has its own header */}
          <Route path="/search" element={<ProtectedRoute><Search /></ProtectedRoute>} />
        </Route>

        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </HashRouter>
  )
}
