import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, Ticket, Settings, CheckCheck, ChevronLeft } from 'lucide-react'
import { Toast } from 'antd-mobile'
import request from '../services/request'

interface MessageItem {
  id: number
  type: string
  title: string
  content: string
  time: string
  read: boolean
}

interface MessageData {
  unreadCount: number
  categories: { key: string; label: string; count: number }[]
  list: MessageItem[]
}

const TYPE_ICON: Record<string, typeof Bell> = {
  activity: Bell,
  coupon: Ticket,
  system: Settings,
}

const TYPE_COLOR: Record<string, string> = {
  activity: 'var(--primary)',
  coupon: 'var(--accent-deep)',
  system: 'var(--text-muted)',
}

const TYPE_BG: Record<string, string> = {
  activity: 'var(--primary-soft)',
  coupon: 'var(--accent-soft)',
  system: 'var(--bg)',
}

export default function Messages() {
  const navigate = useNavigate()
  const [data, setData] = useState<MessageData | null>(null)
  const [activeCat, setActiveCat] = useState('all')

  async function fetchData() {
    try {
      const d = await request.get<unknown, MessageData>('/capp/messages')
      setData(d)
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  async function handleRead(item: MessageItem) {
    if (!item.read) {
      try {
        await request.put(`/capp/messages/${item.id}/read`)
        fetchData()
      } catch {
        // ignore
      }
    }
  }

  async function handleReadAll() {
    try {
      await request.put('/capp/messages/read-all')
      Toast.show({ content: '全部已读', icon: 'success' })
      fetchData()
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    }
  }

  const filtered = activeCat === 'all'
    ? data?.list
    : data?.list?.filter((m) => m.type === activeCat)

  return (
    <div className="page messages-page">
      {/* Header */}
      <header className="msg-header">
        <button className="msg-back" onClick={() => navigate(-1)} aria-label="返回">
          <ChevronLeft size={22} />
        </button>
        <span className="msg-title">消息中心</span>
        <button className="msg-read-all" onClick={handleReadAll}>
          <CheckCheck size={16} />
          全部已读
        </button>
      </header>

      {/* Category tabs */}
      <div className="msg-tabs no-scrollbar">
        {(data?.categories || []).map((cat) => (
          <button
            key={cat.key}
            className={`msg-tab ${activeCat === cat.key ? 'active' : ''}`}
            onClick={() => setActiveCat(cat.key)}
          >
            {cat.label}
            {cat.count > 0 && <span className="msg-tab-badge">{cat.count}</span>}
          </button>
        ))}
      </div>

      {/* Message list */}
      <div className="msg-list">
        {filtered?.length ? (
          filtered.map((item) => {
            const Icon = TYPE_ICON[item.type] || Bell
            return (
              <div
                key={item.id}
                className={`msg-item card ${item.read ? 'read' : ''}`}
                onClick={() => handleRead(item)}
              >
                <div className="msg-item-icon" style={{ background: TYPE_BG[item.type], color: TYPE_COLOR[item.type] }}>
                  <Icon size={18} />
                </div>
                <div className="msg-item-body">
                  <div className="msg-item-head">
                    <p className="msg-item-title">{item.title}</p>
                    {!item.read && <span className="msg-dot" />}
                  </div>
                  <p className="msg-item-content">{item.content}</p>
                  <p className="msg-item-time">{item.time}</p>
                </div>
              </div>
            )
          })
        ) : (
          <div className="empty-state">
            <Bell size={36} color="var(--ink-4)" />
            <span className="empty-text">暂无消息</span>
          </div>
        )}
      </div>

      <style>{`
        .msg-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .msg-back {
          width: 32px; height: 32px;
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .msg-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .msg-read-all {
          display: flex; align-items: center; gap: 3px;
          font-size: 12px; color: var(--primary);
          border: none; background: none; cursor: pointer;
        }
        .msg-tabs {
          display: flex; gap: 8px;
          padding: 10px 12px;
          overflow-x: auto;
          border-bottom: 1px solid var(--line-soft);
        }
        .msg-tab {
          display: flex; align-items: center; gap: 4px;
          padding: 6px 14px;
          border-radius: 16px;
          background: var(--bg);
          border: 1px solid var(--line);
          font-size: 13px; color: var(--ink);
          cursor: pointer; white-space: nowrap; transition: all .2s;
        }
        .msg-tab.active {
          background: var(--primary);
          border-color: var(--primary);
          color: #fff;
        }
        .msg-tab-badge {
          font-size: 10px;
          background: var(--warning);
          color: #fff;
          padding: 0 5px; border-radius: 8px;
          min-width: 16px; text-align: center;
        }
        .msg-tab.active .msg-tab-badge { background: rgba(255,255,255,0.3); }
        .msg-list { padding: 10px 12px; }
        .msg-item {
          display: flex; gap: 12px;
          padding: 14px;
          margin-bottom: 8px;
          transition: all .2s;
        }
        .msg-item.read { opacity: 0.6; }
        .msg-item-icon {
          width: 40px; height: 40px;
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .msg-item-body { flex: 1; min-width: 0; }
        .msg-item-head {
          display: flex; align-items: center; gap: 6px;
        }
        .msg-item-title {
          font-size: 15px; font-weight: 600; color: var(--ink);
          flex: 1;
        }
        .msg-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: var(--warning);
          flex-shrink: 0;
        }
        .msg-item-content {
          margin-top: 4px;
          font-size: 13px; color: var(--text-muted);
          line-height: 1.5;
        }
        .msg-item-time {
          margin-top: 6px;
          font-size: 11px; color: var(--text-muted);
        }
      `}</style>
    </div>
  )
}
