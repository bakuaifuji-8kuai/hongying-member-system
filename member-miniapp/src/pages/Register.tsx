import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Phone, ShieldCheck, User, Gift, ChevronRight, Crown } from 'lucide-react'
import { Toast } from 'antd-mobile'
import request, { saveAuth, getToken, type UserInfo } from '../services/request'

export default function Register() {
  const navigate = useNavigate()
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [name, setName] = useState('')
  const [inviteCode, setInviteCode] = useState('')
  const [countdown, setCountdown] = useState(0)
  const [loading, setLoading] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    if (getToken()) {
      navigate('/home', { replace: true })
    }
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
    }
  }, [navigate])

  const sendCode = async () => {
    if (!/^1\d{10}$/.test(phone)) {
      Toast.show({ content: '请输入正确的手机号', icon: 'fail' })
      return
    }
    try {
      await request.post('/capp/sms-code')
      Toast.show({ content: '验证码已发送' })
      setCountdown(60)
      timerRef.current = window.setInterval(() => {
        setCountdown((c) => {
          if (c <= 1) {
            if (timerRef.current) window.clearInterval(timerRef.current)
            return 0
          }
          return c - 1
        })
      }, 1000)
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    }
  }

  const handleRegister = async () => {
    if (!/^1\d{10}$/.test(phone)) {
      Toast.show({ content: '请输入正确的手机号', icon: 'fail' })
      return
    }
    if (!code) {
      Toast.show({ content: '请输入验证码', icon: 'fail' })
      return
    }
    setLoading(true)
    try {
      const result = await request.post<{
        token: string
        userInfo: UserInfo
      }>('/capp/register', { phone, code, name, inviteCode })
      saveAuth(result.token, result.userInfo)
      Toast.show({ content: '注册成功，欢迎加入', icon: 'success' })
      navigate('/home', { replace: true })
    } catch (e) {
      Toast.show({ content: (e as Error).message || '注册失败', icon: 'fail' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-shell register-page">
      <div className="reg-bg" />
      <div className="reg-content">
        <div className="reg-brand">
          <div className="reg-brand-icon">
            <Crown size={30} strokeWidth={1.6} />
          </div>
          <h1 className="reg-brand-title">新会员注册</h1>
          <p className="reg-brand-sub">注册即送100金币 · 尊享会员权益</p>
        </div>

        <div className="reg-benefits">
          <div className="reg-benefit">
            <Gift size={16} />
            <span>100金币</span>
          </div>
          <div className="reg-benefit">
            <Crown size={16} />
            <span>新人专享券</span>
          </div>
          <div className="reg-benefit">
            <ShieldCheck size={16} />
            <span>会员保障</span>
          </div>
        </div>

        <div className="reg-card">
          <div className="reg-field">
            <Phone size={18} className="reg-field-icon" />
            <input
              className="reg-input"
              type="tel"
              maxLength={11}
              placeholder="请输入手机号"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
            />
          </div>

          <div className="reg-field">
            <ShieldCheck size={18} className="reg-field-icon" />
            <input
              className="reg-input"
              type="tel"
              maxLength={6}
              placeholder="请输入验证码"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
            />
            <button
              className="reg-code-btn"
              disabled={countdown > 0}
              onClick={sendCode}
            >
              {countdown > 0 ? `${countdown}s` : '获取验证码'}
            </button>
          </div>

          <div className="reg-field">
            <User size={18} className="reg-field-icon" />
            <input
              className="reg-input"
              type="text"
              maxLength={20}
              placeholder="请输入昵称（选填）"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="reg-field">
            <Gift size={18} className="reg-field-icon" />
            <input
              className="reg-input"
              type="text"
              maxLength={20}
              placeholder="邀请码（选填）"
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value)}
            />
          </div>

          <button
            className="reg-submit btn-primary"
            disabled={loading}
            onClick={handleRegister}
          >
            {loading ? '注册中…' : '注 册'}
          </button>

          <div className="reg-hint">
            <ChevronRight size={12} />
            <span>演示验证码为 123456</span>
          </div>

          <button className="reg-to-login" onClick={() => navigate('/login')}>
            已有账号？去登录
          </button>
        </div>

        <p className="reg-terms">
          注册即表示同意 <span className="reg-terms-link">《会员服务协议》</span> 与{' '}
          <span className="reg-terms-link">《隐私政策》</span>
        </p>
      </div>

      <style>{`
        .register-page { background: var(--bg); }
        .reg-bg {
          position: fixed; inset: 0;
          background:
            radial-gradient(60% 40% at 50% 0%, rgba(29, 78, 216, 0.06) 0%, transparent 100%);
          z-index: 0;
        }
        .reg-content {
          position: relative; z-index: 1;
          padding: 40px 24px 20px;
          display: flex; flex-direction: column; align-items: center;
        }
        .reg-brand {
          text-align: center; margin-bottom: 20px;
        }
        .reg-brand-icon {
          width: 64px; height: 64px;
          border-radius: 20px;
          background: linear-gradient(135deg, #1d4ed8, #2563eb);
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 14px;
          color: #fff;
          box-shadow: 0 8px 24px rgba(29, 78, 216, 0.25);
        }
        .reg-brand-title {
          font-size: 22px; font-weight: 700; color: var(--ink);
          letter-spacing: -0.01em;
        }
        .reg-brand-sub {
          margin-top: 6px; font-size: 13px; color: var(--text-muted);
        }
        .reg-benefits {
          display: flex; gap: 12px; margin-bottom: 24px;
        }
        .reg-benefit {
          display: flex; align-items: center; gap: 4px;
          padding: 6px 12px;
          border-radius: 16px;
          background: var(--primary-soft);
          color: var(--primary);
          font-size: 12px; font-weight: 600;
        }
        .reg-card {
          width: 100%;
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          padding: 20px;
          box-shadow: 0 2px 12px rgba(0,0,0,0.04);
        }
        .reg-field {
          display: flex; align-items: center; gap: 8px;
          background: var(--bg);
          border: 1px solid var(--line);
          border-radius: 12px;
          padding: 0 12px;
          height: 48px;
          margin-bottom: 12px;
        }
        .reg-field-icon { color: var(--text-muted); flex-shrink: 0; }
        .reg-input {
          flex: 1; border: none; background: none; outline: none;
          font-size: 15px; color: var(--ink);
        }
        .reg-code-btn {
          flex-shrink: 0;
          padding: 6px 10px;
          border: 1px solid var(--primary);
          border-radius: 8px;
          background: none;
          color: var(--primary);
          font-size: 12px; font-weight: 600;
          cursor: pointer; white-space: nowrap;
        }
        .reg-code-btn:disabled {
          border-color: var(--line);
          color: var(--text-muted);
          cursor: not-allowed;
        }
        .reg-submit {
          width: 100%;
          height: 48px;
          border: none;
          border-radius: 12px;
          background: linear-gradient(135deg, #1d4ed8, #2563eb);
          color: #fff;
          font-size: 16px; font-weight: 700;
          cursor: pointer; transition: all .2s;
          margin-top: 4px;
        }
        .reg-submit:active { transform: scale(.98); }
        .reg-submit:disabled { opacity: 0.6; cursor: not-allowed; }
        .reg-hint {
          display: flex; align-items: center; gap: 4px; justify-content: center;
          margin-top: 12px;
          font-size: 12px; color: var(--text-muted);
        }
        .reg-to-login {
          display: block; width: 100%; text-align: center;
          margin-top: 10px;
          border: none; background: none;
          font-size: 13px; color: var(--primary);
          cursor: pointer;
        }
        .reg-terms {
          margin-top: 20px;
          font-size: 11px; color: var(--text-muted);
          text-align: center;
        }
        .reg-terms-link { color: var(--primary); }
      `}</style>
    </div>
  )
}
