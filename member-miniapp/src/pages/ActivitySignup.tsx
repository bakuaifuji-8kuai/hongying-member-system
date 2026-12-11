import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, MapPin, Clock, ChevronLeft, CheckCircle2, Users } from 'lucide-react'
import { Toast } from 'antd-mobile'
import request from '../services/request'
import { MID_AUTUMN_ACTIVITIES } from '../utils/midAutumnSeed'

interface ActivityItem {
  id: number
  title: string
  date: string
  time: string
  location: string
  joined: number
  limit: number
  signed: boolean
  reward: number
}

export default function ActivitySignup() {
  const navigate = useNavigate()
  const [list, setList] = useState<ActivityItem[]>([])
  const [loading, setLoading] = useState(false)

  async function fetchData() {
    // 纯静态 COS 托管，无真实后端接口，直接使用 mock 种子数据
    try {
      const d = await request.get<unknown, ActivityItem[]>('/capp/activity-signup')
      if (d && d.length > 0) { setList(d); return }
    } catch {}
    setList(MID_AUTUMN_ACTIVITIES as unknown as ActivityItem[])
  }

  useEffect(() => {
    fetchData()
  }, [])

  async function handleSignup(item: ActivityItem) {
    if (item.signed || loading) return
    setLoading(true)
    try {
      await request.post(`/capp/activity-signup/${item.id}/signup`)
      Toast.show({ content: '报名成功', icon: 'success' })
      fetchData()
    } catch {
      // mock 模式：本地模拟报名成功
      Toast.show({ content: '报名成功（演示模式）', icon: 'success' })
      setList(prev => prev.map(a =>
        a.id === item.id ? { ...a, signed: true, joined: a.joined + 1 } : a
      ))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page activity-page">
      <header className="as-header">
        <button className="as-back" onClick={() => navigate(-1)} aria-label="返回">
          <ChevronLeft size={22} />
        </button>
        <span className="as-title">活动报名</span>
        <span className="as-placeholder" />
      </header>

      <div className="as-body">
        <div className="as-banner">
          <Calendar size={20} />
          <span>精彩活动等你参与，立即报名</span>
        </div>

        {list.length ? (
          list.map((item) => {
            const pct = item.limit > 0
              ? Math.min(100, Math.round((item.joined / item.limit) * 100))
              : 0
            const full = item.joined >= item.limit
            return (
              <div key={item.id} className="card as-card">
                <div className="as-card-head">
                  <div className="as-card-icon">
                    <Calendar size={20} />
                  </div>
                  <p className="as-card-title">{item.title}</p>
                </div>

                <div className="as-info">
                  <div className="as-info-row">
                    <Calendar size={13} />
                    <span>{item.date} {item.time}</span>
                  </div>
                  <div className="as-info-row">
                    <MapPin size={13} />
                    <span>{item.location}</span>
                  </div>
                  {item.reward > 0 && (
                    <div className="as-info-row reward">
                      <CheckCircle2 size={13} />
                      <span>参与奖励 {item.reward} 金币</span>
                    </div>
                  )}
                </div>

                <div className="as-progress-wrap">
                  <div className="as-progress-info">
                    <Users size={12} />
                    <span>已报名 {item.joined}/{item.limit} 人</span>
                  </div>
                  <div className="as-progress">
                    <div className="as-progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                </div>

                <button
                  className={`as-btn ${item.signed ? 'signed' : ''}`}
                  disabled={item.signed || full || loading}
                  onClick={() => handleSignup(item)}
                >
                  {item.signed ? (
                    <>
                      <CheckCircle2 size={14} />
                      已报名
                    </>
                  ) : full ? '名额已满' : '立即报名'}
                </button>
              </div>
            )
          })
        ) : (
          <div className="empty-state">
            <Calendar size={36} color="var(--ink-4)" />
            <span className="empty-text">暂无活动</span>
          </div>
        )}
      </div>

      <style>{`
        .as-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .as-back, .as-placeholder {
          width: 32px; height: 32px;
        }
        .as-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .as-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .as-body { padding: 12px; }
        .as-banner {
          display: flex; align-items: center; gap: 6px;
          padding: 10px 14px;
          margin-bottom: 12px;
          background: var(--primary-soft);
          border-radius: 10px;
          color: var(--primary);
          font-size: 13px; font-weight: 600;
        }
        .as-card {
          margin-bottom: 12px;
          padding: 14px;
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          box-shadow: 0 1px 3px rgba(0,0,0,0.06);
        }
        .as-card-head {
          display: flex; gap: 10px; align-items: center;
        }
        .as-card-icon {
          width: 40px; height: 40px;
          border-radius: 10px;
          background: var(--primary-soft);
          color: var(--primary);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .as-card-title {
          flex: 1;
          font-size: 15px; font-weight: 600; color: var(--ink);
          line-height: 1.4;
        }
        .as-info {
          margin-top: 12px;
          padding: 10px 12px;
          background: var(--bg);
          border-radius: 8px;
          display: flex; flex-direction: column; gap: 6px;
        }
        .as-info-row {
          display: flex; align-items: center; gap: 6px;
          font-size: 12px; color: var(--text-muted);
        }
        .as-info-row.reward {
          color: var(--accent-deep);
          font-weight: 600;
        }
        .as-progress-wrap {
          margin-top: 12px;
        }
        .as-progress-info {
          display: flex; align-items: center; gap: 4px;
          font-size: 12px; color: var(--text-muted);
          margin-bottom: 6px;
        }
        .as-progress {
          width: 100%; height: 6px;
          border-radius: 3px;
          background: var(--line);
          overflow: hidden;
        }
        .as-progress-fill {
          height: 100%;
          background: var(--primary);
          border-radius: 3px;
          transition: width .3s;
        }
        .as-btn {
          margin-top: 12px;
          width: 100%;
          padding: 11px;
          border: none;
          border-radius: 10px;
          background: var(--primary);
          color: #fff;
          font-size: 15px; font-weight: 600;
          cursor: pointer; transition: all .2s;
          display: flex; align-items: center; justify-content: center; gap: 4px;
        }
        .as-btn:active { transform: scale(.98); }
        .as-btn.signed {
          background: var(--success-soft);
          color: var(--success);
        }
        .as-btn:disabled { cursor: not-allowed; }
      `}</style>
    </div>
  )
}
