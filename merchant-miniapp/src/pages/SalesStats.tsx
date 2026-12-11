import { useEffect, useState } from 'react'
import { PullToRefresh } from 'antd-mobile'
import {
  TrendingUp,
  ShoppingBag,
  Wallet,
  Inbox,
  CalendarDays,
} from 'lucide-react'
import request from '../services/request'
import { DEMO_SALES } from '../services/bappFallback'

interface SalesItem {
  id?: string | number
  date?: string
  revenue?: number
  orders?: number
  status?: string
  [key: string]: unknown
}

interface SalesResp {
  list?: SalesItem[]
  totalRevenue?: number
  totalOrders?: number
  avgTicket?: number
  [key: string]: unknown
}

function formatMoney(n: unknown): string {
  const num = Number(n ?? 0)
  if (Number.isNaN(num)) return '0'
  return num.toLocaleString('zh-CN', { maximumFractionDigits: 2 })
}

function shortDate(date?: string): string {
  if (!date) return '—'
  const m = date.match(/(\d{1,4})[-/年](\d{1,2})[-/月](\d{1,2})/)
  if (m) return `${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`
  return date.length > 5 ? date.slice(-5) : date
}

export default function SalesStats() {
  const [items, setItems] = useState<SalesItem[]>([])
  const [summary, setSummary] = useState<{
    totalRevenue: number
    totalOrders: number
    avgTicket: number
  }>({ totalRevenue: 0, totalOrders: 0, avgTicket: 0 })
  const [loading, setLoading] = useState(true)

  async function fetchData() {
    try {
      const res = await request.get<unknown, SalesResp | SalesItem[]>(
        '/bapp/sales-stats',
      )
      if (Array.isArray(res)) {
        setItems(res)
        const totalRevenue = res.reduce(
          (s, x) => s + Number(x.revenue ?? 0),
          0,
        )
        const totalOrders = res.reduce((s, x) => s + Number(x.orders ?? 0), 0)
        const avg = totalOrders > 0 ? totalRevenue / totalOrders : 0
        setSummary({ totalRevenue, totalOrders, avgTicket: avg })
      } else {
        setItems(res?.list || [])
        setSummary({
          totalRevenue: Number(res?.totalRevenue ?? 0),
          totalOrders: Number(res?.totalOrders ?? 0),
          avgTicket: Number(res?.avgTicket ?? 0),
        })
      }
    } catch {
      // 在线静态托管无后端（或网络异常）→ 回退内置演示数据
      setItems(DEMO_SALES)
      const totalRevenue = DEMO_SALES.reduce((s, x) => s + Number(x.revenue ?? 0), 0)
      const totalOrders = DEMO_SALES.reduce((s, x) => s + Number(x.orders ?? 0), 0)
      setSummary({ totalRevenue, totalOrders, avgTicket: totalOrders > 0 ? totalRevenue / totalOrders : 0 })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  // Bar chart data — first 7 items (chronological order)
  const chartData = items.slice(0, 7)
  const maxRevenue = Math.max(1, ...chartData.map((x) => Number(x.revenue ?? 0)))

  return (
    <div className="page">
      <PullToRefresh onRefresh={fetchData}>
        <header className="ss-header">
          <p className="dash-greeting">经营分析</p>
          <h1 className="page-title">销售统计</h1>
          <p className="page-subtitle">查看每日营收与订单趋势</p>
        </header>

        {/* Summary cards */}
        <div className="ss-summary">
          <div className="ss-summary-hero">
            <div className="ss-summary-icon">
              <Wallet size={20} strokeWidth={2.2} />
            </div>
            <div className="ss-summary-label">总营收</div>
            <div className="ss-summary-value">¥{formatMoney(summary.totalRevenue)}</div>
          </div>
          <div className="ss-summary-grid">
            <div className="ss-summary-tile">
              <div
                className="ss-summary-tile-icon"
                style={{
                  background: 'var(--success-soft)',
                  color: 'var(--success)',
                }}
              >
                <ShoppingBag size={16} strokeWidth={2.2} />
              </div>
              <div className="ss-summary-tile-value">
                {formatMoney(summary.totalOrders)}
              </div>
              <div className="ss-summary-tile-label">总订单</div>
            </div>
            <div className="ss-summary-tile">
              <div
                className="ss-summary-tile-icon"
                style={{
                  background: 'var(--accent-soft)',
                  color: 'var(--accent-deep)',
                }}
              >
                <TrendingUp size={16} strokeWidth={2.2} />
              </div>
              <div className="ss-summary-tile-value">
                ¥{formatMoney(summary.avgTicket)}
              </div>
              <div className="ss-summary-tile-label">客单价</div>
            </div>
          </div>
        </div>

        {/* Bar chart */}
        <section className="card ss-chart-card">
          <div className="card-title">
            <TrendingUp size={14} strokeWidth={2.2} />
            近期营收趋势
          </div>
          {loading ? (
            <div className="ss-chart">
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <div className="ss-chart-col" key={i}>
                  <div
                    className="skeleton"
                    style={{ width: '100%', height: '60%', borderRadius: 6 }}
                  />
                  <div
                    className="skeleton"
                    style={{ width: '80%', height: 10, marginTop: 8 }}
                  />
                </div>
              ))}
            </div>
          ) : chartData.length === 0 ? (
            <div className="empty-state" style={{ padding: '24px 16px' }}>
              <Inbox size={32} strokeWidth={1.6} className="empty-icon" />
              <div>暂无销售数据</div>
            </div>
          ) : (
            <div className="ss-chart">
              {chartData.map((item, idx) => {
                const rev = Number(item.revenue ?? 0)
                const heightPct = Math.max(
                  6,
                  Math.round((rev / maxRevenue) * 100),
                )
                const isPeak = rev === maxRevenue && rev > 0
                return (
                  <div className="ss-chart-col" key={item.id ?? idx}>
                    <div className="ss-chart-bar-wrap">
                      <div
                        className={`ss-chart-bar ${isPeak ? 'peak' : ''}`}
                        style={{ height: `${heightPct}%` }}
                      >
                        <span className="ss-chart-bar-tip">
                          ¥{formatMoney(rev)}
                        </span>
                      </div>
                    </div>
                    <span className="ss-chart-label">
                      {shortDate(item.date)}
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </section>

        {/* Daily list */}
        <section className="card mt-12 ss-list-card">
          <div className="card-title">
            <CalendarDays size={14} strokeWidth={2.2} />
            每日明细
          </div>
          {loading ? (
            <div>
              {[0, 1, 2].map((i) => (
                <div className="ss-row" key={i}>
                  <div className="skeleton" style={{ width: 70, height: 14 }} />
                  <div style={{ flex: 1, textAlign: 'right' }}>
                    <div
                      className="skeleton"
                      style={{ width: 60, height: 14, marginLeft: 'auto' }}
                    />
                    <div
                      className="skeleton"
                      style={{ width: 40, height: 11, marginLeft: 'auto', marginTop: 6 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="empty-state" style={{ padding: '24px 16px' }}>
              <Inbox size={32} strokeWidth={1.6} className="empty-icon" />
              <div>暂无销售数据</div>
            </div>
          ) : (
            <div>
              {items.map((item, idx) => {
                const success =
                  !item.status ||
                  (item.status || '').toLowerCase() === 'success' ||
                  (item.status || '').toLowerCase() === '正常'
                return (
                  <div className="ss-row" key={item.id ?? idx}>
                    <div className="ss-row-left">
                      <span className="ss-row-date">{item.date || '—'}</span>
                      <span
                        className={`ss-row-tag ${success ? 'ok' : 'warn'}`}
                      >
                        {success ? '正常' : item.status || '正常'}
                      </span>
                    </div>
                    <div className="ss-row-right">
                      <div className="ss-row-revenue">
                        ¥{formatMoney(item.revenue)}
                      </div>
                      <div className="ss-row-orders">
                        {formatMoney(item.orders)} 单
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </section>
      </PullToRefresh>

      <style>{`
        .ss-header {
          padding: 8px 4px 16px;
        }
        .ss-summary {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 14px;
        }
        .ss-summary-hero {
          padding: 20px 18px;
          border-radius: var(--radius-lg);
          background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%);
          color: #fff;
          position: relative;
          overflow: hidden;
          box-shadow: 0 10px 24px rgba(37, 99, 235, 0.25);
        }
        .ss-summary-hero::after {
          content: '';
          position: absolute;
          right: -20px;
          top: -20px;
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.08);
        }
        .ss-summary-icon {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.18);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 12px;
          position: relative;
          z-index: 1;
        }
        .ss-summary-label {
          font-size: 12px;
          opacity: 0.88;
          position: relative;
          z-index: 1;
        }
        .ss-summary-value {
          font-size: 28px;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin-top: 4px;
          position: relative;
          z-index: 1;
        }
        .ss-summary-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        .ss-summary-tile {
          background: var(--bg-elevated);
          border: 1px solid var(--line);
          border-radius: var(--radius-md);
          padding: 16px;
          box-shadow: var(--shadow-xs);
        }
        .ss-summary-tile-icon {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 10px;
        }
        .ss-summary-tile-value {
          font-size: 18px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .ss-summary-tile-label {
          margin-top: 2px;
          font-size: 12px;
          color: var(--text-muted);
        }
        .ss-chart-card {
          padding: 18px;
        }
        .ss-chart {
          margin-top: 14px;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 8px;
          height: 160px;
        }
        .ss-chart-col {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          height: 100%;
          min-width: 0;
        }
        .ss-chart-bar-wrap {
          flex: 1;
          width: 100%;
          display: flex;
          align-items: flex-end;
          justify-content: center;
        }
        .ss-chart-bar {
          width: 100%;
          max-width: 28px;
          background: linear-gradient(180deg, #3b82f6 0%, #2563eb 100%);
          border-radius: 6px 6px 2px 2px;
          position: relative;
          transition: height 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          min-height: 6px;
        }
        .ss-chart-bar.peak {
          background: linear-gradient(180deg, #c9a86a 0%, #b3934f 100%);
        }
        .ss-chart-bar-tip {
          position: absolute;
          top: -18px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 10px;
          font-weight: 600;
          color: var(--text-soft);
          white-space: nowrap;
        }
        .ss-chart-label {
          margin-top: 8px;
          font-size: 10px;
          color: var(--text-muted);
          white-space: nowrap;
        }
        .ss-list-card {
          padding: 18px;
        }
        .ss-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 0;
          border-bottom: 1px solid var(--line-soft);
        }
        .ss-row:last-child {
          border-bottom: none;
        }
        .ss-row-left {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .ss-row-date {
          font-size: 14px;
          font-weight: 600;
          color: var(--ink);
        }
        .ss-row-tag {
          font-size: 10px;
          font-weight: 600;
          padding: 2px 7px;
          border-radius: 999px;
        }
        .ss-row-tag.ok {
          background: var(--success-soft);
          color: var(--success);
        }
        .ss-row-tag.warn {
          background: var(--warning-soft);
          color: var(--warning);
        }
        .ss-row-right {
          text-align: right;
        }
        .ss-row-revenue {
          font-size: 15px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .ss-row-orders {
          margin-top: 2px;
          font-size: 11px;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  )
}
