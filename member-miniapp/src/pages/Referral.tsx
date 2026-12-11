import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserPlus, Gift, ChevronLeft, Copy, Coins } from 'lucide-react'
import { Toast } from 'antd-mobile'
import request from '../services/request'

interface ReferralRecord {
  phone: string
  time: string
  reward: number
  status: 'pending' | 'success' | 'failed'
}

interface ReferralData {
  inviteCode: string
  inviteLink: string
  reward: number
  invited: number
  rewardEarned: number
  records: ReferralRecord[]
}

const STATUS_LABEL: Record<string, string> = {
  pending: '待发放',
  success: '已到账',
  failed: '失败',
}

export default function Referral() {
  const navigate = useNavigate()
  const [data, setData] = useState<ReferralData | null>(null)

  async function fetchData() {
    try {
      const d = await request.get<unknown, ReferralData>('/capp/referral')
      setData(d)
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  async function handleCopyCode() {
    if (!data?.inviteCode) return
    try {
      await navigator.clipboard.writeText(data.inviteCode)
      Toast.show({ content: '邀请码已复制', icon: 'success' })
    } catch {
      Toast.show({ content: '复制失败，请手动复制', icon: 'fail' })
    }
  }

  async function handleCopyLink() {
    if (!data?.inviteLink) return
    try {
      await navigator.clipboard.writeText(data.inviteLink)
      Toast.show({ content: '邀请链接已复制', icon: 'success' })
    } catch {
      Toast.show({ content: '复制失败，请手动复制', icon: 'fail' })
    }
  }

  return (
    <div className="page referral-page">
      <header className="rf-header">
        <button className="rf-back" onClick={() => navigate(-1)} aria-label="返回">
          <ChevronLeft size={22} />
        </button>
        <span className="rf-title">邀请有礼</span>
        <span className="rf-placeholder" />
      </header>

      <div className="rf-body">
        <div className="rf-hero">
          <div className="rf-hero-glow" />
          <div className="rf-hero-top">
            <div className="rf-hero-icon">
              <UserPlus size={28} />
            </div>
            <span className="rf-hero-label">邀请好友得奖励</span>
          </div>
          <div className="rf-stats">
            <div className="rf-stat">
              <Gift size={16} />
              <span className="rf-stat-val">{data?.invited ?? 0}</span>
              <span className="rf-stat-lbl">已邀请</span>
            </div>
            <div className="rf-stat-divider" />
            <div className="rf-stat">
              <Coins size={16} />
              <span className="rf-stat-val">{data?.rewardEarned ?? 0}</span>
              <span className="rf-stat-lbl">已得金币</span>
            </div>
          </div>
          <div className="rf-reward-tip">
            每邀请一位好友可得 {data?.reward ?? 0} 金币
          </div>
        </div>

        <section className="card rf-code-card">
          <div className="section-head" style={{ padding: '16px 16px 10px' }}>
            <div className="section-title">
              <span className="accent-bar" />
              <span>我的邀请码</span>
            </div>
          </div>
          <div className="rf-code-box">
            <span className="rf-code">{data?.inviteCode || '------'}</span>
            <button className="rf-copy-btn" onClick={handleCopyCode}>
              <Copy size={13} />
              复制邀请码
            </button>
          </div>
          <button className="rf-link-btn" onClick={handleCopyLink}>
            复制邀请链接
          </button>
        </section>

        <section className="card rf-records-card">
          <div className="section-head" style={{ padding: '16px 16px 10px' }}>
            <div className="section-title">
              <span className="accent-bar" />
              <span>邀请记录</span>
            </div>
          </div>
          {(data?.records || []).length ? (
            <div className="rf-records">
              {(data?.records || []).map((r, idx) => (
                <div key={idx} className="rf-record">
                  <div className="rf-record-info">
                    <span className="rf-record-phone">{r.phone}</span>
                    <span className="rf-record-time">{r.time}</span>
                  </div>
                  <div className="rf-record-right">
                    <span className="rf-record-reward">+{r.reward} 金币</span>
                    <span className={`rf-record-status ${r.status}`}>
                      {STATUS_LABEL[r.status] || r.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <UserPlus size={36} color="var(--ink-4)" />
              <span className="empty-text">暂无邀请记录</span>
            </div>
          )}
        </section>
      </div>

      <style>{`
        .rf-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .rf-back, .rf-placeholder {
          width: 32px; height: 32px;
        }
        .rf-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .rf-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .rf-body { padding: 12px; }
        .rf-hero {
          position: relative;
          margin: 4px 0 12px;
          padding: 26px 20px 22px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 55%, #3b82f6 100%);
          text-align: center;
        }
        .rf-hero-glow {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(100% 80% at 100% 0%, rgba(201, 168, 106, 0.2) 0%, transparent 55%),
            radial-gradient(80% 60% at 0% 100%, rgba(255, 255, 255, 0.08) 0%, transparent 55%);
        }
        .rf-hero-top {
          position: relative;
          display: flex; flex-direction: column; align-items: center; gap: 8px;
        }
        .rf-hero-icon {
          width: 56px; height: 56px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.18);
          backdrop-filter: blur(10px);
          display: flex; align-items: center; justify-content: center;
          color: #fff;
        }
        .rf-hero-label {
          color: #fff; font-size: 16px; font-weight: 600;
        }
        .rf-stats {
          position: relative;
          display: flex; align-items: center; justify-content: center;
          gap: 24px; margin-top: 20px;
        }
        .rf-stat {
          display: flex; flex-direction: column; align-items: center; gap: 2px;
          color: #fff;
        }
        .rf-stat-val { font-size: 22px; font-weight: 700; }
        .rf-stat-lbl { font-size: 11px; opacity: 0.8; }
        .rf-stat-divider {
          width: 1px; height: 32px;
          background: rgba(255, 255, 255, 0.2);
        }
        .rf-reward-tip {
          position: relative;
          margin-top: 14px;
          color: rgba(255, 255, 255, 0.9);
          font-size: 12px;
        }
        .rf-code-card {
          margin-bottom: 12px;
          padding: 0;
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          box-shadow: 0 1px 3px rgba(0,0,0,0.06);
        }
        .rf-code-box {
          display: flex; align-items: center; justify-content: space-between;
          gap: 10px;
          padding: 6px 16px 12px;
        }
        .rf-code {
          flex: 1;
          font-size: 20px; font-weight: 700; color: var(--primary);
          letter-spacing: 2px;
          font-family: monospace;
        }
        .rf-copy-btn {
          padding: 8px 14px;
          border: none;
          border-radius: 16px;
          background: var(--primary);
          color: #fff;
          font-size: 12px; font-weight: 600;
          cursor: pointer; transition: all .2s;
          display: flex; align-items: center; gap: 4px;
          flex-shrink: 0;
        }
        .rf-copy-btn:active { transform: scale(.96); }
        .rf-link-btn {
          display: block;
          margin: 0 16px 14px;
          padding: 10px;
          border: 1px dashed var(--primary);
          border-radius: 8px;
          background: var(--primary-soft);
          color: var(--primary);
          font-size: 13px; font-weight: 600;
          cursor: pointer; transition: all .2s;
        }
        .rf-link-btn:active { transform: scale(.98); }
        .rf-records-card {
          padding: 0;
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          box-shadow: 0 1px 3px rgba(0,0,0,0.06);
        }
        .rf-records {
          padding: 4px 12px 12px;
          display: flex; flex-direction: column; gap: 4px;
        }
        .rf-record {
          display: flex; align-items: center; justify-content: space-between;
          gap: 10px;
          padding: 12px;
          border-bottom: 1px solid var(--line-soft);
        }
        .rf-record:last-child { border-bottom: none; }
        .rf-record-info {
          display: flex; flex-direction: column; gap: 2px;
        }
        .rf-record-phone {
          font-size: 14px; font-weight: 600; color: var(--ink);
        }
        .rf-record-time {
          font-size: 11px; color: var(--text-muted);
        }
        .rf-record-right {
          display: flex; flex-direction: column; align-items: flex-end; gap: 2px;
        }
        .rf-record-reward {
          font-size: 13px; font-weight: 700; color: var(--accent-deep);
        }
        .rf-record-status {
          font-size: 11px;
          padding: 1px 6px;
          border-radius: 8px;
        }
        .rf-record-status.success {
          background: var(--success-soft);
          color: var(--success);
        }
        .rf-record-status.pending {
          background: var(--accent-soft);
          color: var(--accent-deep);
        }
        .rf-record-status.failed {
          background: var(--line);
          color: var(--text-muted);
        }
      `}</style>
    </div>
  )
}
