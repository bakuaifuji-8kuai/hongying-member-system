import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Ticket, ChevronLeft, Clock, CheckCircle2 } from 'lucide-react'
import { Toast } from 'antd-mobile'
import request from '../services/request'
import { MID_AUTUMN_COUPONS } from '../utils/midAutumnSeed'

interface CouponItem {
  id: number
  name: string
  type: string
  value: number
  minSpend: number
  expireDate: string
  remaining: number
  total: number
  claimed: boolean
}

const TYPE_LABEL: Record<string, string> = {
  fullcut: '满减券',
  cash: '现金券',
  parking: '停车券',
  goods: '商品券',
}

export default function CouponCenter() {
  const navigate = useNavigate()
  const [list, setList] = useState<CouponItem[]>([])
  const [loading, setLoading] = useState(false)

  async function fetchData() {
    try {
      const d = await request.get<CouponItem[]>('/capp/coupon-center')
      const arr = d || []
      if (arr.length === 0) {
        // API 空 → 中秋种子券兜底
        const seed = MID_AUTUMN_COUPONS.map((c, i) => ({
          id: Number(c.id.replace('C-MID-', '')) || i + 1,
          name: c.name,
          type: c.type,
          value: c.type === 'parking' ? 400 : c.value,
          minSpend: c.minSpend,
          expireDate: c.expireDate,
          remaining: c.remaining,
          total: c.total,
          claimed: false,
        }))
        setList(seed)
        localStorage.setItem('mid_autumn_coupon_center', JSON.stringify(seed))
      } else {
        setList(arr)
      }
    } catch {
      // API 失败 → 中秋种子券兜底
      const seed = MID_AUTUMN_COUPONS.map((c, i) => ({
        id: Number(c.id.replace('C-MID-', '')) || i + 1,
        name: c.name,
        type: c.type,
        value: c.type === 'parking' ? 400 : c.value,
        minSpend: c.minSpend,
        expireDate: c.expireDate,
        remaining: c.remaining,
        total: c.total,
        claimed: false,
      }))
      setList(seed)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  async function handleClaim(item: CouponItem) {
    if (item.claimed || item.remaining <= 0 || loading) return
    setLoading(true)
    try {
      await request.post(`/capp/coupon-claim/${item.id}`)
      Toast.show({ content: '领取成功', icon: 'success' })
      fetchData()
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page coupon-center-page">
      <header className="cc-header">
        <button className="cc-back" onClick={() => navigate(-1)} aria-label="返回">
          <ChevronLeft size={22} />
        </button>
        <span className="cc-title">领券中心</span>
        <span className="cc-placeholder" />
      </header>

      <div className="cc-body">
        <div className="cc-banner">
          <Ticket size={20} />
          <span>精选好券，先到先得</span>
        </div>

        {list.length ? (
          list.map((item) => {
            const soldOut = item.remaining <= 0
            return (
              <div key={item.id} className={`cc-coupon ${soldOut ? 'soldout' : ''} ${item.claimed ? 'claimed' : ''}`}>
                <div className="cc-coupon-left">
                  <div className="cc-coupon-value">
                    {item.type === 'parking' ? (
                      <span className="cc-coupon-num">{item.value}<span className="cc-coupon-unit">分</span></span>
                    ) : (
                      <span className="cc-coupon-num">¥{item.value}</span>
                    )}
                  </div>
                  <span className="cc-coupon-type">{TYPE_LABEL[item.type] || '优惠券'}</span>
                </div>
                <div className="cc-coupon-right">
                  <div className="cc-coupon-info">
                    <p className="cc-coupon-name">{item.name}</p>
                    <p className="cc-coupon-cond">
                      {item.minSpend > 0 ? `满${item.minSpend}元可用` : '无门槛'}
                    </p>
                    <p className="cc-coupon-expire">
                      <Clock size={11} />
                      {item.expireDate}到期
                    </p>
                  </div>
                  <div className="cc-coupon-action">
                    {item.claimed ? (
                      <button className="cc-btn claimed" disabled>
                        <CheckCircle2 size={14} />
                        已领取
                      </button>
                    ) : soldOut ? (
                      <button className="cc-btn soldout" disabled>已抢光</button>
                    ) : (
                      <>
                        <div className="cc-progress">
                          <div
                            className="cc-progress-fill"
                            style={{ width: `${((item.total - item.remaining) / item.total) * 100}%` }}
                          />
                        </div>
                        <span className="cc-remaining">剩{item.remaining}张</span>
                        <button
                          className="cc-btn"
                          disabled={loading}
                          onClick={() => handleClaim(item)}
                        >
                          立即领取
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )
          })
        ) : (
          <div className="empty-state">
            <Ticket size={36} color="var(--ink-4)" />
            <span className="empty-text">暂无可领取的优惠券</span>
          </div>
        )}
      </div>

      <style>{`
        .cc-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .cc-back, .cc-placeholder {
          width: 32px; height: 32px;
        }
        .cc-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .cc-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .cc-body { padding: 12px; }
        .cc-banner {
          display: flex; align-items: center; gap: 6px;
          padding: 10px 14px;
          margin-bottom: 12px;
          background: var(--primary-soft);
          border-radius: 10px;
          color: var(--primary);
          font-size: 13px; font-weight: 600;
        }
        .cc-coupon {
          display: flex;
          margin-bottom: 10px;
          border-radius: 12px;
          overflow: hidden;
          background: var(--bg-elevated);
          box-shadow: 0 1px 3px rgba(0,0,0,0.06);
        }
        .cc-coupon.soldout { opacity: 0.5; }
        .cc-coupon.claimed { opacity: 0.7; }
        .cc-coupon-left {
          width: 90px;
          background: linear-gradient(135deg, #1d4ed8, #2563eb);
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          padding: 14px 8px;
          color: #fff;
          flex-shrink: 0;
          position: relative;
        }
        .cc-coupon-left::after {
          content: '';
          position: absolute;
          right: -4px; top: 50%;
          transform: translateY(-50%);
          width: 8px; height: 8px;
          border-radius: 50%;
          background: var(--bg-elevated);
        }
        .cc-coupon.soldout .cc-coupon-left,
        .cc-coupon.claimed .cc-coupon-left {
          background: linear-gradient(135deg, #94a3b8, #64748b);
        }
        .cc-coupon-num {
          font-size: 24px; font-weight: 700;
          display: flex; align-items: baseline; gap: 1px;
        }
        .cc-coupon-unit { font-size: 12px; }
        .cc-coupon-type {
          font-size: 11px; opacity: 0.85; margin-top: 4px;
        }
        .cc-coupon-right {
          flex: 1;
          display: flex; align-items: center; gap: 10px;
          padding: 12px 14px;
        }
        .cc-coupon-info { flex: 1; min-width: 0; }
        .cc-coupon-name {
          font-size: 15px; font-weight: 600; color: var(--ink);
        }
        .cc-coupon-cond {
          margin-top: 3px;
          font-size: 12px; color: var(--text-muted);
        }
        .cc-coupon-expire {
          display: flex; align-items: center; gap: 3px;
          margin-top: 4px;
          font-size: 11px; color: var(--text-muted);
        }
        .cc-coupon-action {
          display: flex; flex-direction: column; align-items: center; gap: 4px;
          flex-shrink: 0;
        }
        .cc-progress {
          width: 70px; height: 4px;
          border-radius: 2px;
          background: var(--line);
          overflow: hidden;
        }
        .cc-progress-fill {
          height: 100%;
          background: var(--warning);
          border-radius: 2px;
        }
        .cc-remaining {
          font-size: 10px; color: var(--text-muted);
        }
        .cc-btn {
          margin-top: 4px;
          padding: 6px 16px;
          border: none;
          border-radius: 16px;
          background: var(--primary);
          color: #fff;
          font-size: 12px; font-weight: 600;
          cursor: pointer; transition: all .2s;
          display: flex; align-items: center; gap: 3px;
        }
        .cc-btn:active { transform: scale(.96); }
        .cc-btn.claimed {
          background: var(--success-soft);
          color: var(--success);
        }
        .cc-btn.soldout {
          background: var(--line);
          color: var(--text-muted);
        }
        .cc-btn:disabled { cursor: not-allowed; }
      `}</style>
    </div>
  )
}
