import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Users, Clock, ChevronLeft } from 'lucide-react'
import { Toast } from 'antd-mobile'
import request from '../services/request'

interface GroupBuyItem {
  id: number
  name: string
  price: number
  originalPrice: number
  minCount: number
  joined: number
  status: 'ongoing' | 'success'
  endTime: string
  image: string
}

export default function GroupBuy() {
  const navigate = useNavigate()
  const [list, setList] = useState<GroupBuyItem[]>([])
  const [loading, setLoading] = useState(false)

  async function fetchData() {
    try {
      const d = await request.get<unknown, GroupBuyItem[]>('/capp/group-buy')
      setList(d || [])
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  async function handleJoin(item: GroupBuyItem) {
    if (item.status === 'success' || loading) return
    setLoading(true)
    try {
      await request.post(`/capp/group-buy/${item.id}/join`)
      Toast.show({ content: '参与成功', icon: 'success' })
      fetchData()
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page group-buy-page">
      <header className="gb-header">
        <button className="gb-back" onClick={() => navigate(-1)} aria-label="返回">
          <ChevronLeft size={22} />
        </button>
        <span className="gb-title">拼团专区</span>
        <span className="gb-placeholder" />
      </header>

      <div className="gb-body">
        <div className="gb-banner">
          <Users size={20} />
          <span>邀请好友拼团，享受超值低价</span>
        </div>

        {list.length ? (
          list.map((item) => {
            const pct = Math.min(100, Math.round((item.joined / item.minCount) * 100))
            const success = item.status === 'success'
            return (
              <div key={item.id} className="card gb-card">
                <div className="gb-card-top">
                  <div
                    className="gb-img"
                    style={item.image ? { backgroundImage: `url(${item.image})` } : undefined}
                  >
                    {!item.image && <Users size={28} color="var(--ink-4)" />}
                  </div>
                  <div className="gb-info">
                    <p className="gb-name">{item.name}</p>
                    <div className="gb-price-row">
                      <span className="gb-price">¥{item.price}</span>
                      <span className="gb-origin">¥{item.originalPrice}</span>
                    </div>
                    <div className="gb-meta">
                      <Clock size={11} />
                      <span>{item.endTime}结束</span>
                    </div>
                  </div>
                  <span className={`gb-badge ${success ? 'success' : 'ongoing'}`}>
                    {success ? '已成团' : '进行中'}
                  </span>
                </div>

                <div className="gb-progress-wrap">
                  <div className="gb-progress-info">
                    <Users size={12} />
                    <span>已参团 {item.joined}/{item.minCount} 人</span>
                  </div>
                  <div className="gb-progress">
                    <div
                      className="gb-progress-fill"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <button
                  className={`gb-btn ${success ? 'success' : ''}`}
                  disabled={success || loading}
                  onClick={() => handleJoin(item)}
                >
                  {success ? '已成团' : '参与拼团'}
                </button>
              </div>
            )
          })
        ) : (
          <div className="empty-state">
            <Users size={36} color="var(--ink-4)" />
            <span className="empty-text">暂无拼团活动</span>
          </div>
        )}
      </div>

      <style>{`
        .gb-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .gb-back, .gb-placeholder {
          width: 32px; height: 32px;
        }
        .gb-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .gb-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .gb-body { padding: 12px; }
        .gb-banner {
          display: flex; align-items: center; gap: 6px;
          padding: 10px 14px;
          margin-bottom: 12px;
          background: var(--primary-soft);
          border-radius: 10px;
          color: var(--primary);
          font-size: 13px; font-weight: 600;
        }
        .gb-card {
          margin-bottom: 12px;
          padding: 14px;
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          box-shadow: 0 1px 3px rgba(0,0,0,0.06);
        }
        .gb-card-top {
          display: flex; gap: 12px; align-items: flex-start;
          position: relative;
        }
        .gb-img {
          width: 84px; height: 84px;
          border-radius: 10px;
          background-size: cover; background-position: center;
          background-color: var(--bg);
          flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
        }
        .gb-info { flex: 1; min-width: 0; }
        .gb-name {
          font-size: 15px; font-weight: 600; color: var(--ink);
          line-height: 1.4;
          padding-right: 60px;
        }
        .gb-price-row {
          display: flex; align-items: baseline; gap: 6px;
          margin-top: 6px;
        }
        .gb-price {
          font-size: 20px; font-weight: 700; color: var(--accent-deep);
        }
        .gb-origin {
          font-size: 12px; color: var(--text-muted);
          text-decoration: line-through;
        }
        .gb-meta {
          display: flex; align-items: center; gap: 3px;
          margin-top: 6px;
          font-size: 11px; color: var(--text-muted);
        }
        .gb-badge {
          position: absolute; top: 0; right: 0;
          padding: 3px 8px;
          border-radius: 10px;
          font-size: 11px; font-weight: 600;
        }
        .gb-badge.ongoing {
          background: var(--primary-soft);
          color: var(--primary);
        }
        .gb-badge.success {
          background: var(--success-soft);
          color: var(--success);
        }
        .gb-progress-wrap {
          margin-top: 14px;
        }
        .gb-progress-info {
          display: flex; align-items: center; gap: 4px;
          font-size: 12px; color: var(--text-muted);
          margin-bottom: 6px;
        }
        .gb-progress {
          width: 100%; height: 6px;
          border-radius: 3px;
          background: var(--line);
          overflow: hidden;
        }
        .gb-progress-fill {
          height: 100%;
          background: var(--primary);
          border-radius: 3px;
          transition: width .3s;
        }
        .gb-btn {
          margin-top: 12px;
          width: 100%;
          padding: 11px;
          border: none;
          border-radius: 10px;
          background: var(--primary);
          color: #fff;
          font-size: 15px; font-weight: 600;
          cursor: pointer; transition: all .2s;
        }
        .gb-btn:active { transform: scale(.98); }
        .gb-btn.success {
          background: var(--success-soft);
          color: var(--success);
        }
        .gb-btn:disabled { cursor: not-allowed; }
      `}</style>
    </div>
  )
}
