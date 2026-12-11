/**
 * 我的页面 —— 装修驱动 + 种子数据兜底
 *
 * 无后台装修数据时自动注入"泓盈会员"默认页面，
 * 包含：会员等级卡 / 统计 4 宫格 / 会员权益 / 功能菜单 / 退出登录
 *
 * 真实会员数据（头像/等级/成长值/权益）由 request.get('/capp/member') 拉取，
 * 传给装修组件渲染。
 */
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Dialog, Toast } from 'antd-mobile'
import request, { getUserInfo, logout } from '../services/request'
import { getPublishedPage } from '../utils/decoration'
import DecorationRenderer from '../components/DecorationRenderer'


interface BenefitItemMini {
  code: string
  name: string
  type: string
  icon: string
  value: string
  rule: string
}

interface MemberData {
  id: number
  name: string
  phone: string
  avatar: string
  gender?: string
  age?: number
  birthday?: string
  registerSource?: string
  guide?: string
  mailProvince?: string
  mailCity?: string
  mailDistrict?: string
  mailDetail?: string
  level: string
  levelName: string
  levelCode?: string
  levelThemeColor?: string
  points: number
  balance: number
  growthValue: number
  totalGrowth?: number
  cardNo: string
  couponCount: number
  orderCount: number
  totalSpent: number
  benefits: BenefitItemMini[] | string[]
  nextLevel: string
  nextLevelPoints: number
  nextLevelThreshold?: number
  progress: number
  levelExpireTime?: string | null
  downgradeTarget?: string | null
}

export default function Member() {
  const navigate = useNavigate()
  const [data, setData] = useState<MemberData | null>(null)
  const [decorationPage, setDecorationPage] = useState<any>(null)


  // 2. 拉真实会员数据（头像/等级/成长值/权益）
  useEffect(() => {
    // 登录已经 mock 注入了 userInfo + token，这里读 localStorage 兜底，不再调真后端
    try {
      const info = getUserInfo() as any
      if (info) {
        const benefits = [
          { code: 'b1', name: '生日礼券',  type: 'coupon', icon: 'Gift',      value: '每年1张', rule: '生日当天自动发放' },
          { code: 'b2', name: '专属折扣',  type: 'discount', icon: 'Percent', value: '全场9折', rule: '钻石会员专享' },
          { code: 'b3', name: '停车减免',  type: 'service',  icon: 'Car',    value: '每月3次', rule: '每次减免5元' },
          { code: 'b4', name: '积分加速',  type: 'point',    icon: 'Coins',  value: '2倍积分', rule: '会员日全场加速' },
          { code: 'b5', name: '优先服务',  type: 'service',  icon: 'ShieldCheck', value: '专属客服', rule: '7×24小时绿色通道' },
        ]
        const total = info.totalGrowth || 10000
        const progress = Math.min(100, Math.round(((info.growthValue || 0) / total) * 100))
        const memberData: MemberData = {
          id: info.id || 888,
          name: info.name || '尊贵会员',
          phone: info.phone || '188****8887',
          avatar: '',
          level: info.level || 'D',
          levelName: info.levelName || '钻石会员',
          levelThemeColor: '#1e3a8a',
          points: info.points ?? 45892,
          balance: info.balance ?? 1280.5,
          growthValue: info.growthValue ?? 8860,
          totalGrowth: total,
          cardNo: info.cardNo || 'VIP20241234',
          couponCount: 12,
          orderCount: 38,
          totalSpent: 12886,
          benefits,
          nextLevel: '至尊会员',
          nextLevelPoints: total,
          progress,
        }
        setData(memberData)
      }
    } catch {}
  }, [])

  // 3. 拉已发布装修页面
  useEffect(() => {
    try {
      const page = getPublishedPage('member' as any)
      if (page && page.components && page.components.length) {
        setDecorationPage(page)
      }
    } catch { /* ignore */ }
  }, [])

  const handleLogout = async () => {
    const ok = await Dialog.confirm({ content: '确定要退出登录吗？' })
    if (ok) {
      logout()
      navigate('/login', { replace: true })
    }
  }

  return (
    <div className="page member-page">
      {decorationPage?.components?.length > 0 ? (
        <DecorationRenderer
          components={decorationPage.components}
          pageType="member"
          pageData={{ ...(data || {}), __actions: { logout: handleLogout } }}
        />
      ) : (
        <div className="dr-empty">
          <div className="dr-empty-placeholder">
            <div className="dr-empty-icon">📋</div>
            <div className="dr-empty-text">后台尚未装修此页面</div>
            <div className="dr-empty-hint">请在 PC 后台 → 装修管理 中配置"我的"页面组件</div>
          </div>
        </div>
      )}
    </div>
  )
}
