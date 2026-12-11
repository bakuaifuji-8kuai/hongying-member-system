import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bot, ChevronLeft, Send, Sparkles } from 'lucide-react'
import { Toast } from 'antd-mobile'
import request from '../services/request'

interface ChatMessage {
  role: 'user' | 'ai'
  content: string
  time?: string
}

const SUGGESTIONS = [
  { key: '会员', text: '会员' },
  { key: '金币', text: '金币' },
  { key: '停车', text: '停车' },
  { key: '优惠券', text: '优惠券' },
  { key: '退款', text: '退款' },
]

export default function AIService() {
  const navigate = useNavigate()
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'ai', content: '您好，我是AI客服，有什么可以帮您？' },
  ])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  async function sendMessage(text: string) {
    const content = text.trim()
    if (!content || sending) return
    setSending(true)
    setMessages((prev) => [...prev, { role: 'user', content }])
    setInput('')
    try {
      const res = await request.post<unknown, { reply: string; time: string }>(
        '/capp/ai-service/message',
        { message: content }
      )
      setMessages((prev) => [
        ...prev,
        { role: 'ai', content: res.reply, time: res.time },
      ])
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    } finally {
      setSending(false)
    }
  }

  function handleSend() {
    sendMessage(input)
  }

  function handleSuggestion(key: string) {
    sendMessage(key)
  }

  return (
    <div className="page ai-service-page">
      <header className="ai-header">
        <button className="ai-back" onClick={() => navigate(-1)} aria-label="返回">
          <ChevronLeft size={22} />
        </button>
        <div className="ai-header-title">
          <div className="ai-bot-icon">
            <Bot size={20} />
          </div>
          <div className="ai-title-text">
            <span className="ai-title">AI智能客服</span>
            <span className="ai-subtitle">
              <Sparkles size={11} />
              7×24小时在线
            </span>
          </div>
        </div>
        <span className="ai-placeholder" />
      </header>

      <div className="ai-body" ref={scrollRef}>
        <div className="ai-chat-list">
          {messages.map((m, i) => (
            <div key={i} className={`ai-msg ${m.role}`}>
              <div className="ai-msg-avatar">
                {m.role === 'user' ? '我' : <Bot size={16} />}
              </div>
              <div className="ai-msg-bubble">
                <p className="ai-msg-text">{m.content}</p>
                {m.time && <span className="ai-msg-time">{m.time}</span>}
              </div>
            </div>
          ))}
          {sending && (
            <div className="ai-msg ai">
              <div className="ai-msg-avatar">
                <Bot size={16} />
              </div>
              <div className="ai-msg-bubble">
                <div className="ai-typing">
                  <span /> <span /> <span />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Suggestions */}
      <div className="ai-suggestions">
        {SUGGESTIONS.map((s) => (
          <button
            key={s.key}
            className="ai-suggestion-btn"
            disabled={sending}
            onClick={() => handleSuggestion(s.key)}
          >
            {s.text}
          </button>
        ))}
      </div>

      {/* Input bar */}
      <div className="ai-input-bar">
        <input
          className="ai-input"
          placeholder="请输入您的问题…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') handleSend() }}
        />
        <button
          className="ai-send-btn"
          disabled={!input.trim() || sending}
          onClick={handleSend}
        >
          <Send size={18} />
        </button>
      </div>

      <style>{`
        .ai-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .ai-back, .ai-placeholder { width: 32px; height: 32px; }
        .ai-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .ai-header-title {
          display: flex; align-items: center; gap: 10px;
        }
        .ai-bot-icon {
          width: 36px; height: 36px;
          border-radius: 10px;
          background: linear-gradient(135deg, #1d4ed8, #2563eb);
          color: #fff;
          display: flex; align-items: center; justify-content: center;
        }
        .ai-title-text { display: flex; flex-direction: column; gap: 2px; }
        .ai-title { font-size: 16px; font-weight: 700; color: var(--ink); }
        .ai-subtitle {
          display: flex; align-items: center; gap: 3px;
          font-size: 11px; color: var(--success);
        }
        .ai-body {
          padding: 12px;
          padding-bottom: 120px;
          max-height: calc(100vh - 140px);
          overflow-y: auto;
        }
        .ai-chat-list {
          display: flex; flex-direction: column; gap: 14px;
        }
        .ai-msg {
          display: flex; gap: 8px;
          max-width: 100%;
        }
        .ai-msg.user { flex-direction: row-reverse; }
        .ai-msg-avatar {
          width: 32px; height: 32px;
          border-radius: 50%;
          background: var(--primary-soft);
          color: var(--primary);
          display: flex; align-items: center; justify-content: center;
          font-size: 12px; font-weight: 700;
          flex-shrink: 0;
        }
        .ai-msg.user .ai-msg-avatar {
          background: var(--primary);
          color: #fff;
        }
        .ai-msg-bubble {
          max-width: 75%;
          padding: 10px 14px;
          border-radius: 14px;
          background: var(--bg-elevated);
          font-size: 14px; color: var(--ink);
          line-height: 1.6;
          box-shadow: 0 1px 3px rgba(0,0,0,0.05);
        }
        .ai-msg.user .ai-msg-bubble {
          background: var(--primary);
          color: #fff;
        }
        .ai-msg-text { margin: 0; }
        .ai-msg-time {
          display: block;
          margin-top: 4px;
          font-size: 10px; opacity: 0.7;
        }
        .ai-typing {
          display: flex; align-items: center; gap: 4px;
          padding: 4px 0;
        }
        .ai-typing span {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: var(--text-muted);
          animation: ai-bounce 1.2s infinite;
        }
        .ai-typing span:nth-child(2) { animation-delay: .15s; }
        .ai-typing span:nth-child(3) { animation-delay: .3s; }
        @keyframes ai-bounce {
          0%, 60%, 100% { transform: translateY(0); opacity: .4; }
          30% { transform: translateY(-4px); opacity: 1; }
        }
        .ai-suggestions {
          position: fixed; left: 0; right: 0; bottom: 56px;
          display: flex; gap: 8px;
          padding: 8px 12px;
          background: var(--bg-elevated);
          border-top: 1px solid var(--line-soft);
          overflow-x: auto;
          z-index: 20;
        }
        .ai-suggestions::-webkit-scrollbar { display: none; }
        .ai-suggestion-btn {
          flex-shrink: 0;
          padding: 6px 14px;
          border: 1px solid var(--line);
          border-radius: 16px;
          background: var(--bg);
          color: var(--ink);
          font-size: 12px;
          cursor: pointer;
          transition: all .2s;
        }
        .ai-suggestion-btn:active { transform: scale(.96); }
        .ai-suggestion-btn:disabled { opacity: .5; cursor: not-allowed; }
        .ai-input-bar {
          position: fixed; left: 0; right: 0; bottom: 0;
          display: flex; align-items: center; gap: 8px;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-top: 1px solid var(--line);
          z-index: 20;
        }
        .ai-input {
          flex: 1;
          padding: 10px 14px;
          border: 1px solid var(--line);
          border-radius: 20px;
          background: var(--bg);
          font-size: 14px; color: var(--ink);
          outline: none;
        }
        .ai-input:focus { border-color: var(--primary); }
        .ai-send-btn {
          width: 40px; height: 40px;
          border: none;
          border-radius: 50%;
          background: var(--primary);
          color: #fff;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: all .2s;
        }
        .ai-send-btn:active { transform: scale(.95); }
        .ai-send-btn:disabled {
          background: var(--line); color: var(--text-muted); cursor: not-allowed;
        }
      `}</style>
    </div>
  )
}
