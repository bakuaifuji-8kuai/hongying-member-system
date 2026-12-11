import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Camera, Coins, ChevronLeft, CheckCircle2, Image } from 'lucide-react'
import { Toast } from 'antd-mobile'
import request from '../services/request'

interface PhotoActivity {
  id: number
  title: string
  desc: string
  points: number
  uploaded: boolean
}

interface PhotoData {
  todayLimit: number
  todayUploaded: number
  pointsPerPhoto: number
  activities: PhotoActivity[]
}

export default function PhotoPoints() {
  const navigate = useNavigate()
  const [data, setData] = useState<PhotoData | null>(null)
  const [loadingId, setLoadingId] = useState<number | null>(null)

  async function fetchData() {
    try {
      const d = await request.get<unknown, PhotoData>('/capp/photo-points')
      setData(d)
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  async function handleUpload(item: PhotoActivity) {
    if (item.uploaded || loadingId != null) return
    setLoadingId(item.id)
    try {
      const res = await request.post<unknown, { points: number; message: string }>('/capp/photo-points', {
        activityId: item.id,
      })
      Toast.show({ content: res.message || `获得${res.points}金币`, icon: 'success' })
      fetchData()
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    } finally {
      setLoadingId(null)
    }
  }

  const uploaded = data?.todayUploaded ?? 0
  const limit = data?.todayLimit ?? 0
  const progress = limit > 0 ? Math.min(100, (uploaded / limit) * 100) : 0

  return (
    <div className="page photo-points-page">
      <header className="php-header">
        <button className="php-back" onClick={() => navigate(-1)} aria-label="返回">
          <ChevronLeft size={22} />
        </button>
        <span className="php-title">拍照金币</span>
        <span className="php-placeholder" />
      </header>

      <div className="php-body">
        {/* Progress card */}
        <div className="php-progress-card">
          <div className="php-progress-glow" />
          <div className="php-progress-top">
            <div className="php-progress-icon">
              <Camera size={26} />
            </div>
            <div className="php-progress-info">
              <span className="php-progress-label">今日已拍照</span>
              <span className="php-progress-val">{uploaded} / {limit}</span>
            </div>
            <div className="php-points-info">
              <Coins size={16} color="#fbbf24" />
              <span>+{data?.pointsPerPhoto ?? 0}/张</span>
            </div>
          </div>
          <div className="php-progress-bar">
            <div className="php-progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <p className="php-progress-tip">
            每完成一次拍照可获得{data?.pointsPerPhoto ?? 0}金币，每日上限{limit}次
          </p>
        </div>

        {/* Activities */}
        <section className="section card php-activities-card">
          <div className="section-head" style={{ padding: '14px 16px 8px' }}>
            <div className="section-title">
              <span className="accent-bar" />
              <span>拍照任务</span>
            </div>
          </div>
          {(data?.activities || []).length ? (
            <div className="php-activities-list">
              {(data?.activities || []).map((a) => (
                <div key={a.id} className={`php-activity-item ${a.uploaded ? 'uploaded' : ''}`}>
                  <div className="php-activity-icon">
                    {a.uploaded ? <CheckCircle2 size={20} /> : <Image size={20} />}
                  </div>
                  <div className="php-activity-info">
                    <span className="php-activity-title">{a.title}</span>
                    <span className="php-activity-desc">{a.desc}</span>
                    <span className="php-activity-points">
                      <Coins size={11} />
                      +{a.points}金币
                    </span>
                  </div>
                  <button
                    className="php-activity-btn"
                    disabled={a.uploaded || loadingId === a.id}
                    onClick={() => handleUpload(a)}
                  >
                    {a.uploaded ? '已完成' : loadingId === a.id ? '上传中…' : '拍照'}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Camera size={36} color="var(--ink-4)" />
              <span className="empty-text">暂无拍照任务</span>
            </div>
          )}
        </section>
      </div>

      <style>{`
        .php-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .php-back, .php-placeholder { width: 32px; height: 32px; }
        .php-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .php-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .php-body { padding: 12px; padding-bottom: 24px; }
        .php-progress-card {
          position: relative;
          padding: 18px 18px 16px;
          margin-bottom: 12px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 55%, #3b82f6 100%);
          color: #fff;
          box-shadow: 0 4px 14px rgba(37, 99, 235, 0.25);
        }
        .php-progress-glow {
          position: absolute; inset: 0;
          background:
            radial-gradient(100% 80% at 100% 0%, rgba(201, 168, 106, 0.22) 0%, transparent 55%),
            radial-gradient(80% 60% at 0% 100%, rgba(255, 255, 255, 0.08) 0%, transparent 55%);
        }
        .php-progress-top {
          position: relative;
          display: flex; align-items: center; gap: 12px;
        }
        .php-progress-icon {
          width: 48px; height: 48px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.2);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .php-progress-info { flex: 1; display: flex; flex-direction: column; gap: 2px; }
        .php-progress-label { font-size: 12px; opacity: 0.85; }
        .php-progress-val { font-size: 20px; font-weight: 700; }
        .php-points-info {
          display: flex; align-items: center; gap: 4px;
          padding: 6px 10px;
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.2);
          font-size: 12px; font-weight: 600;
        }
        .php-progress-bar {
          position: relative;
          margin-top: 16px;
          height: 6px;
          border-radius: 3px;
          background: rgba(255, 255, 255, 0.2);
          overflow: hidden;
        }
        .php-progress-fill {
          height: 100%;
          border-radius: 3px;
          background: linear-gradient(90deg, #fbbf24, #f59e0b);
          transition: width .3s;
        }
        .php-progress-tip {
          position: relative;
          margin-top: 10px;
          font-size: 12px; opacity: 0.85;
        }
        .php-activities-card { padding: 0 0 8px; }
        .php-activities-list { padding: 4px 16px 8px; }
        .php-activity-item {
          display: flex; align-items: center; gap: 12px;
          padding: 14px 0;
          border-bottom: 1px solid var(--line-soft);
        }
        .php-activity-item:last-child { border-bottom: none; }
        .php-activity-icon {
          width: 40px; height: 40px;
          border-radius: 10px;
          background: var(--primary-soft);
          color: var(--primary);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .php-activity-item.uploaded .php-activity-icon {
          background: var(--success-soft);
          color: var(--success);
        }
        .php-activity-info { flex: 1; display: flex; flex-direction: column; gap: 3px; min-width: 0; }
        .php-activity-title { font-size: 14px; font-weight: 600; color: var(--ink); }
        .php-activity-desc { font-size: 12px; color: var(--text-muted); }
        .php-activity-points {
          display: flex; align-items: center; gap: 2px;
          font-size: 11px; font-weight: 600; color: var(--accent-deep);
        }
        .php-activity-btn {
          flex-shrink: 0;
          padding: 7px 16px;
          border: none;
          border-radius: 16px;
          background: var(--primary);
          color: #fff;
          font-size: 12px; font-weight: 600;
          cursor: pointer;
          transition: all .2s;
        }
        .php-activity-btn:active { transform: scale(.96); }
        .php-activity-btn:disabled {
          background: var(--line);
          color: var(--text-muted);
          cursor: not-allowed;
        }
        .php-activity-item.uploaded .php-activity-btn {
          background: var(--success-soft);
          color: var(--success);
        }
      `}</style>
    </div>
  )
}
