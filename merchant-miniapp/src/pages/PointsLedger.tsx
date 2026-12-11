import { useEffect, useState } from 'react'
import { PullToRefresh, Toast } from 'antd-mobile'
import {
  Coins,
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  CalendarCheck,
  Gift,
  PartyPopper,
  Inbox,
  Clock,
  User,
} from 'lucide-react'
import request from '../services/request'

interface LedgerItem {
  id?: string | number
  memberName?: string
  points?: number
  type?: string
  time?: string
  status?: string
  [key: string]: unknown
}

interface LedgerResp {
  list?: LedgerItem[]
  totalIssued?: number
  totalRedeemed?: number
  [key: string]: unknown
}

type FilterKey = 'all' | 'consume' | 'checkin' | 'exchange' | 'activity'

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'consume', label: '消费' },
  { key: 'checkin', label: '签到' },
  { key: 'exchange', label: '兑换' },
  { key: 'activity', label: '活动' },
]

function matchType(filter: FilterKey, type?: string): boolean {
  if (filter === 'all') return true
  if (!type) return false
  const t = type.toLowerCase()
  const map: Record<string, string[]> = {
    consume: ['consume', '消费', '购物'],
    checkin: ['checkin', '签到', 'sign'],
    exchange: ['exchange', '兑换', 'redeem'],
    activity: ['activity', '活动', 'event'],
  }
  return (map[filter] || []).some((k) => t.includes(k.toLowerCase()))
}

type IconType = typeof Coins

function typeMeta(
  type?: string,
): { label: string; icon: IconType; color: string; bg: string } {
  if (!type)
    return {
      label: '积分',
      icon: Coins,
      color: 'var(--text-soft)',
      bg: 'var(--bg-elevated)',
    }
  const t = type.toLowerCase()
  if (t.includes('consume') || t.includes('消费') || t.includes('购物')) {
    return {
      label: '消费',
      icon: ShoppingCart,
      color: 'var(--primary)',
      bg: 'var(--primary-soft)',
    }
  }
  if (t.includes('checkin') || t.includes('签到') || t.includes('sign')) {
    return {
      label: '签到',
      icon: CalendarCheck,
      color: 'var(--success)',
      bg: 'var(--success-soft)',
    }
  }
  if (t.includes('exchange') || t.includes('兑换') || t.includes('redeem')) {
    return {
      label: '兑换',
      icon: Gift,
      color: 'var(--danger)',
      bg: 'var(--danger-soft)',
    }
  }
  if (t.includes('activity') || t.includes('活动') || t.includes('event')) {
    return {
      label: '活动',
      icon: PartyPopper,
      color: 'var(--accent-deep)',
      bg: 'var(--accent-soft)',
    }
  }
  return {
    label: type,
    icon: Coins,
    color: 'var(--text-soft)',
    bg: 'var(--bg-elevated)',
  }
}

function formatNum(n: unknown): string {
  const num = Number(n ?? 0)
  if (Number.isNaN(num)) return '0'
  return num.toLocaleString('zh-CN', { maximumFractionDigits: 2 })
}

export default function PointsLedger() {
  const [all, setAll] = useState<LedgerItem[]>([])
  const [summary, setSummary] = useState<{ totalIssued: number; totalRedeemed: number }>(
    { totalIssued: 0, totalRedeemed: 0 },
  )
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<FilterKey>('all')

  async function fetchData() {
    try {
      const res = await request.get<unknown, LedgerResp | LedgerItem[]>(
        '/bapp/points-ledger',
      )
      if (Array.isArray(res)) {
        setAll(res)
        const issued = res
          .filter((x) => Number(x.points ?? 0) > 0)
          .reduce((s, x) => s + Number(x.points ?? 0), 0)
        const redeemed = res
          .filter((x) => Number(x.points ?? 0) < 0)
          .reduce((s, x) => s + Math.abs(Number(x.points ?? 0)), 0)
        setSummary({ totalIssued: issued, totalRedeemed: redeemed })
      } else {
        setAll(res?.list || [])
        setSummary({
          totalIssued: Number(res?.totalIssued ?? 0),
          totalRedeemed: Number(res?.totalRedeemed ?? 0),
        })
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : '积分台账加载失败'
      Toast.show({ content: msg, icon: 'fail' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const list = all.filter((item) => matchType(filter, item.type))

  return (
    <div className="page">
      <PullToRefresh onRefresh={fetchData}>
        <header className="pl-header">
          <p className="dash-greeting">会员积分</p>
          <h1 className="page-title">积分台账</h1>
          <p className="page-subtitle">查看积分发放与兑换明细</p>
        </header>

        {/* Summary */}
        <div className="pl-summary">
          <div className="pl-summary-card pl-summary-card--issued">
            <div className="pl-summary-icon">
              <TrendingUp size={20} strokeWidth={2.2} />
            </div>
            <div>
              <div className="pl-summary-label">总发放积分</div>
              <div
                className="pl-summary-value"
                style={{ color: 'var(--success)' }}
              >
                +{formatNum(summary.totalIssued)}
              </div>
            </div>
          </div>
          <div className="pl-summary-card pl-summary-card--redeemed">
            <div className="pl-summary-icon">
              <TrendingDown size={20} strokeWidth={2.2} />
            </div>
            <div>
              <div className="pl-summary-label">总兑换积分</div>
              <div
                className="pl-summary-value"
                style={{ color: 'var(--danger)' }}
              >
                -{formatNum(summary.totalRedeemed)}
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="pl-filters">
          {FILTERS.map((f) => (
            <button
              type="button"
              key={f.key}
              className={`pl-filter ${filter === f.key ? 'active' : ''}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* List */}
        {loading ? (
          <div className="card-list">
            {[0, 1, 2, 3].map((i) => (
              <div className="card pl-card" key={i}>
                <div className="pl-card-main">
                  <div
                    className="skeleton"
                    style={{ width: 40, height: 40, borderRadius: 12 }}
                  />
                  <div style={{ flex: 1 }}>
                    <div className="skeleton" style={{ width: '50%', height: 14 }} />
                    <div
                      className="skeleton"
                      style={{ width: '40%', height: 11, marginTop: 8 }}
                    />
                  </div>
                  <div className="skeleton" style={{ width: 60, height: 18 }} />
                </div>
              </div>
            ))}
          </div>
        ) : list.length === 0 ? (
          <div className="card empty-state">
            <Inbox size={40} strokeWidth={1.5} className="empty-icon" />
            <div>暂无积分记录</div>
            <div className="pl-empty-sub">该类型下还没有积分变动</div>
          </div>
        ) : (
          <div className="card-list">
            {list.map((item, idx) => {
              const meta = typeMeta(item.type)
              const Icon = meta.icon
              const pts = Number(item.points ?? 0)
              const positive = pts >= 0
              return (
                <article className="card pl-card" key={item.id ?? idx}>
                  <div className="pl-card-main">
                    <span
                      className="pl-type-icon"
                      style={{ background: meta.bg, color: meta.color }}
                    >
                      <Icon size={18} strokeWidth={2.2} />
                    </span>
                    <div className="pl-card-body">
                      <div className="pl-card-top">
                        <span className="pl-member">
                          <User size={12} strokeWidth={2.2} />
                          {item.memberName || '—'}
                        </span>
                        <span
                          className="pl-type-tag"
                          style={{ background: meta.bg, color: meta.color }}
                        >
                          {meta.label}
                        </span>
                      </div>
                      <div className="pl-card-time">
                        <Clock size={11} strokeWidth={2} />
                        {item.time || '—'}
                      </div>
                    </div>
                    <span
                      className={`pl-points ${positive ? 'positive' : 'negative'}`}
                    >
                      {positive ? '+' : ''}
                      {formatNum(pts)}
                    </span>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </PullToRefresh>

      <style>{`
        .pl-header {
          padding: 8px 4px 16px;
        }
        .pl-summary {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-bottom: 14px;
        }
        .pl-summary-card {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
          border-radius: var(--radius-lg);
          border: 1px solid var(--line);
          background: var(--bg-elevated);
          box-shadow: var(--shadow-xs);
        }
        .pl-summary-card--issued {
          border-left: 3px solid var(--success);
        }
        .pl-summary-card--redeemed {
          border-left: 3px solid var(--danger);
        }
        .pl-summary-icon {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .pl-summary-card--issued .pl-summary-icon {
          background: var(--success-soft);
          color: var(--success);
        }
        .pl-summary-card--redeemed .pl-summary-icon {
          background: var(--danger-soft);
          color: var(--danger);
        }
        .pl-summary-label {
          font-size: 11px;
          color: var(--text-muted);
        }
        .pl-summary-value {
          font-size: 19px;
          font-weight: 700;
          letter-spacing: -0.01em;
          margin-top: 2px;
        }
        .pl-filters {
          display: flex;
          gap: 8px;
          margin-bottom: 14px;
          overflow-x: auto;
          padding-bottom: 2px;
          -webkit-overflow-scrolling: touch;
        }
        .pl-filters::-webkit-scrollbar {
          display: none;
        }
        .pl-filter {
          flex-shrink: 0;
          padding: 8px 16px;
          border-radius: 999px;
          background: var(--bg-elevated);
          border: 1px solid var(--line);
          font-size: 13px;
          font-weight: 600;
          color: var(--text-soft);
          white-space: nowrap;
          transition: all 0.15s ease;
        }
        .pl-filter.active {
          background: var(--primary);
          color: #fff;
          border-color: var(--primary);
          box-shadow: 0 4px 10px rgba(37, 99, 235, 0.22);
        }
        .card-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .pl-card {
          padding: 14px 16px;
        }
        .pl-card-main {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .pl-type-icon {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .pl-card-body {
          flex: 1;
          min-width: 0;
        }
        .pl-card-top {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .pl-member {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 14px;
          font-weight: 600;
          color: var(--ink);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .pl-type-tag {
          flex-shrink: 0;
          font-size: 10px;
          font-weight: 600;
          padding: 2px 8px;
          border-radius: 999px;
        }
        .pl-card-time {
          margin-top: 4px;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 11px;
          color: var(--text-muted);
        }
        .pl-points {
          font-size: 17px;
          font-weight: 700;
          letter-spacing: -0.01em;
          flex-shrink: 0;
        }
        .pl-points.positive {
          color: var(--success);
        }
        .pl-points.negative {
          color: var(--danger);
        }
        .pl-empty-sub {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }
      `}</style>
    </div>
  )
}

