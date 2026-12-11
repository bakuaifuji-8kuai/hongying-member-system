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
  Sparkles,
} from 'lucide-react'
import request from '../services/request'

interface VerifyResult {
  activity?: string
  memberName?: string
  time?: string
  [key: string]: unknown
}

interface RecordItem {
  id?: string | number
  activity?: string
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

export default function ActivityVerify() {
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<VerifyResult | null>(null)
  const [list, setList] = useState<RecordItem[]>([])
  const [listLoading, setListLoading] = useState(true)
  const inputRef = useRef<HTMLInputElement>(null)

  async function fetchList() {
    try {
      const res = await request.get<unknown, ListResp | RecordItem[]>(
        '/bapp/activity-verify',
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
      Toast.show({ content: '请输入活动核销码', icon: 'fail' })
      inputRef.current?.focus()
      return
    }
    setLoading(true)
    setResult(null)
    try {
      const res = await request.post<unknown, VerifyResult>(
        '/bapp/activity-verify',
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
      <header className="av-header">
        <div className="av-header-mark">
          <ScanLine size={26} strokeWidth={2.2} color="#fff" />
        </div>
        <h1 className="av-title">活动核销</h1>
        <p className="av-sub">输入活动核销码，完成活动核销</p>
      </header>

      <form className="av-form" onSubmit={handleVerify}>
        <label className="field-label">活动核销码</label>
        <div className="field av-field">
          <span className="field-icon">
            <QrCode size={20} strokeWidth={2} />
          </span>
          <input
            ref={inputRef}
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="请输入活动核销码"
            autoCapitalize="none"
            autoCorrect="off"
            maxLength={64}
            disabled={loading}
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary btn-block av-submit"
          disabled={loading || !code.trim()}
        >
          {loading ? '核销中…' : '立即核销'}
          {!loading && <CheckCircle size={18} strokeWidth={2.4} />}
        </button>
      </form>

      {/* Success result */}
      {result && (
        <div className="av-result">
          <div className="av-result-banner">
            <div className="av-result-check">
              <CheckCircle size={40} strokeWidth={2.2} color="#fff" />
            </div>
            <h2 className="av-result-title">核销成功</h2>
            <p className="av-result-sub">
              {result.activity ? `活动 ${result.activity}` : '活动已成功核销'}
            </p>
          </div>

          <div className="card av-result-card">
            <div className="av-result-row">
              <span
                className="av-result-icon"
                style={{ background: 'var(--accent-soft)', color: 'var(--accent-deep)' }}
              >
                <Sparkles size={16} strokeWidth={2.2} />
              </span>
              <span className="av-result-label">活动名称</span>
              <span className="av-result-value">{result.activity || '—'}</span>
            </div>
            <div className="av-result-row">
              <span
                className="av-result-icon"
                style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}
              >
                <User size={16} strokeWidth={2.2} />
              </span>
              <span className="av-result-label">会员姓名</span>
              <span className="av-result-value">{result.memberName || '—'}</span>
            </div>
            <div className="av-result-row">
              <span
                className="av-result-icon"
                style={{ background: 'var(--line-soft)', color: 'var(--text-soft)' }}
              >
                <Clock size={16} strokeWidth={2.2} />
              </span>
              <span className="av-result-label">核销时间</span>
              <span className="av-result-value">{result.time || '—'}</span>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-ghost btn-block av-again"
            onClick={handleReset}
          >
            <RotateCcw size={16} strokeWidth={2.2} />
            继续核销下一单
          </button>
        </div>
      )}

      {/* Recent records */}
      <section className="av-list-section">
        <div className="av-list-head">
          <h3 className="av-list-title">最近核销记录</h3>
          <span className="av-list-count">{list.length} 条</span>
        </div>

        {listLoading ? (
          <div className="card-list">
            {[0, 1, 2].map((i) => (
              <div className="card av-record-card" key={i}>
                <div className="av-record-top">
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
            <div className="av-empty-sub">核销活动后记录将显示在此处</div>
          </div>
        ) : (
          <div className="card-list">
            {list.map((item, idx) => (
              <article
                className="card av-record-card"
                key={item.id ?? `${item.activity}-${idx}`}
              >
                <div className="av-record-top">
                  <span className="av-activity-name">
                    <Sparkles size={13} strokeWidth={2.2} />
                    {item.activity || `活动 ${idx + 1}`}
                  </span>
                  <StatusBadge status={item.status} />
                </div>
                <div className="av-record-meta">
                  <div className="av-meta-row">
                    <User size={14} strokeWidth={2} className="av-meta-icon" />
                    <span className="av-meta-label">会员</span>
                    <span className="av-meta-value">{item.memberName || '—'}</span>
                  </div>
                  <div className="av-meta-row">
                    <Clock size={14} strokeWidth={2} className="av-meta-icon" />
                    <span className="av-meta-label">时间</span>
                    <span className="av-meta-value av-meta-time">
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
        .av-header {
          text-align: center;
          padding: 14px 4px 22px;
        }
        .av-header-mark {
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
        .av-title {
          font-size: 22px;
          font-weight: 700;
          letter-spacing: -0.02em;
        }
        .av-sub {
          margin-top: 6px;
          font-size: 13px;
          color: var(--text-muted);
        }
        .av-form {
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          padding: 20px 18px;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(232, 236, 243, 0.7);
        }
        .av-field {
          margin-top: 8px;
          height: 58px;
        }
        .av-submit {
          margin-top: 16px;
          height: 52px;
          font-size: 16px;
        }
        .av-result {
          margin-top: 20px;
          animation: avPop 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes avPop {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .av-result-banner {
          text-align: center;
          padding: 24px 0 18px;
        }
        .av-result-check {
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
        .av-result-title {
          font-size: 20px;
          font-weight: 700;
          color: var(--success);
          letter-spacing: -0.01em;
        }
        .av-result-sub {
          margin-top: 4px;
          font-size: 12px;
          color: var(--text-muted);
        }
        .av-result-card {
          padding: 8px 18px;
        }
        .av-result-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 0;
          border-bottom: 1px solid var(--line-soft);
        }
        .av-result-row:last-child {
          border-bottom: none;
        }
        .av-result-icon {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .av-result-label {
          font-size: 13px;
          color: var(--text-muted);
          width: 70px;
          flex-shrink: 0;
        }
        .av-result-value {
          flex: 1;
          text-align: right;
          font-size: 14px;
          font-weight: 600;
          color: var(--ink);
        }
        .av-again {
          margin-top: 14px;
        }
        .av-list-section {
          margin-top: 28px;
        }
        .av-list-head {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          margin-bottom: 12px;
          padding: 0 4px;
        }
        .av-list-title {
          font-size: 15px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .av-list-count {
          font-size: 12px;
          color: var(--text-muted);
        }
        .card-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .av-record-card {
          padding: 16px 18px;
        }
        .av-record-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }
        .av-activity-name {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          color: var(--ink);
          font-weight: 600;
          letter-spacing: -0.01em;
          min-width: 0;
          overflow: hidden;
        }
        .av-activity-name > svg {
          flex-shrink: 0;
          color: var(--accent-deep);
        }
        .av-record-meta {
          margin-top: 14px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .av-meta-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
        }
        .av-meta-icon {
          color: var(--text-muted);
          flex-shrink: 0;
        }
        .av-meta-label {
          color: var(--text-muted);
          width: 48px;
          flex-shrink: 0;
        }
        .av-meta-value {
          color: var(--ink);
          font-weight: 500;
          flex: 1;
        }
        .av-meta-time {
          color: var(--text-soft);
          font-weight: 400;
          font-size: 12px;
        }
        .av-empty-sub {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }
      `}</style>
    </div>
  )
}
