import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Vote as VoteIcon, ChevronLeft, CheckCircle2, Users } from 'lucide-react'
import { Toast } from 'antd-mobile'
import request from '../services/request'

interface VoteOption {
  id: number
  text: string
  votes: number
}

interface VoteItem {
  id: number
  title: string
  voted: boolean
  totalVotes: number
  endTime: string
  options: VoteOption[]
}

export default function Vote() {
  const navigate = useNavigate()
  const [list, setList] = useState<VoteItem[]>([])
  const [loading, setLoading] = useState(false)

  async function fetchData() {
    try {
      const d = await request.get<VoteItem[]>('/capp/vote')
      setList(d || [])
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  async function handleVote(item: VoteItem, optionId: number) {
    if (item.voted || loading) return
    setLoading(true)
    try {
      await request.post(`/v1/capp/vote/${item.id}/vote`, { optionId })
      Toast.show({ content: '投票成功', icon: 'success' })
      fetchData()
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page vote-page">
      <header className="vt-header">
        <button className="vt-back" onClick={() => navigate(-1)} aria-label="返回">
          <ChevronLeft size={22} />
        </button>
        <span className="vt-title">投票</span>
        <span className="vt-placeholder" />
      </header>

      <div className="vt-body">
        <div className="vt-banner">
          <VoteIcon size={20} />
          <span>参与投票，表达您的观点</span>
        </div>

        {list.length ? (
          list.map((item) => (
            <div key={item.id} className="card vt-card">
              <div className="vt-card-head">
                <div className="vt-card-title-row">
                  <p className="vt-card-title">{item.title}</p>
                  {item.voted && (
                    <span className="vt-voted-badge">
                      <CheckCircle2 size={12} />
                      已投票
                    </span>
                  )}
                </div>
                <div className="vt-meta">
                  <span className="vt-meta-item">
                    <Users size={11} />
                    {item.totalVotes} 人参与
                  </span>
                  <span className="vt-meta-item">
                    截止 {item.endTime}
                  </span>
                </div>
              </div>

              <div className="vt-options">
                {item.options.map((opt) => {
                  const pct = item.totalVotes > 0
                    ? Math.round((opt.votes / item.totalVotes) * 100)
                    : 0
                  return (
                    <div key={opt.id} className="vt-option">
                      {item.voted ? (
                        <>
                          <div className="vt-option-row">
                            <span className="vt-option-text">{opt.text}</span>
                            <span className="vt-option-pct">{pct}%</span>
                          </div>
                          <div className="vt-option-bar">
                            <div
                              className="vt-option-fill"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="vt-option-votes">{opt.votes} 票</span>
                        </>
                      ) : (
                        <button
                          className="vt-option-btn"
                          disabled={loading}
                          onClick={() => handleVote(item, opt.id)}
                        >
                          <span className="vt-option-text">{opt.text}</span>
                          <span className="vt-option-votes">{opt.votes} 票</span>
                        </button>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <VoteIcon size={36} color="var(--ink-4)" />
            <span className="empty-text">暂无投票</span>
          </div>
        )}
      </div>

      <style>{`
        .vt-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .vt-back, .vt-placeholder {
          width: 32px; height: 32px;
        }
        .vt-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .vt-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .vt-body { padding: 12px; }
        .vt-banner {
          display: flex; align-items: center; gap: 6px;
          padding: 10px 14px;
          margin-bottom: 12px;
          background: var(--primary-soft);
          border-radius: 10px;
          color: var(--primary);
          font-size: 13px; font-weight: 600;
        }
        .vt-card {
          margin-bottom: 12px;
          padding: 14px;
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          box-shadow: 0 1px 3px rgba(0,0,0,0.06);
        }
        .vt-card-head {
          border-bottom: 1px solid var(--line-soft);
          padding-bottom: 10px;
        }
        .vt-card-title-row {
          display: flex; align-items: flex-start; justify-content: space-between;
          gap: 8px;
        }
        .vt-card-title {
          flex: 1;
          font-size: 15px; font-weight: 600; color: var(--ink);
          line-height: 1.4;
        }
        .vt-voted-badge {
          display: flex; align-items: center; gap: 3px;
          padding: 3px 8px;
          border-radius: 10px;
          background: var(--success-soft);
          color: var(--success);
          font-size: 11px; font-weight: 600;
          flex-shrink: 0;
        }
        .vt-meta {
          display: flex; flex-wrap: wrap; gap: 12px;
          margin-top: 6px;
        }
        .vt-meta-item {
          display: flex; align-items: center; gap: 3px;
          font-size: 11px; color: var(--text-muted);
        }
        .vt-options {
          margin-top: 12px;
          display: flex; flex-direction: column; gap: 10px;
        }
        .vt-option {
          width: 100%;
        }
        .vt-option-row {
          display: flex; align-items: center; justify-content: space-between;
          gap: 8px;
          margin-bottom: 5px;
        }
        .vt-option-text {
          font-size: 13px; color: var(--ink);
        }
        .vt-option-pct {
          font-size: 12px; font-weight: 600; color: var(--primary);
        }
        .vt-option-bar {
          width: 100%; height: 6px;
          border-radius: 3px;
          background: var(--line);
          overflow: hidden;
        }
        .vt-option-fill {
          height: 100%;
          background: var(--primary);
          border-radius: 3px;
          transition: width .3s;
        }
        .vt-option-votes {
          display: block;
          margin-top: 4px;
          font-size: 11px; color: var(--text-muted);
          text-align: right;
        }
        .vt-option-btn {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid var(--line);
          border-radius: 8px;
          background: var(--bg);
          cursor: pointer; transition: all .2s;
          display: flex; align-items: center; justify-content: space-between;
          gap: 8px;
          text-align: left;
        }
        .vt-option-btn:active {
          background: var(--primary-soft);
          border-color: var(--primary);
        }
        .vt-option-btn:disabled { cursor: not-allowed; }
      `}</style>
    </div>
  )
}
