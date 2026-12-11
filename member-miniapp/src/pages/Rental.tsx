import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Zap, Umbrella, Baby, Accessibility, CheckCircle2 } from 'lucide-react'
import { Toast } from 'antd-mobile'
import request from '../services/request'

interface RentalItem {
  id: number
  name: string
  deposit: number
  fee: number
  unit: string
  available: number
  total: number
  icon: string
}

const ICON_MAP: Record<string, typeof Zap> = {
  umbrella: Umbrella,
  baby: Baby,
  accessibility: Accessibility,
  zap: Zap,
}

export default function Rental() {
  const navigate = useNavigate()
  const [list, setList] = useState<RentalItem[]>([])
  const [borrowingId, setBorrowingId] = useState<number | null>(null)

  async function fetchData() {
    try {
      const d = await request.get<RentalItem[]>('/capp/rental')
      setList(d || [])
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  async function handleBorrow(item: RentalItem) {
    if (item.available <= 0 || borrowingId != null) return
    setBorrowingId(item.id)
    try {
      const res = await request.post<{ message: string }>(`/capp/rental/${item.id}/borrow`)
      Toast.show({ content: res.message || '租借成功', icon: 'success' })
      fetchData()
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    } finally {
      setBorrowingId(null)
    }
  }

  return (
    <div className="page rental-page">
      <header className="rt-header">
        <button className="rt-back" onClick={() => navigate(-1)} aria-label="返回">
          <ChevronLeft size={22} />
        </button>
        <span className="rt-title">租借服务</span>
        <span className="rt-placeholder" />
      </header>

      <div className="rt-body">
        <div className="rt-banner">
          <Zap size={18} />
          <span>便捷租借，扫码即用，方便省心</span>
        </div>

        {list.length ? (
          <div className="rt-grid">
            {list.map((item) => {
              const IconComp = ICON_MAP[item.icon] || Zap
              const soldOut = item.available <= 0
              return (
                <div key={item.id} className={`rt-card ${soldOut ? 'soldout' : ''}`}>
                  <div className="rt-card-icon">
                    <IconComp size={28} />
                  </div>
                  <h3 className="rt-card-name">{item.name}</h3>
                  <div className="rt-card-fee">
                    <span className="rt-card-fee-val">¥{item.fee}</span>
                    <span className="rt-card-fee-unit">/{item.unit}</span>
                  </div>
                  <div className="rt-card-deposit">
                    押金 ¥{item.deposit}
                  </div>
                  <div className="rt-card-stock">
                    <div className="rt-stock-bar">
                      <div
                        className="rt-stock-fill"
                        style={{
                          width: `${item.total > 0 ? (item.available / item.total) * 100 : 0}%`,
                        }}
                      />
                    </div>
                    <span className={`rt-stock-text ${soldOut ? 'out' : ''}`}>
                      {soldOut ? '已借完' : `可借 ${item.available}/${item.total}`}
                    </span>
                  </div>
                  <button
                    className={`rt-btn ${soldOut ? 'soldout' : ''}`}
                    disabled={soldOut || borrowingId === item.id}
                    onClick={() => handleBorrow(item)}
                  >
                    {soldOut ? (
                      <>
                        <CheckCircle2 size={14} />
                        已借完
                      </>
                    ) : borrowingId === item.id ? (
                      '租借中…'
                    ) : (
                      '租借'
                    )}
                  </button>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="empty-state">
            <Umbrella size={36} color="var(--ink-4)" />
            <span className="empty-text">暂无可租借物品</span>
          </div>
        )}
      </div>

      <style>{`
        .rt-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .rt-back, .rt-placeholder { width: 32px; height: 32px; }
        .rt-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .rt-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .rt-body { padding: 12px; padding-bottom: 24px; }
        .rt-banner {
          display: flex; align-items: center; gap: 6px;
          padding: 10px 14px;
          margin-bottom: 14px;
          background: var(--primary-soft);
          border-radius: 10px;
          color: var(--primary);
          font-size: 13px; font-weight: 600;
        }
        .rt-grid {
          display: grid; grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }
        .rt-card {
          display: flex; flex-direction: column; align-items: center;
          padding: 18px 12px 14px;
          border-radius: var(--radius-lg);
          background: var(--bg-elevated);
          box-shadow: 0 1px 4px rgba(0,0,0,0.06);
        }
        .rt-card.soldout { opacity: 0.7; }
        .rt-card-icon {
          width: 56px; height: 56px;
          border-radius: 16px;
          background: linear-gradient(135deg, var(--primary-soft), var(--accent-soft));
          color: var(--primary);
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 10px;
        }
        .rt-card.soldout .rt-card-icon {
          background: var(--bg);
          color: var(--text-muted);
        }
        .rt-card-name {
          margin: 0 0 8px;
          font-size: 15px; font-weight: 700; color: var(--ink);
          text-align: center;
        }
        .rt-card-fee {
          display: flex; align-items: baseline; gap: 2px;
          margin-bottom: 4px;
        }
        .rt-card-fee-val { font-size: 22px; font-weight: 700; color: var(--accent-deep); }
        .rt-card-fee-unit { font-size: 12px; color: var(--text-muted); }
        .rt-card-deposit {
          font-size: 12px; color: var(--text-muted);
          margin-bottom: 10px;
        }
        .rt-card-stock {
          width: 100%;
          margin-bottom: 12px;
        }
        .rt-stock-bar {
          width: 100%; height: 4px;
          border-radius: 2px;
          background: var(--line);
          overflow: hidden;
          margin-bottom: 4px;
        }
        .rt-stock-fill {
          height: 100%;
          background: var(--success);
          border-radius: 2px;
          transition: width .3s;
        }
        .rt-card.soldout .rt-stock-fill { background: var(--warning); }
        .rt-stock-text {
          display: block;
          text-align: center;
          font-size: 11px; color: var(--success);
        }
        .rt-stock-text.out { color: var(--warning); }
        .rt-btn {
          width: 100%;
          padding: 9px 0;
          border: none;
          border-radius: 18px;
          background: var(--primary);
          color: #fff;
          font-size: 13px; font-weight: 600;
          cursor: pointer;
          transition: all .2s;
          display: flex; align-items: center; justify-content: center; gap: 4px;
        }
        .rt-btn:active { transform: scale(.97); }
        .rt-btn:disabled { cursor: not-allowed; }
        .rt-btn.soldout {
          background: var(--line); color: var(--text-muted);
        }
      `}</style>
    </div>
  )
}
