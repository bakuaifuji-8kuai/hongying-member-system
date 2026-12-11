import { useEffect, useState } from 'react'
import { PullToRefresh, Toast } from 'antd-mobile'
import {
  BarChart3,
  Hash,
  Coins,
  CalendarDays,
  TrendingUp,
  Inbox,
  CheckCircle,
} from 'lucide-react'
import request from '../services/request'

interface StatItem {
  id?: string | number
  date?: string
  count?: number
  amount?: number
  status?: string
  [key: string]: unknown
}

interface StatsResp {
  list?: StatItem[]
  totalCount?: number
  totalAmount?: number
  avgCount?: number
  [key: string]: unknown
}

function isSuccess(status?: string): boolean {
  if (!status) return true
  const s = status.toLowerCase()
  return (
    s === 'success' ||
    s === '成功' ||
    s === '已核销' ||
    s === 'verified'
  )
}

function StatusBadge({ status }: { status?: string }) {
  const success = isSuccess(status)
  const label = success ? '正常' : status || '正常'
  return (
    <span className={`badge ${success ? 'badge-success' : 'badge-neutral'}`}>
      <CheckCircle size={12} strokeWidth={2.4} />
      {label}
    </span>
  )
}

export default function VerifyStats() {
  const [items, setItems] = useState<StatItem[]>([])
  const [loading, setLoading] = useState(true)
  const [totalCount, setTotalCount] = useState(0)
  const [totalAmount, setTotalAmount] = useState(0)
  const [avgCount, setAvgCount] = useState(0)

  async function fetchData() {
    try {
      const res = await request.get<unknown, StatsResp | StatItem[]>(
        '/bapp/verify-stats',
      )
      const list = Array.isArray(res) ? res : res?.list || []
      const computedCount = list.reduce(
        (sum, i) => sum + (Number(i.count) || 0),
        0,
      )
      const computedAmount = list.reduce(
        (sum, i) => sum + (Number(i.amount) || 0),
        0,
      )
      const count = Array.isArray(res)
        ? computedCount
        : res?.totalCount ?? computedCount
      const amount = Array.isArray(res)
        ? computedAmount
        : res?.totalAmount ?? computedAmount
      const avg = Array.isArray(res)
        ? list.length
          ? computedCount / list.length
          : 0
        : res?.avgCount ?? (list.length ? computedCount / list.length : 0)

      setItems(list)
      setTotalCount(count)
      setTotalAmount(amount)
      setAvgCount(avg)
    } catch (err) {
      const msg = err instanceof Error ? err.message : '统计加载失败'
      Toast.show({ content: msg, icon: 'fail' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div className="page">
      <PullToRefresh onRefresh={fetchData}>
        <header className="vs-header">
          <p className="dash-greeting">核销概览</p>
          <h1 className="page-title">核销统计</h1>
          <p className="page-subtitle">查看每日核销数据与汇总趋势</p>
        </header>

        {/* Summary card */}
        <div className="vs-summary">
          <div className="vs-summary-tile">
            <span className="vs-summary-icon" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}>
              <Hash size={18} strokeWidth={2.2} />
            </span>
            <span className="vs-summary-label">总核销次数</span>
            <span className="vs-summary-value">
              {loading ? '—' : totalCount}
              <span className="vs-summary-suffix">次</span>
            </span>
          </div>
          <div className="vs-summary-tile">
            <span className="vs-summary-icon" style={{ background: 'var(--accent-soft)', color: 'var(--accent-deep)' }}>
              <Coins size={18} strokeWidth={2.2} />
            </span>
            <span className="vs-summary-label">总核销金额</span>
            <span className="vs-summary-value">
              {loading ? '—' : `¥${totalAmount.toFixed(2)}`}
            </span>
          </div>
          <div className="vs-summary-tile">
            <span className="vs-summary-icon" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}>
              <TrendingUp size={18} strokeWidth={2.2} />
            </span>
            <span className="vs-summary-label">日均次数</span>
            <span className="vs-summary-value">
              {loading ? '—' : avgCount.toFixed(1)}
              <span className="vs-summary-suffix">次/天</span>
            </span>
          </div>
        </div>

        {/* Daily list */}
        <div className="vs-list-head">
          <h3 className="vs-list-title">
            <CalendarDays size={15} strokeWidth={2.2} />
            每日核销明细
          </h3>
          <span className="vs-list-count">{items.length} 天</span>
        </div>

        {loading ? (
          <div className="card-list">
            {[0, 1, 2, 3].map((i) => (
              <div className="card vs-day-card" key={i}>
                <div className="vs-day-top">
                  <div className="skeleton" style={{ width: 110, height: 18 }} />
                  <div className="skeleton" style={{ width: 70, height: 22 }} />
                </div>
                <div className="vs-day-foot">
                  <div className="skeleton" style={{ width: 80, height: 12 }} />
                  <div className="skeleton" style={{ width: 50, height: 12 }} />
                </div>
              </div>
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="card empty-state">
            <Inbox size={40} strokeWidth={1.5} className="empty-icon" />
            <div>暂无核销数据</div>
            <div className="vs-empty-sub">核销后将自动生成每日统计</div>
          </div>
        ) : (
          <div className="card-list">
            {items.map((item, idx) => (
              <article
                className="card vs-day-card"
                key={item.id ?? item.date ?? idx}
              >
                <div className="vs-day-top">
                  <span className="vs-day-date">
                    <CalendarDays size={14} strokeWidth={2.2} />
                    {item.date || `第 ${idx + 1} 天`}
                  </span>
                  <StatusBadge status={item.status} />
                </div>
                <div className="vs-day-foot">
                  <div className="vs-day-metric">
                    <BarChart3 size={13} strokeWidth={2.2} className="vs-day-metric-icon" />
                    <span className="vs-day-metric-label">核销次数</span>
                    <span className="vs-day-metric-value">
                      {Number(item.count ?? 0)} 次
                    </span>
                  </div>
                  <div className="vs-day-metric vs-day-metric--amount">
                    <Coins size={13} strokeWidth={2.2} className="vs-day-metric-icon" />
                    <span className="vs-day-metric-label">核销金额</span>
                    <span className="vs-day-metric-value vs-day-amount">
                      ¥{Number(item.amount ?? 0).toFixed(2)}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </PullToRefresh>

      <style>{`
        .vs-header {
          padding: 8px 4px 16px;
        }
        .vs-summary {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          margin-bottom: 22px;
        }
        .vs-summary-tile {
          background: var(--bg-elevated);
          border-radius: var(--radius-md);
          padding: 14px 12px;
          border: 1px solid rgba(232, 236, 243, 0.7);
          box-shadow: var(--shadow-xs);
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .vs-summary-icon {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .vs-summary-label {
          font-size: 11px;
          color: var(--text-muted);
          font-weight: 500;
        }
        .vs-summary-value {
          font-size: 17px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.02em;
          line-height: 1.2;
        }
        .vs-summary-suffix {
          font-size: 11px;
          color: var(--text-soft);
          font-weight: 500;
          margin-left: 2px;
        }
        .vs-list-head {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          margin-bottom: 12px;
          padding: 0 4px;
        }
        .vs-list-title {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 15px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .vs-list-count {
          font-size: 12px;
          color: var(--text-muted);
        }
        .card-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .vs-day-card {
          padding: 16px 18px;
        }
        .vs-day-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .vs-day-date {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          font-weight: 600;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .vs-day-date > svg {
          color: var(--primary);
        }
        .vs-day-foot {
          margin-top: 14px;
          padding-top: 14px;
          border-top: 1px dashed var(--line);
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .vs-day-metric {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          min-width: 0;
        }
        .vs-day-metric-icon {
          color: var(--text-muted);
          flex-shrink: 0;
        }
        .vs-day-metric-label {
          color: var(--text-muted);
        }
        .vs-day-metric-value {
          color: var(--ink);
          font-weight: 600;
        }
        .vs-day-metric--amount {
          margin-left: auto;
        }
        .vs-day-amount {
          color: var(--accent-deep);
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
        }
        .vs-empty-sub {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }
      `}</style>
    </div>
  )
}
