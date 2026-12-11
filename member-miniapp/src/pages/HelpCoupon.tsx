import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Heart, ChevronLeft, Clock, CheckCircle2, Users } from 'lucide-react'
import { Toast } from 'antd-mobile'
import request from '../services/request'

interface HelpCouponItem {
  id: number
  couponName: string
  needHelp: number
  helped: number
  endTime: string
  status: 'active' | 'success' | 'expired'
}

interface HelpCouponData {
  active: HelpCouponItem[]
  history: HelpCouponItem[]
}

const STATUS_LABEL: Record<string, string> = {
  active: '助力中',
  success: '成功',
  expired: '过期',
}

export default function HelpCoupon() {
  const navigate = useNavigate()
  const [data, setData] = useState<HelpCouponData | null>(null)
  const [loading, setLoading] = useState(false)

  async function fetchData() {
    try {
      const d = await request.get<unknown, HelpCouponData>('/capp/help-coupon')
      setData(d)
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  async function handleHelp(item: HelpCouponItem) {
    if (item.status !== 'active' || loading) return
    setLoading(true)
    try {
      await request.post(`/capp/help-coupon/${item.id}/help`)
      Toast.show({ content: '助力成功', icon: 'success' })
      fetchData()
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    } finally {
      setLoading(false)
    }
  }

  const active = data?.active || []
  const history = data?.history || []

  return (
    <div className="page help-coupon-page">
      <header className="hc-header">
        <button className="hc-back" onClick={() => navigate(-1)} aria-label="返回">
          <ChevronLeft size={22} />
        </button>
        <span className="hc-title">助力券</span>
        <span className="hc-placeholder" />
      </header>

      <div className="hc-body">
        <div className="hc-banner">
          <Heart size={20} />
          <span>邀请好友助力，免费领好券</span>
        </div>

        <section className="card hc-section">
          <div className="section-head" style={{ padding: '16px 16px 10px' }}>
            <div className="section-title">
              <span className="accent-bar" />
              <span>进行中</span>
            </div>
          </div>
          {active.length ? (
            <div className="hc-list">
              {active.map((item) => {
                const pct = Math.min(100, Math.round((item.helped / item.needHelp) * 100))
                const done = item.helped >= item.needHelp
                return (
                  <div key={item.id} className="hc-card">
                    <div className="hc-card-top">
                      <div className="hc-card-icon">
                        <Heart size={20} />
                      </div>
                      <div className="hc-card-info">
                        <p className="hc-card-name">{item.couponName}</p>
                        <div className="hc-card-meta">
                          <Clock size={11} />
                          <span>{item.endTime}结束</span>
                        </div>
                      </div>
                      <span className="hc-badge active">{STATUS_LABEL[item.status]}</span>
                    </div>

                    <div className="hc-progress-wrap">
                      <div className="hc-progress-info">
                        <Users size={12} />
                        <span>已助力 {item.helped}/{item.needHelp} 人</span>
                      </div>
                      <div className="hc-progress">
                        <div className="hc-progress-fill" style={{ width: `${pct}%` }} />
                      </div>
                    </div>

                    <button
                      className="hc-btn"
                      disabled={done || loading}
                      onClick={() => handleHelp(item)}
                    >
                      {done ? '助力已完成' : '邀请助力'}
                    </button>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="empty-state">
              <Heart size={36} color="var(--ink-4)" />
              <span className="empty-text">暂无进行中的助力</span>
            </div>
          )}
        </section>

        <section className="card hc-section">
          <div className="section-head" style={{ padding: '16px 16px 10px' }}>
            <div className="section-title">
              <span className="accent-bar" />
              <span>历史记录</span>
            </div>
          </div>
          {history.length ? (
            <div className="hc-list">
              {history.map((item) => {
                const success = item.status === 'success'
                return (
                  <div key={item.id} className={`hc-card history ${success ? 'success' : 'expired'}`}>
                    <div className="hc-card-top">
                      <div className="hc-card-icon">
                        <Heart size={20} />
                      </div>
                      <div className="hc-card-info">
                        <p className="hc-card-name">{item.couponName}</p>
                        <div className="hc-card-meta">
                          <Clock size={11} />
                          <span>{item.endTime}结束</span>
                        </div>
                      </div>
                      <span className={`hc-badge ${success ? 'success' : 'expired'}`}>
                        {success ? (
                          <>
                            <CheckCircle2 size={11} />
                            {STATUS_LABEL[item.status]}
                          </>
                        ) : (
                          STATUS_LABEL[item.status]
                        )}
                      </span>
                    </div>
                    <div className="hc-progress-wrap">
                      <div className="hc-progress-info">
                        <Users size={12} />
                        <span>助力 {item.helped}/{item.needHelp} 人</span>
                      </div>
                      <div className="hc-progress">
                        <div className="hc-progress-fill" style={{ width: `${Math.min(100, Math.round((item.helped / item.needHelp) * 100))}%` }} />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="empty-state">
              <Clock size={36} color="var(--ink-4)" />
              <span className="empty-text">暂无历史记录</span>
            </div>
          )}
        </section>
      </div>

      <style>{`
        .hc-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .hc-back, .hc-placeholder {
          width: 32px; height: 32px;
        }
        .hc-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .hc-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .hc-body { padding: 12px; }
        .hc-banner {
          display: flex; align-items: center; gap: 6px;
          padding: 10px 14px;
          margin-bottom: 12px;
          background: var(--primary-soft);
          border-radius: 10px;
          color: var(--primary);
          font-size: 13px; font-weight: 600;
        }
        .hc-section {
          margin-bottom: 12px;
          padding: 0;
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          box-shadow: 0 1px 3px rgba(0,0,0,0.06);
        }
        .hc-list {
          padding: 4px 12px 14px;
          display: flex; flex-direction: column; gap: 10px;
        }
        .hc-card {
          padding: 12px;
          background: var(--bg);
          border-radius: var(--radius-md);
          border: 1px solid var(--line-soft);
        }
        .hc-card.history { opacity: 0.85; }
        .hc-card-top {
          display: flex; gap: 10px; align-items: flex-start;
          position: relative;
        }
        .hc-card-icon {
          width: 40px; height: 40px;
          border-radius: 10px;
          background: var(--primary-soft);
          color: var(--primary);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .hc-card.history.expired .hc-card-icon {
          background: var(--line);
          color: var(--text-muted);
        }
        .hc-card.history.success .hc-card-icon {
          background: var(--success-soft);
          color: var(--success);
        }
        .hc-card-info { flex: 1; min-width: 0; padding-right: 50px; }
        .hc-card-name {
          font-size: 14px; font-weight: 600; color: var(--ink);
          line-height: 1.4;
        }
        .hc-card-meta {
          display: flex; align-items: center; gap: 3px;
          margin-top: 4px;
          font-size: 11px; color: var(--text-muted);
        }
        .hc-badge {
          position: absolute; top: 0; right: 0;
          padding: 3px 8px;
          border-radius: 10px;
          font-size: 11px; font-weight: 600;
          display: flex; align-items: center; gap: 3px;
        }
        .hc-badge.active {
          background: var(--primary-soft);
          color: var(--primary);
        }
        .hc-badge.success {
          background: var(--success-soft);
          color: var(--success);
        }
        .hc-badge.expired {
          background: var(--line);
          color: var(--text-muted);
        }
        .hc-progress-wrap {
          margin-top: 12px;
        }
        .hc-progress-info {
          display: flex; align-items: center; gap: 4px;
          font-size: 12px; color: var(--text-muted);
          margin-bottom: 6px;
        }
        .hc-progress {
          width: 100%; height: 6px;
          border-radius: 3px;
          background: var(--line);
          overflow: hidden;
        }
        .hc-progress-fill {
          height: 100%;
          background: var(--primary);
          border-radius: 3px;
          transition: width .3s;
        }
        .hc-card.history.success .hc-progress-fill {
          background: var(--success);
        }
        .hc-card.history.expired .hc-progress-fill {
          background: var(--text-muted);
        }
        .hc-btn {
          margin-top: 12px;
          width: 100%;
          padding: 10px;
          border: none;
          border-radius: 8px;
          background: var(--primary);
          color: #fff;
          font-size: 14px; font-weight: 600;
          cursor: pointer; transition: all .2s;
        }
        .hc-btn:active { transform: scale(.98); }
        .hc-btn:disabled {
          background: var(--line);
          color: var(--text-muted);
          cursor: not-allowed;
        }
      `}</style>
    </div>
  )
}
