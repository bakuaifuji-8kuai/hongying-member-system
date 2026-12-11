import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Car, Clock, Coins, ChevronLeft, CheckCircle2 } from 'lucide-react'
import { Toast } from 'antd-mobile'
import request from '../services/request'

interface PaymentMethod {
  id: number
  name: string
}

interface ParkingData {
  plate: string
  inTime: string
  duration: string
  fee: number
  discount: {
    points: number
    hours: number
    deduct: number
  }
  finalFee: number
  paymentMethods: PaymentMethod[]
}

export default function ParkingPay() {
  const navigate = useNavigate()
  const [data, setData] = useState<ParkingData | null>(null)
  const [usePoints, setUsePoints] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)

  async function fetchData() {
    try {
      const d = await request.get<unknown, ParkingData>('/capp/parking-pay')
      setData(d)
      if (d.paymentMethods?.length) setPaymentMethod(d.paymentMethods[0].id)
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  async function handlePay() {
    if (loading || paymentMethod == null) return
    setLoading(true)
    try {
      const res = await request.post<unknown, { message: string }>('/capp/parking-pay', {
        usePoints,
        paymentMethod,
      })
      Toast.show({ content: res.message || '缴费成功', icon: 'success' })
      fetchData()
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page parking-pay-page">
      <header className="pp-header">
        <button className="pp-back" onClick={() => navigate(-1)} aria-label="返回">
          <ChevronLeft size={22} />
        </button>
        <span className="pp-title">停车缴费</span>
        <span className="pp-placeholder" />
      </header>

      <div className="pp-body">
        {/* Plate card */}
        <div className="pp-plate-card">
          <div className="pp-plate-icon">
            <Car size={24} />
          </div>
          <div className="pp-plate-info">
            <span className="pp-plate-label">车牌号</span>
            <span className="pp-plate-num">{data?.plate || '——'}</span>
          </div>
        </div>

        {/* Park info */}
        <section className="section card pp-info-card">
          <div className="pp-info-row">
            <Clock size={16} color="var(--text-muted)" />
            <span className="pp-info-label">入场时间</span>
            <span className="pp-info-val">{data?.inTime || '——'}</span>
          </div>
          <div className="pp-info-divider" />
          <div className="pp-info-row">
            <Clock size={16} color="var(--text-muted)" />
            <span className="pp-info-label">停车时长</span>
            <span className="pp-info-val">{data?.duration || '——'}</span>
          </div>
        </section>

        {/* Fee breakdown */}
        <section className="section card pp-fee-card">
          <div className="section-head" style={{ padding: '14px 16px 8px' }}>
            <div className="section-title">
              <span className="accent-bar" />
              <span>费用明细</span>
            </div>
          </div>
          <div className="pp-fee-list">
            <div className="pp-fee-row">
              <span className="pp-fee-label">原停车费</span>
              <span className="pp-fee-val">¥{(data?.fee ?? 0).toFixed(2)}</span>
            </div>
            <div className="pp-fee-row">
              <span className="pp-fee-label">
                金币抵扣（{data?.discount?.points ?? 0}金币 / {data?.discount?.hours ?? 0}小时）
              </span>
              <span className="pp-fee-val discount">-¥{(data?.discount?.deduct ?? 0).toFixed(2)}</span>
            </div>
            <div className="pp-fee-divider" />
            <div className="pp-fee-row total">
              <span className="pp-fee-label">实付金额</span>
              <span className="pp-fee-val total">¥{(data?.finalFee ?? 0).toFixed(2)}</span>
            </div>
          </div>
        </section>

        {/* Use points */}
        <section className="section card pp-points-card">
          <div className="pp-points-row">
            <div className="pp-points-left">
              <Coins size={18} color="var(--accent-deep)" />
              <div className="pp-points-text">
                <span className="pp-points-title">使用金币抵扣</span>
                <span className="pp-points-desc">
                  消耗{data?.discount?.points ?? 0}金币抵扣{data?.discount?.hours ?? 0}小时停车费
                </span>
              </div>
            </div>
            <label className="pp-checkbox">
              <input
                type="checkbox"
                checked={usePoints}
                onChange={(e) => setUsePoints(e.target.checked)}
              />
              <span className="pp-checkbox-box">
                {usePoints && <CheckCircle2 size={14} color="#fff" />}
              </span>
            </label>
          </div>
        </section>

        {/* Payment method */}
        <section className="section card pp-pay-card">
          <div className="section-head" style={{ padding: '14px 16px 8px' }}>
            <div className="section-title">
              <span className="accent-bar" />
              <span>支付方式</span>
            </div>
          </div>
          <div className="pp-pay-list">
            {(data?.paymentMethods || []).map((m) => (
              <label
                key={m.id}
                className={`pp-pay-item ${paymentMethod === m.id ? 'active' : ''}`}
              >
                <span className="pp-pay-name">{m.name}</span>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === m.id}
                  onChange={() => setPaymentMethod(m.id)}
                />
                <span className="pp-radio-box">
                  {paymentMethod === m.id && <span className="pp-radio-dot" />}
                </span>
              </label>
            ))}
          </div>
        </section>

        <button
          className="pp-pay-btn"
          disabled={loading || paymentMethod == null}
          onClick={handlePay}
        >
          {loading ? '支付中…' : `确认缴费 ¥${(data?.finalFee ?? 0).toFixed(2)}`}
        </button>
      </div>

      <style>{`
        .pp-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .pp-back, .pp-placeholder { width: 32px; height: 32px; }
        .pp-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .pp-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .pp-body { padding: 12px; padding-bottom: 100px; }
        .pp-plate-card {
          display: flex; align-items: center; gap: 14px;
          padding: 18px 16px;
          margin-bottom: 12px;
          border-radius: var(--radius-lg);
          background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 60%, #3b82f6 100%);
          color: #fff;
          box-shadow: 0 4px 14px rgba(37, 99, 235, 0.25);
        }
        .pp-plate-icon {
          width: 48px; height: 48px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.2);
          display: flex; align-items: center; justify-content: center;
        }
        .pp-plate-info { display: flex; flex-direction: column; gap: 4px; }
        .pp-plate-label { font-size: 12px; opacity: 0.85; }
        .pp-plate-num { font-size: 22px; font-weight: 700; letter-spacing: 1px; }
        .pp-info-card { padding: 4px 16px; }
        .pp-info-row {
          display: flex; align-items: center; gap: 8px;
          padding: 12px 0;
        }
        .pp-info-label { font-size: 14px; color: var(--text-muted); flex: 1; }
        .pp-info-val { font-size: 14px; font-weight: 600; color: var(--ink); }
        .pp-info-divider { height: 1px; background: var(--line-soft); }
        .pp-fee-card { padding: 0 0 14px; }
        .pp-fee-list { padding: 4px 16px 0; }
        .pp-fee-row {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 0;
        }
        .pp-fee-label { font-size: 13px; color: var(--text-muted); }
        .pp-fee-val { font-size: 14px; font-weight: 600; color: var(--ink); }
        .pp-fee-val.discount { color: var(--success); }
        .pp-fee-divider { height: 1px; background: var(--line-soft); margin: 4px 0; }
        .pp-fee-row.total .pp-fee-label { font-size: 14px; font-weight: 600; color: var(--ink); }
        .pp-fee-val.total { font-size: 18px; color: var(--warning); }
        .pp-points-card { padding: 14px 16px; }
        .pp-points-row {
          display: flex; align-items: center; justify-content: space-between; gap: 10px;
        }
        .pp-points-left { display: flex; align-items: center; gap: 10px; min-width: 0; }
        .pp-points-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
        .pp-points-title { font-size: 14px; font-weight: 600; color: var(--ink); }
        .pp-points-desc { font-size: 12px; color: var(--text-muted); }
        .pp-checkbox { cursor: pointer; flex-shrink: 0; }
        .pp-checkbox input { display: none; }
        .pp-checkbox-box {
          display: flex; align-items: center; justify-content: center;
          width: 22px; height: 22px;
          border-radius: 6px;
          border: 1.5px solid var(--line);
          background: var(--bg);
          transition: all .2s;
        }
        .pp-checkbox input:checked + .pp-checkbox-box {
          background: var(--primary);
          border-color: var(--primary);
        }
        .pp-pay-card { padding: 0 0 6px; }
        .pp-pay-list { padding: 4px 16px 8px; }
        .pp-pay-item {
          display: flex; align-items: center; justify-content: space-between;
          padding: 12px 0;
          border-bottom: 1px solid var(--line-soft);
          cursor: pointer;
        }
        .pp-pay-item:last-child { border-bottom: none; }
        .pp-pay-name { font-size: 14px; color: var(--ink); }
        .pp-pay-item input { display: none; }
        .pp-radio-box {
          width: 20px; height: 20px;
          border-radius: 50%;
          border: 1.5px solid var(--line);
          display: flex; align-items: center; justify-content: center;
          transition: all .2s;
        }
        .pp-pay-item.active .pp-radio-box { border-color: var(--primary); }
        .pp-radio-dot {
          width: 10px; height: 10px;
          border-radius: 50%;
          background: var(--primary);
        }
        .pp-pay-btn {
          position: fixed; left: 12px; right: 12px; bottom: 16px;
          padding: 14px;
          border: none;
          border-radius: 12px;
          background: var(--primary);
          color: #fff;
          font-size: 16px; font-weight: 700;
          cursor: pointer;
          transition: all .2s;
          box-shadow: 0 4px 14px rgba(37, 99, 235, 0.3);
        }
        .pp-pay-btn:active { transform: scale(.98); }
        .pp-pay-btn:disabled {
          background: var(--line); color: var(--text-muted);
          box-shadow: none; cursor: not-allowed;
        }
      `}</style>
    </div>
  )
}
