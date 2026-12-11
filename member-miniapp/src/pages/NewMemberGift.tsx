import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Gift, Crown, ChevronLeft, CheckCircle2, Sparkles } from 'lucide-react'
import { Toast } from 'antd-mobile'
import request from '../services/request'

interface GiftItem {
  name: string
  type: string
  value: number
}

interface NewMemberGiftData {
  eligible: boolean
  claimed: boolean
  gifts: GiftItem[]
}

const TYPE_LABEL: Record<string, string> = {
  coupon: '优惠券',
  points: '金币',
  cash: '现金',
  goods: '商品',
}

/** 新客礼包后台配置（与 PC 后台 VipcardSettings.vue 同源：localStorage['new_member_gift_config']） */
interface GiftConfig {
  enabled: boolean
  title: string
  points: number
  coupons: string[]
  validDays: number
  remark: string
}
const DEFAULT_GIFT_CONFIG: GiftConfig = {
  enabled: true,
  title: '新会员专属大礼包',
  points: 500,
  coupons: ['5元无门槛券', '满100减20券', '停车2小时券'],
  validDays: 15,
  remark: '注册即送，券在新会员专区领取，7天内在任意商户可用',
}

function loadGiftConfig(): GiftConfig {
  try {
    const raw = localStorage.getItem('new_member_gift_config')
    if (raw) return { ...DEFAULT_GIFT_CONFIG, ...JSON.parse(raw) }
  } catch { /* 默认 */ }
  return DEFAULT_GIFT_CONFIG
}

/** 把后台配置转成礼包条目（积分 + 优惠券） */
function configToGifts(c: GiftConfig): GiftItem[] {
  if (!c.enabled) return []
  const items: GiftItem[] = []
  if (c.points > 0) items.push({ name: '注册送积分', type: 'points', value: c.points })
  c.coupons.forEach(name => {
    const m = name.match(/(\d+)元(?:无门槛)?券/)
    items.push({ name, type: 'coupon', value: m ? Number(m[1]) : 0 })
  })
  return items
}

export default function NewMemberGift() {
  const navigate = useNavigate()
  const [data, setData] = useState<NewMemberGiftData | null>(null)
  const [loading, setLoading] = useState(false)
  const [config, setConfig] = useState<GiftConfig>(loadGiftConfig())

  useEffect(() => {
    setConfig(loadGiftConfig())
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'new_member_gift_config') setConfig(loadGiftConfig())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  async function fetchData() {
    try {
      const d = await request.get<unknown, NewMemberGiftData>('/capp/new-member-gift')
      setData(d)
    } catch {
      // 纯静态 COS 托管无真后端：礼包内容从后台配置（localStorage）实时生成
      const cfg = loadGiftConfig()
      const claimed = localStorage.getItem('hw_new_gift_claimed') === '1'
      setData({ eligible: cfg.enabled, claimed, gifts: configToGifts(cfg) })
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  async function handleClaim() {
    if (!data?.eligible || data?.claimed || loading) return
    setLoading(true)
    try {
      await request.post('/capp/new-member-gift/claim')
      Toast.show({ content: '领取成功', icon: 'success' })
      fetchData()
    } catch {
      // 纯静态 COS 托管无真后端：本地标记已领取
      try { localStorage.setItem('hw_new_gift_claimed', '1') } catch { /* ignore */ }
      Toast.show({ content: `领取成功！${config.points} 积分已到账`, icon: 'success' })
      fetchData()
    } finally {
      setLoading(false)
    }
  }

  const eligible = data?.eligible ?? false
  const claimed = data?.claimed ?? false
  const gifts = data?.gifts || []

  return (
    <div className="page new-gift-page">
      <header className="ng-header">
        <button className="ng-back" onClick={() => navigate(-1)} aria-label="返回">
          <ChevronLeft size={22} />
        </button>
        <span className="ng-title">新人礼包</span>
        <span className="ng-placeholder" />
      </header>

      <div className="ng-body">
        <div className="ng-hero">
          <div className="ng-hero-glow" />
          <div className="ng-hero-top">
            <div className="ng-crown">
              <Crown size={32} />
            </div>
            <span className="ng-hero-label">新人专享</span>
          </div>
          <div className="ng-hero-title">
            <Sparkles size={18} />
            <span>{config.title}</span>
          </div>
          <p className="ng-hero-sub">
            {claimed ? '礼包已领取，请到「我的」查看' : `积分 + 券已备好，有效期 ${config.validDays} 天，立即领取吧`}
          </p>
        </div>

        <section className="card ng-gift-card">
          <div className="section-head" style={{ padding: '16px 16px 10px' }}>
            <div className="section-title">
              <span className="accent-bar" />
              <span>礼包内容</span>
            </div>
          </div>
          {gifts.length ? (
            <div className="ng-gift-list">
              {gifts.map((g, idx) => (
                <div key={idx} className="ng-gift-item">
                  <div className="ng-gift-icon">
                    <Gift size={20} />
                  </div>
                  <div className="ng-gift-info">
                    <p className="ng-gift-name">{g.name}</p>
                    <span className="ng-gift-type">{TYPE_LABEL[g.type] || '礼品'}</span>
                  </div>
                  <span className="ng-gift-value">
                    {g.type === 'points' ? `${g.value} 金币` : `¥${g.value}`}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Gift size={36} color="var(--ink-4)" />
              <span className="empty-text">暂无礼包</span>
            </div>
          )}
        </section>

        <button
          className="ng-claim-btn"
          disabled={!eligible || claimed || loading}
          onClick={handleClaim}
        >
          {!eligible ? (
            '不满足领取条件'
          ) : claimed ? (
            <>
              <CheckCircle2 size={16} />
              已领取
            </>
          ) : loading ? '领取中…' : '立即领取'}
        </button>

        {!eligible && (
          <p className="ng-tip">{config.enabled ? '仅限新注册会员领取，如有疑问请联系客服' : '新客礼包暂未开启，敬请期待'}</p>
        )}
        {config.remark && (
          <p className="ng-remark">📌 {config.remark}</p>
        )}
      </div>

      <style>{`
        .ng-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .ng-back, .ng-placeholder {
          width: 32px; height: 32px;
        }
        .ng-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .ng-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .ng-body { padding: 12px; }
        .ng-hero {
          position: relative;
          margin: 4px 0 12px;
          padding: 28px 20px 24px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: linear-gradient(135deg, #b45309 0%, #d97706 55%, #f59e0b 100%);
          text-align: center;
        }
        .ng-hero-glow {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(100% 80% at 100% 0%, rgba(255, 255, 255, 0.25) 0%, transparent 55%),
            radial-gradient(80% 60% at 0% 100%, rgba(255, 255, 255, 0.1) 0%, transparent 55%);
        }
        .ng-hero-top {
          position: relative;
          display: flex; flex-direction: column; align-items: center; gap: 8px;
        }
        .ng-crown {
          width: 60px; height: 60px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.25);
          backdrop-filter: blur(10px);
          display: flex; align-items: center; justify-content: center;
          color: #fff;
        }
        .ng-hero-label {
          color: #fff; font-size: 14px; font-weight: 600;
          opacity: 0.9;
        }
        .ng-hero-title {
          position: relative;
          display: flex; align-items: center; justify-content: center; gap: 6px;
          margin-top: 14px;
          color: #fff;
          font-size: 20px; font-weight: 700;
        }
        .ng-hero-sub {
          position: relative;
          margin-top: 8px;
          color: rgba(255, 255, 255, 0.85);
          font-size: 12px;
        }
        .ng-gift-card {
          padding: 0;
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          box-shadow: 0 1px 3px rgba(0,0,0,0.06);
        }
        .ng-gift-list {
          padding: 4px 12px 12px;
          display: flex; flex-direction: column; gap: 10px;
        }
        .ng-gift-item {
          display: flex; align-items: center; gap: 12px;
          padding: 12px;
          background: var(--bg);
          border-radius: var(--radius-md);
        }
        .ng-gift-icon {
          width: 40px; height: 40px;
          border-radius: 10px;
          background: var(--accent-soft);
          color: var(--accent-deep);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .ng-gift-info { flex: 1; min-width: 0; }
        .ng-gift-name {
          font-size: 14px; font-weight: 600; color: var(--ink);
        }
        .ng-gift-type {
          display: block; margin-top: 2px;
          font-size: 11px; color: var(--text-muted);
        }
        .ng-gift-value {
          font-size: 15px; font-weight: 700; color: var(--accent-deep);
        }
        .ng-claim-btn {
          margin-top: 16px;
          width: 100%;
          padding: 13px;
          border: none;
          border-radius: 12px;
          background: linear-gradient(135deg, #d97706, #f59e0b);
          color: #fff;
          font-size: 16px; font-weight: 700;
          cursor: pointer; transition: all .2s;
          display: flex; align-items: center; justify-content: center; gap: 5px;
        }
        .ng-claim-btn:active { transform: scale(.98); }
        .ng-claim-btn:disabled {
          background: var(--line);
          color: var(--text-muted);
          cursor: not-allowed;
        }
        .ng-tip {
          margin-top: 10px;
          text-align: center;
          font-size: 12px; color: var(--text-muted);
        }
        .ng-remark {
          margin-top: 8px;
          text-align: center;
          font-size: 11px; color: var(--ink-4);
        }
      `}</style>
    </div>
  )
}
