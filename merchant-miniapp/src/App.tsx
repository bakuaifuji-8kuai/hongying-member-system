import { HashRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { type ReactNode } from 'react'
import { ChevronLeft } from 'lucide-react'
import { LayoutGrid, Receipt, ScanLine, User } from 'lucide-react'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Records from './pages/Records'
import CouponVerify from './pages/CouponVerify'
import ParkingIssue from './pages/ParkingIssue'
import ParkingRecords from './pages/ParkingRecords'
import OrderVerify from './pages/OrderVerify'
import GroupVerify from './pages/GroupVerify'
import ActivityVerify from './pages/ActivityVerify'
import VerifyStats from './pages/VerifyStats'
import SalesStats from './pages/SalesStats'
import ShopInfo from './pages/ShopInfo'
import ShopNotice from './pages/ShopNotice'
import PointsLedger from './pages/PointsLedger'
import Profile from './pages/Profile'
import BoothRent from './pages/BoothRent'
import MyBooth from './pages/MyBooth'
import Complaints from './pages/Complaints'
import { isLoggedIn, demoLogin } from './services/request'

const TABS = [
  { path: '/dashboard', label: '工作台', icon: LayoutGrid },
  { path: '/records', label: '核销记录', icon: Receipt },
  { path: '/coupon-verify', label: '核销', icon: ScanLine },
  { path: '/profile', label: '我的', icon: User },
] as const

function TabBar() {
  const location = useLocation()
  const navigate = useNavigate()
  const current = location.pathname

  return (
    <nav className="tabbar" role="tablist">
      {TABS.map((tab) => {
        const Icon = tab.icon
        const active = current.startsWith(tab.path)
        return (
          <button
            key={tab.path}
            type="button"
            className={`tabbar-item${active ? ' active' : ''}`}
            onClick={() => navigate(tab.path)}
            role="tab"
            aria-selected={active}
          >
            <Icon size={22} strokeWidth={active ? 2.4 : 1.9} />
            <span>{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

function ProtectedRoute({ children }: { children: ReactNode }) {
  const location = useLocation()
  if (!isLoggedIn()) {
    // 未标记主动退出时，自动以演示身份登录，免登录直达（在线静态托管/本地演示）
    if (!localStorage.getItem('bapp-demo-logout')) {
      demoLogin()
      return <>{children}</>
    }
    return <Navigate to="/login" state={{ from: location }} replace />
  }
  return <>{children}</>
}

function ShellWithTabs({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      {children}
      <TabBar />
    </div>
  )
}

function SubLayout({ children, title }: { children: ReactNode; title: string }) {
  const navigate = useNavigate()
  return (
    <div className="app-shell">
      <header className="sub-header">
        <button className="sub-back" onClick={() => navigate(-1)} aria-label="返回">
          <ChevronLeft size={22} strokeWidth={2.4} />
        </button>
        <h1 className="sub-title">{title}</h1>
        <span className="sub-placeholder" />
      </header>
      <div className="sub-body">{children}</div>
      <style>{`
        .sub-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky;
          top: 0;
          z-index: 10;
        }
        .sub-back {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--ink);
        }
        .sub-title {
          font-size: 17px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .sub-placeholder {
          width: 36px;
        }
        .sub-body {
          flex: 1;
          overflow-y: auto;
        }
      `}</style>
    </div>
  )
}

function RedirectHome() {
  return <Navigate to="/dashboard" replace />
}

export default function App() {
  return (
    // HashRouter：COS 静态托管子路径部署必须用 hash 路由，BrowserRouter 刷新/跳转会导致 COS 404
    <HashRouter basename={import.meta.env.VITE_BASE_PATH || '/'}>
      <Routes>
        <Route path="/login" element={<Login />} />
        {/* Tab pages */}
        <Route path="/dashboard" element={<ProtectedRoute><ShellWithTabs><Dashboard /></ShellWithTabs></ProtectedRoute>} />
        <Route path="/records" element={<ProtectedRoute><ShellWithTabs><Records /></ShellWithTabs></ProtectedRoute>} />
        <Route path="/coupon-verify" element={<ProtectedRoute><ShellWithTabs><CouponVerify /></ShellWithTabs></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><ShellWithTabs><Profile /></ShellWithTabs></ProtectedRoute>} />
        {/* Sub pages */}
        <Route path="/parking-issue" element={<ProtectedRoute><ShellWithTabs><ParkingIssue /></ShellWithTabs></ProtectedRoute>} />
        <Route path="/parking-records" element={<ProtectedRoute><SubLayout title="停车券记录"><ParkingRecords /></SubLayout></ProtectedRoute>} />
        <Route path="/order-verify" element={<ProtectedRoute><SubLayout title="订单核销"><OrderVerify /></SubLayout></ProtectedRoute>} />
        <Route path="/group-verify" element={<ProtectedRoute><SubLayout title="拼团核销"><GroupVerify /></SubLayout></ProtectedRoute>} />
        <Route path="/activity-verify" element={<ProtectedRoute><SubLayout title="活动核销"><ActivityVerify /></SubLayout></ProtectedRoute>} />
        <Route path="/verify-stats" element={<ProtectedRoute><SubLayout title="核销统计"><VerifyStats /></SubLayout></ProtectedRoute>} />
        <Route path="/sales-stats" element={<ProtectedRoute><SubLayout title="销售统计"><SalesStats /></SubLayout></ProtectedRoute>} />
        <Route path="/shop-info" element={<ProtectedRoute><SubLayout title="店铺信息"><ShopInfo /></SubLayout></ProtectedRoute>} />
        <Route path="/shop-notice" element={<ProtectedRoute><SubLayout title="店铺公告"><ShopNotice /></SubLayout></ProtectedRoute>} />
        <Route path="/points-ledger" element={<ProtectedRoute><SubLayout title="积分台账"><PointsLedger /></SubLayout></ProtectedRoute>} />
        <Route path="/booth-rent" element={<ProtectedRoute><SubLayout title="摊位租用"><BoothRent /></SubLayout></ProtectedRoute>} />
        <Route path="/my-booth" element={<ProtectedRoute><SubLayout title="我的摊位"><MyBooth /></SubLayout></ProtectedRoute>} />
        <Route path="/complaints" element={<ProtectedRoute><SubLayout title="投诉处理"><Complaints /></SubLayout></ProtectedRoute>} />
        <Route path="/" element={<RedirectHome />} />
        <Route path="*" element={<RedirectHome />} />
      </Routes>
    </HashRouter>
  )
}
