import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Car, Coins, ChevronLeft, ArrowRight, Clock } from 'lucide-react'
import { Toast } from 'antd-mobile'
import request from '../services/request'

interface ExchangeRecord {
  id: number
  time: string
  points: number
  hours: number
  plate: string
}

interface ExchangeData {
  currentPoints: number
  level: string
  freeHours: number
  exchangeRate: number
  records: ExchangeRecord[]
}

export default function ParkingExchange() {
  const navigate = useNavigate()
  const [data, setData] = useState<ExchangeData | null>(null)
  const [hours, setHours] = useState<number>(1)
  const [loading, setLoading] = useState(false)

  async function fetchData() {
    try {
      const d = await request.get<unknown, ExchangeData>('/capp/parking-exchange')
      setData(d)
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  async function handleExchange() {
    if (loading || hours <= 0) return
    setLoading(true)
    try {
      const res = await request.post<unknown, { message: string }>('/capp/parking-exchange', { hours })
      Toast.show({ content: res.message || '兑换成功', icon: 'success' })
      setHours(1)
      fetchData()
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    } finally {
      setLoading(false)
    }
  }

  const rate = data?.exchangeRate ?? 500
  const needPoints = hours * rate

  return (
    <div className="page parking-exchange-page">
      <header className="pe-header">
        <button className="pe-back" onClick={() => navigate(-1)} aria-label="返回">
          <ChevronLeft size={22} />
        </button>
        <span className="pe-title">金币兑换停车时长</span>
        <span className="pe-placeholder" />
      </header>

      <div className="pe-body">
        {/* Points card */}
        <div className="pe-points-card">
          <div className="pe-points-glow" />
          <div className="pe-points-icon">
            <Coins size={26} />
          </div>
          <span className="pe-points-label">当前金币</span>
          <span className="pe-points-val">{data?.currentPoints ?? 0}</span>
          <span className="pe-points-level">
            {data?.level || '普通会员'} · 每月{data?.freeHours ?? 0}小时免费停车
          </span>
        </div>

        {/* Exchange rate */}
        <section className="section card pe-rate-card">
          <div className="pe-rate-row">
            <div className="pe-rate-block">
              <Coins size={18} color="var(--accent-deep)" />
              <span className="pe-rate-val">{rate}</span>
              <span className="pe-rate-unit">金币</span>
            </div>
            <ArrowRight size={18} color="var(--text-muted)" />
            <div className="pe-rate-block">
              <Clock size={18} color="var(--primary)" />
              <span className="pe-rate-val">1</span>
              <span className="pe-rate-unit">小时</span>
            </div>
          </div>
          <p className="pe-rate-tip">兑换后停车时长将自动抵扣停车费</p>
        </section>

        {/* Exchange input */}
        <section className="section card pe-exchange-card">
          <div className="section-head" style={{ padding: '14px 16px 8px' }}>
            <div className="section-title">
              <span className="accent-bar" />
              <span>立即兑换</span>
            </div>
          </div>
          <div className="pe-input-wrap">
            <button
              className="pe-step-btn"
              onClick={() => setHours((h) => Math.max(1, h - 1))}
              disabled={hours <= 1}
            >
              −
            </button>
            <div className="pe-input-box">
              <input
                type="number"
                value={hours}
                min={1}
                onChange={(e) => setHours(Math.max(1, parseInt(e.target.value) || 1))}
              />
              <span className="pe-input-unit">小时</span>
            </div>
            <button
              className="pe-step-btn"
              onClick={() => setHours((h) => h + 1)}
            >
              +
            </button>
          </div>
          <div className="pe-cost-row">
            <span className="pe-cost-label">需要金币</span>
            <span className="pe-cost-val">{needPoints} 金币</span>
          </div>
          <button
            className="pe-exchange-btn"
            disabled={loading || !data || needPoints > (data?.currentPoints ?? 0)}
            onClick={handleExchange}
          >
            {loading ? '兑换中…' : '确认兑换'}
          </button>
        </section>

        {/* Records */}
        <section className="section card pe-records-card">
          <div className="section-head" style={{ padding: '14px 16px 8px' }}>
            <div className="section-title">
              <span className="accent-bar" />
              <span>兑换记录</span>
            </div>
          </div>
          {(data?.records || []).length ? (
            <div className="pe-records-list">
              {(data?.records || []).map((r) => (
                <div key={r.id} className="pe-record-item">
                  <div className="pe-record-icon">
                    <Car size={16} />
                  </div>
                  <div className="pe-record-info">
                    <span className="pe-record-plate">{r.plate}</span>
                    <span className="pe-record-time">{r.time}</span>
                  </div>
                  <div className="pe-record-cost">
                    <span className="pe-record-points">-{r.points}金币</span>
                    <span className="pe-record-hours">+{r.hours}小时</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Car size={36} color="var(--ink-4)" />
              <span className="empty-text">暂无兑换记录</span>
            </div>
          )}
        </section>
      </div>

      <style>{`
        .pe-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .pe-back, .pe-placeholder { width: 32px; height: 32px; }
        .pe-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .pe-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .pe-body { padding: 12px; padding-bottom: 24px; }
        .pe-points-card {
          position: relative;
          padding: 24px 20px;
          margin-bottom: 12px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 55%, #3b82f6 100%);
          color: #fff;
          text-align: center;
          box-shadow: 0 4px 14px rgba(37, 99, 235, 0.25);
        }
        .pe-points-glow {
          position: absolute; inset: 0;
          background:
            radial-gradient(100% 80% at 100% 0%, rgba(201, 168, 106, 0.22) 0%, transparent 55%),
            radial-gradient(80% 60% at 0% 100%, rgba(255, 255, 255, 0.08) 0%, transparent 55%);
        }
        .pe-points-icon {
          position: relative;
          width: 56px; height: 56px;
          margin: 0 auto 8px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.2);
          display: flex; align-items: center; justify-content: center;
        }
        .pe-points-label { position: relative; font-size: 12px; opacity: 0.85; }
        .pe-points-val {
          position: relative;
          display: block;
          font-size: 32px; font-weight: 700;
          margin-top: 2px;
        }
        .pe-points-level {
          position: relative;
          display: block;
          margin-top: 6px;
          font-size: 12px;
          opacity: 0.9;
        }
        .pe-rate-card { padding: 18px 16px; }
        .pe-rate-row {
          display: flex; align-items: center; justify-content: center; gap: 16px;
        }
        .pe-rate-block {
          display: flex; align-items: center; gap: 4px;
        }
        .pe-rate-val { font-size: 22px; font-weight: 700; color: var(--ink); }
        .pe-rate-unit { font-size: 12px; color: var(--text-muted); }
        .pe-rate-tip {
          text-align: center;
          margin-top: 10px;
          font-size: 12px; color: var(--text-muted);
        }
        .pe-exchange-card { padding: 0 0 16px; }
        .pe-input-wrap {
          display: flex; align-items: center; justify-content: center; gap: 14px;
          padding: 8px 16px 14px;
        }
        .pe-step-btn {
          width: 36px; height: 36px;
          border-radius: 50%;
          border: 1.5px solid var(--line);
          background: var(--bg-elevated);
          color: var(--ink);
          font-size: 20px; font-weight: 600;
          cursor: pointer;
          transition: all .2s;
        }
        .pe-step-btn:active { transform: scale(.95); }
        .pe-step-btn:disabled { opacity: 0.4; cursor: not-allowed; }
        .pe-input-box {
          display: flex; align-items: baseline; gap: 4px;
          padding: 8px 16px;
          border-radius: 10px;
          background: var(--bg);
          border: 1px solid var(--line);
        }
        .pe-input-box input {
          width: 60px;
          border: none; outline: none; background: none;
          font-size: 20px; font-weight: 700;
          color: var(--ink);
          text-align: center;
        }
        .pe-input-unit { font-size: 13px; color: var(--text-muted); }
        .pe-cost-row {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 16px;
          margin: 0 16px;
          border-radius: 8px;
          background: var(--primary-soft);
        }
        .pe-cost-label { font-size: 13px; color: var(--text-muted); }
        .pe-cost-val { font-size: 14px; font-weight: 700; color: var(--accent-deep); }
        .pe-exchange-btn {
          display: block;
          margin: 14px 16px 0;
          width: calc(100% - 32px);
          padding: 13px;
          border: none;
          border-radius: 12px;
          background: var(--primary);
          color: #fff;
          font-size: 16px; font-weight: 700;
          cursor: pointer;
          transition: all .2s;
        }
        .pe-exchange-btn:active { transform: scale(.98); }
        .pe-exchange-btn:disabled {
          background: var(--line); color: var(--text-muted); cursor: not-allowed;
        }
        .pe-records-card { padding: 0 0 8px; }
        .pe-records-list { padding: 4px 16px 8px; }
        .pe-record-item {
          display: flex; align-items: center; gap: 10px;
          padding: 12px 0;
          border-bottom: 1px solid var(--line-soft);
        }
        .pe-record-item:last-child { border-bottom: none; }
        .pe-record-icon {
          width: 32px; height: 32px;
          border-radius: 8px;
          background: var(--primary-soft);
          color: var(--primary);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .pe-record-info { flex: 1; display: flex; flex-direction: column; gap: 2px; min-width: 0; }
        .pe-record-plate { font-size: 14px; font-weight: 600; color: var(--ink); }
        .pe-record-time { font-size: 11px; color: var(--text-muted); }
        .pe-record-cost { display: flex; flex-direction: column; align-items: flex-end; gap: 2px; }
        .pe-record-points { font-size: 13px; font-weight: 600; color: var(--warning); }
        .pe-record-hours { font-size: 12px; color: var(--success); }
      `}</style>
    </div>
  )
}
