import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Toast } from 'antd-mobile'
import {
  ScanLine,
  QrCode,
  CheckCircle,
  User,
  Clock,
  RotateCcw,
  Inbox,
  Hash,
} from 'lucide-react'
import request from '../services/request'

interface VerifyResult {
  code?: string
  memberName?: string
  time?: string
  [key: string]: unknown
}

interface RecordItem {
  id?: string | number
  code?: string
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

export default function GroupVerify() {
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<VerifyResult | null>(null)
  const [list, setList] = useState<RecordItem[]>([])
  const [listLoading, setListLoading] = useState(true)
  const inputRef = useRef<HTMLInputElement>(null)

  async function fetchList() {
    try {
      const res = await request.get<unknown, ListResp | RecordItem[]>(
        '/bapp/group-verify',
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
    const trimmed = code.trim()
    if (!trimmed) {
      Toast.show({ content: '请输入拼团核销码', icon: 'fail' })
      inputRef.current?.focus()
      return
    }
    setLoading(true)
    setResult(null)
    try {
      const res = await request.post<unknown, VerifyResult>(
        '/bapp/group-verify',
        { code: trimmed },
      )
      setResult(res)
      Toast.show({ content: '核销成功', icon: 'success' })
      fetchList()
    } catch (err) {
      const msg = err instanceof Error ? err.message : '核销失败，请核对核销码'
      Toast.show({ content: msg, icon: 'fail' })
    } finally {
      setLoading(false)
    }
  }

  function handleReset() {
    setCode('')
    setResult(null)
    inputRef.current?.focus()
  }

  return (
    <div className="page">
      <header className="gv-header">
        <div className="gv-header-mark">
          <ScanLine size={26} strokeWidth={2.2} color="#fff" />
        </div>
        <h1 className="gv-title">拼团核销</h1>
        <p className="gv-sub">输入拼团核销码，完成拼团核销</p>
      </header>

      <form className="gv-form" onSubmit={handleVerify}>
        <label className="field-label">拼团核销码</label>
        <div className="field gv-field">
          <span className="field-icon">
            <QrCode size={20} strokeWidth={2} />
          </span>
          <input
            ref={inputRef}
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="请输入拼团核销码"
            autoCapitalize="none"
            autoCorrect="off"
            maxLength={64}
            disabled={loading}
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary btn-block gv-submit"
          disabled={loading || !code.trim()}
        >
          {loading ? '核销中…' : '立即核销'}
          {!loading && <CheckCircle size={18} strokeWidth={2.4} />}
        </button>
      </form>

      {/* Success result */}
      {result && (
        <div className="gv-result">
          <div className="gv-result-banner">
            <div className="gv-result-check">
              <CheckCircle size={40} strokeWidth={2.2} color="#fff" />
            </div>
            <h2 className="gv-result-title">核销成功</h2>
            <p className="gv-result-sub">
              {result.code ? `核销码 ${result.code}` : '拼团已成功核销'}
            </p>
          </div>

          <div className="card gv-result-card">
            <div className="gv-result-row">
              <span
                className="gv-result-icon"
                style={{ background: 'var(--accent-soft)', color: 'var(--accent-deep)' }}
              >
                <Hash size={16} strokeWidth={2.2} />
              </span>
              <span className="gv-result-label">核销码</span>
              <span className="gv-result-value">{result.code || '—'}</span>
            </div>
            <div className="gv-result-row">
              <span
                className="gv-result-icon"
                style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}
              >
                <User size={16} strokeWidth={2.2} />
              </span>
              <span className="gv-result-label">会员姓名</span>
              <span className="gv-result-value">{result.memberName || '—'}</span>
            </div>
            <div className="gv-result-row">
              <span
                className="gv-result-icon"
                style={{ background: 'var(--line-soft)', color: 'var(--text-soft)' }}
              >
                <Clock size={16} strokeWidth={2.2} />
              </span>
              <span className="gv-result-label">核销时间</span>
              <span className="gv-result-value">{result.time || '—'}</span>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-ghost btn-block gv-again"
            onClick={handleReset}
          >
            <RotateCcw size={16} strokeWidth={2.2} />
            继续核销下一单
          </button>
        </div>
      )}

      {/* Recent records */}
      <section className="gv-list-section">
        <div className="gv-list-head">
          <h3 className="gv-list-title">最近核销记录</h3>
          <span className="gv-list-count">{list.length} 条</span>
        </div>

        {listLoading ? (
          <div className="card-list">
            {[0, 1, 2].map((i) => (
              <div className="card gv-record-card" key={i}>
                <div className="gv-record-top">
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
            <div className="gv-empty-sub">核销拼团后记录将显示在此处</div>
          </div>
        ) : (
          <div className="card-list">
            {list.map((item, idx) => (
              <article
                className="card gv-record-card"
                key={item.id ?? item.code ?? idx}
              >
                <div className="gv-record-top">
                  <span className="gv-order-no">
                    <QrCode size={13} strokeWidth={2.2} />
                    {item.code || `核销码 ${idx + 1}`}
                  </span>
                  <StatusBadge status={item.status} />
                </div>
                <div className="gv-record-meta">
                  <div className="gv-meta-row">
                    <User size={14} strokeWidth={2} className="gv-meta-icon" />
                    <span className="gv-meta-label">会员</span>
                    <span className="gv-meta-value">{item.memberName || '—'}</span>
                  </div>
                  <div className="gv-meta-row">
                    <Clock size={14} strokeWidth={2} className="gv-meta-icon" />
                    <span className="gv-meta-label">时间</span>
                    <span className="gv-meta-value gv-meta-time">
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
        .gv-header {
          text-align: center;
          padding: 14px 4px 22px;
        }
        .gv-header-mark {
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
        .gv-title {
          font-size: 22px;
          font-weight: 700;
          letter-spacing: -0.02em;
        }
        .gv-sub {
          margin-top: 6px;
          font-size: 13px;
          color: var(--text-muted);
        }
        .gv-form {
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          padding: 20px 18px;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(232, 236, 243, 0.7);
        }
        .gv-field {
          margin-top: 8px;
          height: 58px;
        }
        .gv-submit {
          margin-top: 16px;
          height: 52px;
          font-size: 16px;
        }
        .gv-result {
          margin-top: 20px;
          animation: gvPop 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes gvPop {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .gv-result-banner {
          text-align: center;
          padding: 24px 0 18px;
        }
        .gv-result-check {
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
        .gv-result-title {
          font-size: 20px;
          font-weight: 700;
          color: var(--success);
          letter-spacing: -0.01em;
        }
        .gv-result-sub {
          margin-top: 4px;
          font-size: 12px;
          color: var(--text-muted);
        }
        .gv-result-card {
          padding: 8px 18px;
        }
        .gv-result-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 0;
          border-bottom: 1px solid var(--line-soft);
        }
        .gv-result-row:last-child {
          border-bottom: none;
        }
        .gv-result-icon {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .gv-result-label {
          font-size: 13px;
          color: var(--text-muted);
          width: 70px;
          flex-shrink: 0;
        }
        .gv-result-value {
          flex: 1;
          text-align: right;
          font-size: 14px;
          font-weight: 600;
          color: var(--ink);
        }
        .gv-again {
          margin-top: 14px;
        }
        .gv-list-section {
          margin-top: 28px;
        }
        .gv-list-head {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          margin-bottom: 12px;
          padding: 0 4px;
        }
        .gv-list-title {
          font-size: 15px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .gv-list-count {
          font-size: 12px;
          color: var(--text-muted);
        }
        .card-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .gv-record-card {
          padding: 16px 18px;
        }
        .gv-record-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .gv-order-no {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: var(--text-soft);
          font-weight: 600;
          letter-spacing: 0.02em;
        }
        .gv-record-meta {
          margin-top: 14px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .gv-meta-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
        }
        .gv-meta-icon {
          color: var(--text-muted);
          flex-shrink: 0;
        }
        .gv-meta-label {
          color: var(--text-muted);
          width: 48px;
          flex-shrink: 0;
        }
        .gv-meta-value {
          color: var(--ink);
          font-weight: 500;
          flex: 1;
        }
        .gv-meta-time {
          color: var(--text-soft);
          font-weight: 400;
          font-size: 12px;
        }
        .gv-empty-sub {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }
      `}</style>
    </div>
  )
}
