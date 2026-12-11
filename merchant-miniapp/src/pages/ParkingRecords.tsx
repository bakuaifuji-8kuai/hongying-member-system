import { useEffect, useState } from 'react'
import { PullToRefresh, Toast } from 'antd-mobile'
import {
  CircleParking,
  Car,
  Clock,
  Info,
  Inbox,
  CheckCircle,
} from 'lucide-react'
import request from '../services/request'

interface RecordItem {
  id?: string | number
  plate?: string
  hours?: number
  reason?: string
  status?: string
  [key: string]: unknown
}

interface ListResp {
  list?: RecordItem[]
  total?: number
  [key: string]: unknown
}

function isSuccess(status?: string): boolean {
  if (!status) return true
  const s = status.toLowerCase()
  return (
    s === 'success' ||
    s === '成功' ||
    s === '已发放' ||
    s === 'issued'
  )
}

function StatusBadge({ status }: { status?: string }) {
  const success = isSuccess(status)
  const label = success ? '已发放' : status || '已发放'
  return (
    <span className={`badge ${success ? 'badge-success' : 'badge-neutral'}`}>
      <CheckCircle size={12} strokeWidth={2.4} />
      {label}
    </span>
  )
}

export default function ParkingRecords() {
  const [list, setList] = useState<RecordItem[]>([])
  const [loading, setLoading] = useState(true)

  async function fetchData() {
    try {
      const res = await request.get<unknown, ListResp | RecordItem[]>(
        '/bapp/parking-issue',
      )
      const items = Array.isArray(res) ? res : res?.list || []
      setList(items)
    } catch (err) {
      const msg = err instanceof Error ? err.message : '记录加载失败'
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
        <header className="pr-header">
          <p className="dash-greeting">停车优惠</p>
          <h1 className="page-title">停车券发放记录</h1>
          <p className="page-subtitle">查看为顾客发放的停车优惠明细</p>
        </header>

        {/* Summary strip */}
        <div className="pr-summary">
          <div className="pr-summary-item">
            <span className="pr-summary-num">{list.length}</span>
            <span className="pr-summary-label">发放记录</span>
          </div>
          <div className="pr-summary-divider" />
          <div className="pr-summary-item">
            <CircleParking size={18} strokeWidth={2} color="var(--accent-deep)" />
            <span className="pr-summary-label">实时同步</span>
          </div>
        </div>

        {loading ? (
          <div className="card-list">
            {[0, 1, 2].map((i) => (
              <div className="card pr-card" key={i}>
                <div className="pr-card-top">
                  <div className="skeleton" style={{ width: 90, height: 18 }} />
                  <div className="skeleton" style={{ width: 60, height: 20 }} />
                </div>
                <div className="skeleton" style={{ width: '50%', height: 12, marginTop: 14 }} />
                <div className="skeleton" style={{ width: '70%', height: 12, marginTop: 8 }} />
              </div>
            ))}
          </div>
        ) : list.length === 0 ? (
          <div className="card empty-state">
            <Inbox size={40} strokeWidth={1.5} className="empty-icon" />
            <div>暂无发放记录</div>
            <div className="pr-empty-sub">为顾客发放停车券后记录将显示在此处</div>
          </div>
        ) : (
          <div className="card-list">
            {list.map((item, idx) => (
              <article
                className="card pr-card"
                key={item.id ?? item.plate ?? idx}
              >
                <div className="pr-card-top">
                  <span className="pr-plate">
                    <Car size={14} strokeWidth={2.2} />
                    {item.plate || '—'}
                  </span>
                  <StatusBadge status={item.status} />
                </div>

                <div className="pr-card-meta">
                  <div className="pr-meta-row">
                    <Clock size={14} strokeWidth={2} className="pr-meta-icon" />
                    <span className="pr-meta-label">优惠时长</span>
                    <span className="pr-meta-value pr-meta-hours">
                      {item.hours !== undefined ? `${Number(item.hours)} 小时` : '—'}
                    </span>
                  </div>
                  <div className="pr-meta-row">
                    <Info size={14} strokeWidth={2} className="pr-meta-icon" />
                    <span className="pr-meta-label">发放原因</span>
                    <span className="pr-meta-value pr-meta-reason">
                      {item.reason || '—'}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </PullToRefresh>

      <style>{`
        .pr-header {
          padding: 8px 4px 16px;
        }
        .pr-summary {
          display: flex;
          align-items: center;
          gap: 12px;
          background: var(--bg-elevated);
          border-radius: var(--radius-md);
          padding: 14px 18px;
          border: 1px solid var(--line);
          box-shadow: var(--shadow-xs);
          margin-bottom: 14px;
        }
        .pr-summary-item {
          display: flex;
          align-items: center;
          gap: 8px;
          flex: 1;
        }
        .pr-summary-num {
          font-size: 20px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .pr-summary-label {
          font-size: 12px;
          color: var(--text-soft);
        }
        .pr-summary-divider {
          width: 1px;
          height: 24px;
          background: var(--line);
        }
        .card-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .pr-card {
          padding: 16px 18px;
        }
        .pr-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }
        .pr-plate {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 16px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: 0.08em;
        }
        .pr-plate > svg {
          color: var(--accent-deep);
        }
        .pr-card-meta {
          margin-top: 14px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .pr-meta-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
        }
        .pr-meta-icon {
          color: var(--text-muted);
          flex-shrink: 0;
        }
        .pr-meta-label {
          color: var(--text-muted);
          width: 60px;
          flex-shrink: 0;
        }
        .pr-meta-value {
          color: var(--ink);
          font-weight: 500;
          flex: 1;
        }
        .pr-meta-hours {
          color: var(--accent-deep);
          font-weight: 700;
        }
        .pr-meta-reason {
          color: var(--text-soft);
          font-weight: 400;
          font-size: 12px;
        }
        .pr-empty-sub {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }
      `}</style>
    </div>
  )
}
