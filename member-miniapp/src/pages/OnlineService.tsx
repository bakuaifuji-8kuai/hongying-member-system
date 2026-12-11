import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Headphones, ChevronLeft, Phone, Send, MessageCircle, Clock } from 'lucide-react'
import { Toast } from 'antd-mobile'
import request from '../services/request'

interface FAQ {
  id: number
  q: string
  a: string
}

interface ServiceData {
  faqs: FAQ[]
  serviceHours: string
  phone: string
}

interface ChatMessage {
  role: 'user' | 'service'
  content: string
  time?: string
}

export default function OnlineService() {
  const navigate = useNavigate()
  const [data, setData] = useState<ServiceData | null>(null)
  const [openId, setOpenId] = useState<number | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  async function fetchData() {
    try {
      const d = await request.get<unknown, ServiceData>('/capp/online-service')
      setData(d)
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  async function handleSend() {
    const text = input.trim()
    if (!text || sending) return
    setSending(true)
    const userMsg: ChatMessage = { role: 'user', content: text }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    try {
      const res = await request.post<unknown, { reply: string; time: string }>(
        '/capp/online-service/message',
        { message: text }
      )
      setMessages((prev) => [
        ...prev,
        { role: 'service', content: res.reply, time: res.time },
      ])
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    } finally {
      setSending(false)
    }
  }

  function handleCall() {
    if (!data?.phone) return
    window.location.href = `tel:${data.phone}`
  }

  return (
    <div className="page online-service-page">
      <header className="os-header">
        <button className="os-back" onClick={() => navigate(-1)} aria-label="返回">
          <ChevronLeft size={22} />
        </button>
        <div className="os-header-title">
          <Headphones size={18} />
          <span>在线客服</span>
        </div>
        <button className="os-call-btn" onClick={handleCall} aria-label="电话">
          <Phone size={20} />
        </button>
      </header>

      <div className="os-body" ref={scrollRef}>
        {/* Service hours */}
        <div className="os-hours-card">
          <Clock size={14} color="var(--primary)" />
          <span>客服服务时间：{data?.serviceHours || '——'}</span>
        </div>

        {/* FAQ */}
        <section className="section card os-faq-card">
          <div className="section-head" style={{ padding: '14px 16px 8px' }}>
            <div className="section-title">
              <span className="accent-bar" />
              <span>常见问题</span>
            </div>
          </div>
          {(data?.faqs || []).length ? (
            <div className="os-faq-list">
              {(data?.faqs || []).map((f) => (
                <div key={f.id} className={`os-faq-item ${openId === f.id ? 'open' : ''}`}>
                  <button
                    className="os-faq-q"
                    onClick={() => setOpenId(openId === f.id ? null : f.id)}
                  >
                    <span className="os-faq-q-text">{f.q}</span>
                    <ChevronLeft
                      size={16}
                      color="var(--text-muted)"
                      style={{
                        transform: openId === f.id ? 'rotate(-90deg)' : 'rotate(-90deg)',
                        transition: 'transform .2s',
                      }}
                    />
                  </button>
                  {openId === f.id && (
                    <div className="os-faq-a">{f.a}</div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <MessageCircle size={36} color="var(--ink-4)" />
              <span className="empty-text">暂无常见问题</span>
            </div>
          )}
        </section>

        {/* Chat */}
        <section className="section card os-chat-card">
          <div className="section-head" style={{ padding: '14px 16px 8px' }}>
            <div className="section-title">
              <span className="accent-bar" />
              <span>在线咨询</span>
            </div>
          </div>
          <div className="os-chat-list">
            {messages.length ? (
              messages.map((m, i) => (
                <div key={i} className={`os-msg ${m.role}`}>
                  <div className="os-msg-avatar">
                    {m.role === 'user' ? '我' : <Headphones size={16} />}
                  </div>
                  <div className="os-msg-bubble">
                    <p className="os-msg-text">{m.content}</p>
                    {m.time && <span className="os-msg-time">{m.time}</span>}
                  </div>
                </div>
              ))
            ) : (
              <div className="os-chat-empty">
                <MessageCircle size={36} color="var(--ink-4)" />
                <span className="empty-text">请输入您的问题，客服将尽快回复</span>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Input bar */}
      <div className="os-input-bar">
        <input
          className="os-input"
          placeholder="请输入您的问题…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') handleSend() }}
        />
        <button
          className="os-send-btn"
          disabled={!input.trim() || sending}
          onClick={handleSend}
        >
          <Send size={18} />
        </button>
      </div>

      <style>{`
        .os-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .os-back {
          width: 32px; height: 32px;
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .os-header-title {
          display: flex; align-items: center; gap: 6px;
          font-size: 17px; font-weight: 700; color: var(--ink);
        }
        .os-call-btn {
          width: 32px; height: 32px;
          display: flex; align-items: center; justify-content: center;
          color: var(--primary); border: none; background: none; cursor: pointer;
        }
        .os-body {
          padding: 12px;
          padding-bottom: 80px;
          max-height: calc(100vh - 56px);
          overflow-y: auto;
        }
        .os-hours-card {
          display: flex; align-items: center; gap: 6px;
          padding: 10px 14px;
          margin-bottom: 12px;
          background: var(--primary-soft);
          border-radius: 10px;
          color: var(--primary);
          font-size: 13px; font-weight: 600;
        }
        .os-faq-card { padding: 0 0 8px; }
        .os-faq-list { padding: 4px 16px 8px; }
        .os-faq-item {
          border-bottom: 1px solid var(--line-soft);
        }
        .os-faq-item:last-child { border-bottom: none; }
        .os-faq-q {
          display: flex; align-items: center; justify-content: space-between; gap: 8px;
          width: 100%;
          padding: 14px 0;
          background: none; border: none; cursor: pointer;
          text-align: left;
        }
        .os-faq-q-text {
          flex: 1;
          font-size: 14px; font-weight: 600; color: var(--ink);
        }
        .os-faq-a {
          padding: 0 0 14px;
          font-size: 13px; line-height: 1.7; color: var(--text-muted);
        }
        .os-chat-card { padding: 0 0 8px; margin-top: 12px; }
        .os-chat-list { padding: 4px 16px 12px; min-height: 120px; }
        .os-chat-empty {
          display: flex; flex-direction: column; align-items: center; gap: 8px;
          padding: 24px 0;
        }
        .os-msg {
          display: flex; gap: 8px;
          margin-bottom: 14px;
        }
        .os-msg.user { flex-direction: row-reverse; }
        .os-msg-avatar {
          width: 32px; height: 32px;
          border-radius: 50%;
          background: var(--primary-soft);
          color: var(--primary);
          display: flex; align-items: center; justify-content: center;
          font-size: 12px; font-weight: 700;
          flex-shrink: 0;
        }
        .os-msg.user .os-msg-avatar {
          background: var(--primary);
          color: #fff;
        }
        .os-msg-bubble {
          max-width: 70%;
          padding: 10px 12px;
          border-radius: 12px;
          background: var(--bg);
          font-size: 14px; color: var(--ink);
          line-height: 1.5;
        }
        .os-msg.user .os-msg-bubble {
          background: var(--primary);
          color: #fff;
        }
        .os-msg-text { margin: 0; }
        .os-msg-time {
          display: block;
          margin-top: 4px;
          font-size: 10px; opacity: 0.7;
        }
        .os-input-bar {
          position: fixed; left: 0; right: 0; bottom: 0;
          display: flex; align-items: center; gap: 8px;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-top: 1px solid var(--line);
          z-index: 20;
        }
        .os-input {
          flex: 1;
          padding: 10px 14px;
          border: 1px solid var(--line);
          border-radius: 20px;
          background: var(--bg);
          font-size: 14px; color: var(--ink);
          outline: none;
        }
        .os-input:focus { border-color: var(--primary); }
        .os-send-btn {
          width: 40px; height: 40px;
          border: none;
          border-radius: 50%;
          background: var(--primary);
          color: #fff;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: all .2s;
        }
        .os-send-btn:active { transform: scale(.95); }
        .os-send-btn:disabled {
          background: var(--line); color: var(--text-muted); cursor: not-allowed;
        }
      `}</style>
    </div>
  )
}
