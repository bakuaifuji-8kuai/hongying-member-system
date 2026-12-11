import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ClipboardList, Coins, Clock, ChevronLeft, CheckCircle2 } from 'lucide-react'
import { Toast } from 'antd-mobile'
import request from '../services/request'

interface SurveyItem {
  id: number
  title: string
  reward: number
  questions: number
  answered: boolean
  endTime: string
  status: 'active' | 'expired'
}

export default function Survey() {
  const navigate = useNavigate()
  const [list, setList] = useState<SurveyItem[]>([])

  async function fetchData() {
    try {
      const d = await request.get<SurveyItem[]>('/capp/survey')
      setList(d || [])
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div className="page survey-page">
      <header className="sv-header">
        <button className="sv-back" onClick={() => navigate(-1)} aria-label="返回">
          <ChevronLeft size={22} />
        </button>
        <span className="sv-title">问卷调查</span>
        <span className="sv-placeholder" />
      </header>

      <div className="sv-body">
        <div className="sv-banner">
          <ClipboardList size={20} />
          <span>答题赢金币，让您的声音被听见</span>
        </div>

        {list.length ? (
          list.map((item) => {
            const expired = item.status === 'expired'
            return (
              <div key={item.id} className="card sv-card">
                <div className="sv-card-top">
                  <div className="sv-card-icon">
                    <ClipboardList size={20} />
                  </div>
                  <div className="sv-card-info">
                    <p className="sv-title-text">{item.title}</p>
                    <div className="sv-meta">
                      <span className="sv-meta-item">
                        <Coins size={11} />
                        奖励 {item.reward} 金币
                      </span>
                      <span className="sv-meta-item">
                        <ClipboardList size={11} />
                        {item.questions} 题
                      </span>
                      <span className="sv-meta-item">
                        <Clock size={11} />
                        {item.endTime}截止
                      </span>
                    </div>
                  </div>
                </div>
                <div className="sv-card-action">
                  {item.answered ? (
                    <button className="sv-btn answered" disabled>
                      <CheckCircle2 size={14} />
                      已答题
                    </button>
                  ) : expired ? (
                    <button className="sv-btn expired" disabled>已结束</button>
                  ) : (
                    <button
                      className="sv-btn"
                      onClick={() => navigate(`/survey/${item.id}`)}
                    >
                      去答题
                    </button>
                  )}
                </div>
              </div>
            )
          })
        ) : (
          <div className="empty-state">
            <ClipboardList size={36} color="var(--ink-4)" />
            <span className="empty-text">暂无问卷</span>
          </div>
        )}
      </div>

      <style>{`
        .sv-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .sv-back, .sv-placeholder {
          width: 32px; height: 32px;
        }
        .sv-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .sv-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .sv-body { padding: 12px; }
        .sv-banner {
          display: flex; align-items: center; gap: 6px;
          padding: 10px 14px;
          margin-bottom: 12px;
          background: var(--primary-soft);
          border-radius: 10px;
          color: var(--primary);
          font-size: 13px; font-weight: 600;
        }
        .sv-card {
          margin-bottom: 12px;
          padding: 14px;
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          box-shadow: 0 1px 3px rgba(0,0,0,0.06);
        }
        .sv-card-top {
          display: flex; gap: 12px; align-items: flex-start;
        }
        .sv-card-icon {
          width: 44px; height: 44px;
          border-radius: 10px;
          background: var(--primary-soft);
          color: var(--primary);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .sv-card-info { flex: 1; min-width: 0; }
        .sv-title-text {
          font-size: 15px; font-weight: 600; color: var(--ink);
          line-height: 1.4;
        }
        .sv-meta {
          display: flex; flex-wrap: wrap; gap: 10px;
          margin-top: 8px;
        }
        .sv-meta-item {
          display: flex; align-items: center; gap: 3px;
          font-size: 11px; color: var(--text-muted);
        }
        .sv-card-action {
          margin-top: 12px;
          display: flex; justify-content: flex-end;
        }
        .sv-btn {
          padding: 8px 18px;
          border: none;
          border-radius: 16px;
          background: var(--primary);
          color: #fff;
          font-size: 13px; font-weight: 600;
          cursor: pointer; transition: all .2s;
          display: flex; align-items: center; gap: 4px;
        }
        .sv-btn:active { transform: scale(.96); }
        .sv-btn.answered {
          background: var(--success-soft);
          color: var(--success);
        }
        .sv-btn.expired {
          background: var(--line);
          color: var(--text-muted);
        }
        .sv-btn:disabled { cursor: not-allowed; }
      `}</style>
    </div>
  )
}
