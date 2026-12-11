import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Toast } from 'antd-mobile'
import {
  ScanLine,
  Receipt,
  CheckCircle,
  User,
  Coins,
  Clock,
  RotateCcw,
  Inbox,
} from 'lucide-react'
import request from '../services/request'

interface VerifyResult {
  orderNo?: string
  memberName?: string
  amount?: number
  time?: string
  [key: string]: unknown
}

interface RecordItem {
  id?: string | number
  orderNo?: string
  memberName?: string
  time?: string
  status?: string
  [key: string]: unknown
}

interface ListResp {
  list?: RecordItem[]
  [key: string]: unknown
}

function isSuccess(status?: string): boolean {
  if (!status) return true
  const s = status.toLowerCase()
  return (
    s === 'success' ||
    s === '成功' ||
    s === '已核销' ||
    s === 'verified'
  )
}

function StatusBadge({ status }: { status?: string }) {
  const success = isSuccess(status)
  const label = success ? '已核销' : status || '已核销'
  return (
    <span className={`badge ${success ? 'badge-success' : 'badge-neutral'}`}>
      <CheckCircle size={12} strokeWidth={2.4} />
      {label}
    </span>
  )
}

export default function OrderVerify() {
  const [orderNo, setOrderNo] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<VerifyResult | null>(null)
  const [list, setList] = useState<RecordItem[]>([])
  const [listLoading, setListLoading] = useState(true)
  const inputRef = useRef<HTMLInputElement>(null)

  async function fetchList() {
    try {
      const res = await request.get<unknown, ListResp | RecordItem[]>(
        '/bapp/order-verify',
      )
      const items = Array.isArray(res) ? res : res?.list || []
      setList(items)
    } catch (err) {
      const msg = err instanceof Error ? err.message : '记录加载失败'
      Toast.show({ content: msg, icon: 'fail' })
    } finally {
      setListLoading(false)
    }
  }

  useEffect(() => {
    fetchList()
  }, [])

  async function handleVerify(e: FormEvent) {
    e.preventDefault()
    const trimmed = orderNo.trim()
    if (!trimmed) {
      Toast.show({ content: '请输入订单号', icon: 'fail' })
      inputRef.current?.focus()
      return
    }
    setLoading(true)
    setResult(null)
    try {
      const res = await request.post<unknown, VerifyResult>(
        '/bapp/order-verify',
        { orderNo: trimmed },
      )
      setResult(res)
      Toast.show({ content: '核销成功', icon: 'success' })
      fetchList()
    } catch (err) {
      const msg = err instanceof Error ? err.message : '核销失败，请核对订单号'
      Toast.show({ content: msg, icon: 'fail' })
    } finally {
      setLoading(false)
    }
  }

  function handleReset() {
    setOrderNo('')
    setResult(null)
    inputRef.current?.focus()
  }

  return (
    <div className="page">
      <header className="ov-header">
        <div className="ov-header-mark">
          <ScanLine size={26} strokeWidth={2.2} color="#fff" />
        </div>
        <h1 className="ov-title">订单核销</h1>
        <p className="ov-sub">输入订单号，完成订单核销</p>
      </header>

      <form className="ov-form" onSubmit={handleVerify}>
        <label className="field-label">订单号</label>
        <div className="field ov-field">
          <span className="field-icon">
            <Receipt size={20} strokeWidth={2} />
          </span>
          <input
            ref={inputRef}
            type="text"
            value={orderNo}
            onChange={(e) => setOrderNo(e.target.value)}
            placeholder="请输入订单号"
            autoCapitalize="none"
            autoCorrect="off"
            maxLength={64}
            disabled={loading}
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary btn-block ov-submit"
          disabled={loading || !orderNo.trim()}
        >
          {loading ? '核销中…' : '立即核销'}
          {!loading && <CheckCircle size={18} strokeWidth={2.4} />}
        </button>
      </form>

      {/* Success result */}
      {result && (
        <div className="ov-result">
          <div className="ov-result-banner">
            <div className="ov-result-check">
              <CheckCircle size={40} strokeWidth={2.2} color="#fff" />
            </div>
            <h2 className="ov-result-title">核销成功</h2>
            <p className="ov-result-sub">
              {result.orderNo ? `订单号 ${result.orderNo}` : '订单已成功核销'}
            </p>
          </div>

          <div className="card ov-result-card">
            <div className="ov-result-row">
              <span
                className="ov-result-icon"
                style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}
              >
                <User size={16} strokeWidth={2.2} />
              </span>
              <span className="ov-result-label">会员姓名</span>
              <span className="ov-result-value">{result.memberName || '—'}</span>
            </div>
            {result.amount !== undefined && (
              <div className="ov-result-row">
                <span
                  className="ov-result-icon"
                  style={{ background: 'var(--accent-soft)', color: 'var(--accent-deep)' }}
                >
                  <Coins size={16} strokeWidth={2.2} />
                </span>
                <span className="ov-result-label">订单金额</span>
                <span className="ov-result-value">
                  {result.amount ? `¥${Number(result.amount).toFixed(2)}` : '—'}
                </span>
              </div>
            )}
            <div className="ov-result-row">
              <span
                className="ov-result-icon"
                style={{ background: 'var(--line-soft)', color: 'var(--text-soft)' }}
              >
                <Clock size={16} strokeWidth={2.2} />
              </span>
              <span className="ov-result-label">核销时间</span>
              <span className="ov-result-value">{result.time || '—'}</span>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-ghost btn-block ov-again"
            onClick={handleReset}
          >
            <RotateCcw size={16} strokeWidth={2.2} />
            继续核销下一单
          </button>
        </div>
      )}

      {/* Recent records */}
      <section className="ov-list-section">
        <div className="ov-list-head">
          <h3 className="ov-list-title">最近核销记录</h3>
          <span className="ov-list-count">{list.length} 条</span>
        </div>

        {listLoading ? (
          <div className="card-list">
            {[0, 1, 2].map((i) => (
              <div className="card ov-record-card" key={i}>
                <div className="ov-record-top">
                  <div className="skeleton" style={{ width: 120, height: 16 }} />
                  <div className="skeleton" style={{ width: 60, height: 20 }} />
                </div>
                <div className="skeleton" style={{ width: '50%', height: 12, marginTop: 12 }} />
                <div className="skeleton" style={{ width: '40%', height: 12, marginTop: 8 }} />
              </div>
            ))}
          </div>
        ) : list.length === 0 ? (
          <div className="card empty-state">
            <Inbox size={40} strokeWidth={1.5} className="empty-icon" />
            <div>暂无核销记录</div>
            <div className="ov-empty-sub">核销订单后记录将显示在此处</div>
          </div>
        ) : (
          <div className="card-list">
            {list.map((item, idx) => (
              <article
                className="card ov-record-card"
                key={item.id ?? item.orderNo ?? idx}
              >
                <div className="ov-record-top">
                  <span className="ov-order-no">
                    <Receipt size={13} strokeWidth={2.2} />
                    {item.orderNo || `单号 ${idx + 1}`}
                  </span>
                  <StatusBadge status={item.status} />
                </div>
                <div className="ov-record-meta">
                  <div className="ov-meta-row">
                    <User size={14} strokeWidth={2} className="ov-meta-icon" />
                    <span className="ov-meta-label">会员</span>
                    <span className="ov-meta-value">{item.memberName || '—'}</span>
                  </div>
                  <div className="ov-meta-row">
                    <Clock size={14} strokeWidth={2} className="ov-meta-icon" />
                    <span className="ov-meta-label">时间</span>
                    <span className="ov-meta-value ov-meta-time">
                      {item.time || '—'}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <style>{`
        .ov-header {
          text-align: center;
          padding: 14px 4px 22px;
        }
        .ov-header-mark {
          width: 64px;
          height: 64px;
          border-radius: 20px;
          margin: 0 auto 16px;
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 12px 28px rgba(37, 99, 235, 0.32);
        }
        .ov-title {
          font-size: 22px;
          font-weight: 700;
          letter-spacing: -0.02em;
        }
        .ov-sub {
          margin-top: 6px;
          font-size: 13px;
          color: var(--text-muted);
        }
        .ov-form {
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          padding: 20px 18px;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(232, 236, 243, 0.7);
        }
        .ov-field {
          margin-top: 8px;
          height: 58px;
        }
        .ov-submit {
          margin-top: 16px;
          height: 52px;
          font-size: 16px;
        }
        .ov-result {
          margin-top: 20px;
          animation: ovPop 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes ovPop {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .ov-result-banner {
          text-align: center;
          padding: 24px 0 18px;
        }
        .ov-result-check {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          margin: 0 auto 14px;
          background: linear-gradient(135deg, #16a34a 0%, #15803d 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 12px 28px rgba(22, 163, 74, 0.32);
        }
        .ov-result-title {
          font-size: 20px;
          font-weight: 700;
          color: var(--success);
          letter-spacing: -0.01em;
        }
        .ov-result-sub {
          margin-top: 4px;
          font-size: 12px;
          color: var(--text-muted);
        }
        .ov-result-card {
          padding: 8px 18px;
        }
        .ov-result-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 0;
          border-bottom: 1px solid var(--line-soft);
        }
        .ov-result-row:last-child {
          border-bottom: none;
        }
        .ov-result-icon {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .ov-result-label {
          font-size: 13px;
          color: var(--text-muted);
          width: 70px;
          flex-shrink: 0;
        }
        .ov-result-value {
          flex: 1;
          text-align: right;
          font-size: 14px;
          font-weight: 600;
          color: var(--ink);
        }
        .ov-again {
          margin-top: 14px;
        }
        .ov-list-section {
          margin-top: 28px;
        }
        .ov-list-head {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          margin-bottom: 12px;
          padding: 0 4px;
        }
        .ov-list-title {
          font-size: 15px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .ov-list-count {
          font-size: 12px;
          color: var(--text-muted);
        }
        .card-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .ov-record-card {
          padding: 16px 18px;
        }
        .ov-record-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .ov-order-no {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: var(--text-soft);
          font-weight: 600;
          letter-spacing: 0.02em;
        }
        .ov-record-meta {
          margin-top: 14px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .ov-meta-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
        }
        .ov-meta-icon {
          color: var(--text-muted);
          flex-shrink: 0;
        }
        .ov-meta-label {
          color: var(--text-muted);
          width: 48px;
          flex-shrink: 0;
        }
        .ov-meta-value {
          color: var(--ink);
          font-weight: 500;
          flex: 1;
        }
        .ov-meta-time {
          color: var(--text-soft);
          font-weight: 400;
          font-size: 12px;
        }
        .ov-empty-sub {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }
      `}</style>
    </div>
  )
}
