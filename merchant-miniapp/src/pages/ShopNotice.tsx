import { useEffect, useState } from 'react'
import { Toast, PullToRefresh, Dialog } from 'antd-mobile'
import {
  Megaphone,
  Plus,
  Trash2,
  Power,
  Clock,
  Inbox,
  X,
  Check,
} from 'lucide-react'
import request from '../services/request'

interface NoticeItem {
  id?: string | number
  title?: string
  content?: string
  time?: string
  status?: string
  [key: string]: unknown
}

interface NoticeResp {
  list?: NoticeItem[]
  [key: string]: unknown
}

function isOnline(status?: string): boolean {
  if (!status) return true
  const s = status.toLowerCase()
  return s === 'online' || s === 'active' || s === '上线' || s === '已上线'
}

export default function ShopNotice() {
  const [list, setList] = useState<NoticeItem[]>([])
  const [loading, setLoading] = useState(true)
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState({ title: '', content: '' })
  const [submitting, setSubmitting] = useState(false)
  const [togglingId, setTogglingId] = useState<string | number | null>(null)
  const [deletingId, setDeletingId] = useState<string | number | null>(null)

  async function fetchData() {
    try {
      const res = await request.get<unknown, NoticeItem[] | NoticeResp>(
        '/bapp/shop-notice',
      )
      const items = Array.isArray(res) ? res : res?.list || []
      setList(items)
    } catch (err) {
      const msg = err instanceof Error ? err.message : '公告加载失败'
      Toast.show({ content: msg, icon: 'fail' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  function openAdd() {
    setForm({ title: '', content: '' })
    setShowAdd(true)
  }

  async function submitAdd() {
    if (!form.title.trim()) {
      Toast.show({ content: '请输入公告标题', icon: 'fail' })
      return
    }
    if (!form.content.trim()) {
      Toast.show({ content: '请输入公告内容', icon: 'fail' })
      return
    }
    setSubmitting(true)
    try {
      await request.post<unknown, NoticeItem>('/bapp/shop-notice', {
        title: form.title.trim(),
        content: form.content.trim(),
      })
      Toast.show({ content: '发布成功', icon: 'success' })
      setShowAdd(false)
      await fetchData()
    } catch (err) {
      const msg = err instanceof Error ? err.message : '发布失败，请重试'
      Toast.show({ content: msg, icon: 'fail' })
    } finally {
      setSubmitting(false)
    }
  }

  async function toggleStatus(item: NoticeItem) {
    const id = item.id
    if (id === undefined || id === null) return
    setTogglingId(id)
    try {
      await request.post<unknown, unknown>(
        `/bapp/shop-notice/${id}/toggle-status`,
        {},
      )
      Toast.show({
        content: isOnline(item.status) ? '已下线' : '已上线',
        icon: 'success',
      })
      await fetchData()
    } catch (err) {
      const msg = err instanceof Error ? err.message : '操作失败，请重试'
      Toast.show({ content: msg, icon: 'fail' })
    } finally {
      setTogglingId(null)
    }
  }

  async function deleteItem(item: NoticeItem) {
    const id = item.id
    if (id === undefined || id === null) return
    const confirmed = await Dialog.confirm({
      title: '删除公告',
      content: `确定要删除「${item.title || '该公告'}」吗？删除后不可恢复。`,
      confirmText: '删除',
      cancelText: '取消',
    })
    if (!confirmed) return
    setDeletingId(id)
    try {
      await request.delete<unknown, unknown>(`/bapp/shop-notice/${id}`)
      Toast.show({ content: '已删除', icon: 'success' })
      await fetchData()
    } catch (err) {
      const msg = err instanceof Error ? err.message : '删除失败，请重试'
      Toast.show({ content: msg, icon: 'fail' })
    } finally {
      setDeletingId(null)
    }
  }

  const onlineCount = list.filter((n) => isOnline(n.status)).length

  return (
    <div className="page">
      <PullToRefresh onRefresh={fetchData}>
        <header className="sn-header">
          <div className="sn-header-top">
            <div>
              <p className="dash-greeting">店铺动态</p>
              <h1 className="page-title">店铺公告</h1>
            </div>
            <button type="button" className="sn-add-btn" onClick={openAdd}>
              <Plus size={16} strokeWidth={2.4} />
              新建
            </button>
          </div>
          <p className="page-subtitle">管理展示给顾客的店铺公告</p>
        </header>

        {/* Summary strip */}
        <div className="sn-summary">
          <div className="sn-summary-item">
            <span className="sn-summary-num">{list.length}</span>
            <span className="sn-summary-label">公告总数</span>
          </div>
          <div className="sn-summary-divider" />
          <div className="sn-summary-item">
            <span
              className="sn-summary-num"
              style={{ color: 'var(--success)' }}
            >
              {onlineCount}
            </span>
            <span className="sn-summary-label">上线中</span>
          </div>
          <div className="sn-summary-divider" />
          <div className="sn-summary-item">
            <span
              className="sn-summary-num"
              style={{ color: 'var(--warning)' }}
            >
              {list.length - onlineCount}
            </span>
            <span className="sn-summary-label">已下线</span>
          </div>
        </div>

        {loading ? (
          <div className="card-list">
            {[0, 1, 2].map((i) => (
              <div className="card sn-card" key={i}>
                <div className="skeleton" style={{ width: '70%', height: 16 }} />
                <div
                  className="skeleton"
                  style={{ width: '90%', height: 12, marginTop: 10 }}
                />
                <div
                  className="skeleton"
                  style={{ width: '50%', height: 11, marginTop: 8 }}
                />
                <div className="sn-card-foot" style={{ marginTop: 14 }}>
                  <div className="skeleton" style={{ width: 70, height: 22 }} />
                  <div className="skeleton" style={{ width: 90, height: 28 }} />
                </div>
              </div>
            ))}
          </div>
        ) : list.length === 0 ? (
          <div className="card empty-state">
            <Inbox size={40} strokeWidth={1.5} className="empty-icon" />
            <div>暂无公告</div>
            <div className="sn-empty-sub">点击右上角新建第一条公告</div>
          </div>
        ) : (
          <div className="card-list">
            {list.map((item, idx) => {
              const online = isOnline(item.status)
              const id = item.id ?? idx
              const busy = togglingId === id || deletingId === id
              return (
                <article className="card sn-card" key={id}>
                  <div className="sn-card-top">
                    <span className="sn-card-title">
                      {item.title || '未命名公告'}
                    </span>
                    <span
                      className={`sn-badge ${online ? 'online' : 'offline'}`}
                    >
                      {online ? '上线' : '下线'}
                    </span>
                  </div>
                  {item.content && (
                    <p className="sn-card-content">{item.content}</p>
                  )}
                  <div className="sn-card-time">
                    <Clock size={12} strokeWidth={2} />
                    {item.time || '—'}
                  </div>
                  <div className="sn-card-foot">
                    <button
                      type="button"
                      className="sn-action sn-action--toggle"
                      onClick={() => toggleStatus(item)}
                      disabled={busy}
                    >
                      <Power size={14} strokeWidth={2.2} />
                      {online ? '下线' : '上线'}
                    </button>
                    <button
                      type="button"
                      className="sn-action sn-action--delete"
                      onClick={() => deleteItem(item)}
                      disabled={busy}
                    >
                      <Trash2 size={14} strokeWidth={2.2} />
                      删除
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </PullToRefresh>

      {/* Add notice popup */}
      {showAdd && (
        <div
          className="sn-popup-mask"
          onClick={() => !submitting && setShowAdd(false)}
        >
          <div className="sn-popup" onClick={(e) => e.stopPropagation()}>
            <div className="sn-popup-head">
              <h2 className="sn-popup-title">
                <Megaphone size={18} strokeWidth={2.2} />
                新建公告
              </h2>
              <button
                type="button"
                className="sn-popup-close"
                onClick={() => !submitting && setShowAdd(false)}
                disabled={submitting}
              >
                <X size={18} strokeWidth={2.2} />
              </button>
            </div>
            <div className="sn-popup-body">
              <div className="sn-field">
                <label className="sn-field-label">公告标题</label>
                <div className="sn-field-input">
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                    placeholder="请输入公告标题"
                    maxLength={30}
                    disabled={submitting}
                  />
                </div>
              </div>
              <div className="sn-field">
                <label className="sn-field-label">公告内容</label>
                <div className="sn-field-input sn-field-input--multi">
                  <textarea
                    value={form.content}
                    onChange={(e) =>
                      setForm({ ...form, content: e.target.value })
                    }
                    placeholder="请输入公告内容"
                    rows={5}
                    maxLength={500}
                    disabled={submitting}
                  />
                </div>
                <p className="sn-field-count">{form.content.length}/500</p>
              </div>
            </div>
            <div className="sn-popup-foot">
              <button
                type="button"
                className="sn-popup-btn sn-popup-btn--ghost"
                onClick={() => setShowAdd(false)}
                disabled={submitting}
              >
                取消
              </button>
              <button
                type="button"
                className="sn-popup-btn sn-popup-btn--primary"
                onClick={submitAdd}
                disabled={submitting}
              >
                <Check size={15} strokeWidth={2.4} />
                {submitting ? '发布中…' : '发布'}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .sn-header {
          padding: 8px 4px 16px;
        }
        .sn-header-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
        }
        .sn-add-btn {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 8px 14px;
          border-radius: 999px;
          background: var(--primary);
          color: #fff;
          font-size: 13px;
          font-weight: 600;
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);
          transition: transform 0.15s ease;
        }
        .sn-add-btn:active {
          transform: scale(0.96);
        }
        .sn-summary {
          display: flex;
          align-items: center;
          background: var(--bg-elevated);
          border-radius: var(--radius-md);
          padding: 14px 18px;
          border: 1px solid var(--line);
          box-shadow: var(--shadow-xs);
          margin-bottom: 14px;
        }
        .sn-summary-item {
          flex: 1;
          text-align: center;
        }
        .sn-summary-num {
          display: block;
          font-size: 20px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .sn-summary-label {
          display: block;
          margin-top: 2px;
          font-size: 12px;
          color: var(--text-soft);
        }
        .sn-summary-divider {
          width: 1px;
          height: 28px;
          background: var(--line);
        }
        .card-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .sn-card {
          padding: 16px 18px;
        }
        .sn-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 10px;
        }
        .sn-card-title {
          font-size: 15px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
          flex: 1;
          line-height: 1.4;
        }
        .sn-badge {
          flex-shrink: 0;
          font-size: 11px;
          font-weight: 600;
          padding: 3px 10px;
          border-radius: 999px;
        }
        .sn-badge.online {
          background: var(--success-soft);
          color: var(--success);
        }
        .sn-badge.offline {
          background: var(--warning-soft);
          color: var(--warning);
        }
        .sn-card-content {
          margin-top: 8px;
          font-size: 13px;
          color: var(--text-soft);
          line-height: 1.55;
          word-break: break-word;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .sn-card-time {
          margin-top: 10px;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 11px;
          color: var(--text-muted);
        }
        .sn-card-foot {
          margin-top: 14px;
          padding-top: 12px;
          border-top: 1px dashed var(--line);
          display: flex;
          justify-content: flex-end;
          gap: 10px;
        }
        .sn-action {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 7px 14px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
          background: var(--bg);
          border: 1px solid var(--line);
          transition: transform 0.15s ease;
        }
        .sn-action--toggle {
          color: var(--primary);
          background: var(--primary-soft);
          border-color: transparent;
        }
        .sn-action--delete {
          color: var(--danger);
          background: var(--danger-soft);
          border-color: transparent;
        }
        .sn-action:active {
          transform: scale(0.96);
        }
        .sn-action:disabled {
          opacity: 0.5;
        }
        .sn-empty-sub {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }
        .sn-popup-mask {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: rgba(15, 23, 42, 0.45);
          backdrop-filter: blur(2px);
          display: flex;
          align-items: flex-end;
          justify-content: center;
          animation: snFade 0.2s ease;
        }
        @keyframes snFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .sn-popup {
          width: 100%;
          max-width: 480px;
          background: var(--bg-elevated);
          border-radius: 20px 20px 0 0;
          padding: 18px 18px calc(18px + env(safe-area-inset-bottom));
          animation: snSlide 0.28s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes snSlide {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .sn-popup-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }
        .sn-popup-title {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 17px;
          font-weight: 700;
          color: var(--ink);
        }
        .sn-popup-close {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          background: var(--bg);
          color: var(--text-soft);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .sn-popup-body {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .sn-field-label {
          display: block;
          font-size: 12px;
          font-weight: 600;
          color: var(--text-muted);
          margin-bottom: 8px;
        }
        .sn-field-input {
          background: var(--bg);
          border: 1.5px solid var(--line);
          border-radius: var(--radius-md);
          padding: 0 14px;
          height: 48px;
          display: flex;
          align-items: center;
        }
        .sn-field-input--multi {
          height: auto;
          padding: 12px 14px;
          align-items: flex-start;
        }
        .sn-field-input input,
        .sn-field-input textarea {
          flex: 1;
          border: none;
          outline: none;
          background: transparent;
          font-size: 14px;
          color: var(--ink);
          resize: none;
          font-family: inherit;
          line-height: 1.5;
        }
        .sn-field-input input::placeholder,
        .sn-field-input textarea::placeholder {
          color: var(--text-muted);
        }
        .sn-field-count {
          margin-top: 6px;
          text-align: right;
          font-size: 11px;
          color: var(--text-muted);
        }
        .sn-popup-foot {
          margin-top: 18px;
          display: flex;
          gap: 10px;
        }
        .sn-popup-btn {
          flex: 1;
          height: 48px;
          border-radius: var(--radius-md);
          font-size: 15px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          transition: transform 0.15s ease;
        }
        .sn-popup-btn--ghost {
          background: var(--bg);
          color: var(--text-soft);
          border: 1px solid var(--line);
        }
        .sn-popup-btn--primary {
          background: var(--primary);
          color: #fff;
          box-shadow: 0 6px 14px rgba(37, 99, 235, 0.25);
        }
        .sn-popup-btn:disabled {
          opacity: 0.6;
        }
        .sn-popup-btn:active {
          transform: scale(0.98);
        }
      `}</style>
    </div>
  )
}
