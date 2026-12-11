import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Button, Toast } from 'antd-mobile'

const API_BASE = 'http://localhost:8080'

type ReceiveStatus = 'loading' | 'success' | 'invalid' | 'expired' | 'used' | 'already' | 'no_phone' | 'error'

interface ResultState {
  status: ReceiveStatus
  title: string
  desc: string
  couponName?: string
  token?: string
}

export default function ScanReceive() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [result, setResult] = useState<ResultState>({
    status: 'loading', title: '正在处理...', desc: '请稍候'
  })
  const [phone, setPhone] = useState('')
  const [showPhoneInput, setShowPhoneInput] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const token = searchParams.get('token') || searchParams.get('code')

  useEffect(() => {
    if (!token) {
      setResult({
        status: 'invalid', title: '二维码无效', desc: '链接缺少 token 参数'
      })
      return
    }
    checkTokenAndReceive()
  }, [token])

  async function checkTokenAndReceive() {
    setIsLoading(true)
    setResult({ status: 'loading', title: '正在处理...', desc: '请稍候' })
    try {
      const statusRes = await fetch(`${API_BASE}/v1/qrcode/${encodeURIComponent(token!)}/status`)
      const statusJson = await statusRes.json()
      const st = statusJson.data?.status

      if (st === 'expired') {
        setResult({ status: 'expired', title: '二维码已失效', desc: '此二维码已过期（30秒自动刷新），请让商家展示最新二维码' }); return
      }
      if (st === 'used') {
        setResult({ status: 'used', title: '该二维码已被他人领取', desc: '转发无效，请在现场重新扫码' }); return
      }
      if (st !== 'valid') {
        setResult({ status: 'invalid', title: '二维码无效', desc: '二维码不存在或格式错误' }); return
      }

      const savedPhone = localStorage.getItem('lw_member_phone')
      if (!savedPhone) {
        setShowPhoneInput(true)
        setResult({ status: 'no_phone', title: '请输入手机号领券', desc: '首次使用需要验证手机号，领券后会自动保存' })
        return
      }

      await doReceive(savedPhone)
    } catch (e: any) {
      setResult({ status: 'error', title: '网络异常', desc: e?.message || '请检查网络后重试' })
    } finally { setIsLoading(false) }
  }

  async function doReceive(phoneToUse: string) {
    setIsLoading(true)
    setResult({ status: 'loading', title: '正在领券...', desc: '请稍候' })
    try {
      const r = await fetch(`${API_BASE}/v1/coupon/receive`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, phone: phoneToUse }),
      })
      const j = await r.json()
      const data = j.data

      if (data?.ok) {
        localStorage.setItem('lw_member_phone', phoneToUse)
        const firstCoupon = data.results?.[0]?.couponName || '活动优惠券'
        setResult({
          status: 'success',
          title: '🎉 领券成功！',
          desc: `恭喜获得 ${firstCoupon}${data.receiveCount > 1 ? ` 等 ${data.receiveCount} 张券` : ''}`,
          couponName: firstCoupon,
          token: token!,
        })
        Toast.show('领券成功！')
      } else {
        switch (data?.code) {
          case 'TOKEN_INVALID': setResult({ status: 'invalid', title: '二维码无效', desc: data.message }); break
          case 'TOKEN_EXPIRED': setResult({ status: 'expired', title: '二维码已失效', desc: data.message }); break
          case 'TOKEN_USED': setResult({ status: 'used', title: '该二维码已被他人领取', desc: data.message }); break
          case 'ALREADY_RECEIVED': setResult({ status: 'already', title: '您已领过此券', desc: data.message }); break
          default: setResult({ status: 'error', title: '领券失败', desc: data?.message || '未知错误' })
        }
      }
    } catch (e: any) {
      setResult({ status: 'error', title: '网络异常', desc: e?.message || '请检查网络后重试' })
    } finally { setIsLoading(false) }
  }

  function handlePhoneSubmit() {
    const clean = phone.replace(/\D/g, '')
    if (!/^1\d{10}$/.test(clean)) { Toast.show('请输入正确的手机号'); return }
    doReceive(clean)
  }

  function renderResult() {
    const iconMap: Record<ReceiveStatus, { emoji: string; color: string }> = {
      loading: { emoji: '⏳', color: '#6366f1' },
      success: { emoji: '🎉', color: '#10b981' },
      invalid: { emoji: '❌', color: '#ef4444' },
      expired: { emoji: '⏰', color: '#f59e0b' },
      used: { emoji: '🔒', color: '#ef4444' },
      already: { emoji: 'ℹ️', color: '#f59e0b' },
      no_phone: { emoji: '📱', color: '#6366f1' },
      error: { emoji: '⚠️', color: '#ef4444' },
    }
    const { emoji, color } = iconMap[result.status]

    return (
      <div className="scan-receive">
        <div className="result-card">
          <div className="big-emoji">{emoji}</div>
          <h1 className="result-title" style={{ color }}>{result.title}</h1>
          <p className="result-desc">{result.desc}</p>

          {result.status === 'success' && result.couponName && (
            <div className="coupon-preview">
              <div className="coupon-badge">🎫 {result.couponName}</div>
              <div className="coupon-hint">券已放入「我的卡券」，可在小程序内查看使用</div>
            </div>
          )}

          {result.status === 'no_phone' && showPhoneInput && (
            <div className="phone-input-wrap">
              <input
                type="tel"
                placeholder="请输入您的手机号"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                maxLength={11}
                className="phone-input"
              />
              <Button className="primary-btn" block onClick={handlePhoneSubmit} loading={isLoading}>
                验证并领券
              </Button>
            </div>
          )}

          <div className="action-btns">
            <Button className="primary-btn" block onClick={() => navigate('/coupons')}>
              查看我的卡券
            </Button>
            <Button className="ghost-btn" block onClick={() => navigate('/home')} style={{ marginTop: 10 }}>
              返回首页
            </Button>
          </div>
        </div>

        <div className="footer-tip">活动主办方：泓盈商管运营系统 · 领券后请在有效期内使用</div>

        <style>{`
          .scan-receive { min-height: 100vh; background: linear-gradient(135deg,#f5f3ff 0%,#f8fafc 100%); display:flex; flex-direction:column; align-items:center; padding:40px 20px; font-family:-apple-system,'PingFang SC','Helvetica Neue',sans-serif; }
          .result-card { width:100%; max-width:360px; background:#fff; border-radius:16px; padding:36px 24px; box-shadow:0 8px 30px rgba(99,102,241,.12); text-align:center; }
          .big-emoji { font-size:64px; margin-bottom:16px; }
          .result-title { font-size:22px; font-weight:700; margin:0 0 12px; }
          .result-desc { font-size:14px; color:#64748b; line-height:1.6; margin:0 0 20px; }
          .coupon-preview { background:linear-gradient(135deg,#fef3c7,#fef9c3); border:1px solid #fde68a; border-radius:10px; padding:16px; margin-bottom:20px; }
          .coupon-badge { font-size:16px; font-weight:700; color:#78350f; }
          .coupon-hint { font-size:12px; color:#92400e; margin-top:6px; }
          .phone-input-wrap { margin-bottom:16px; }
          .phone-input { width:100%; padding:12px 14px; border:1px solid #e2e8f0; border-radius:8px; font-size:16px; margin-bottom:12px; box-sizing:border-box; outline:none; }
          .phone-input:focus { border-color:#6366f1; }
          .action-btns { margin-top:16px; }
          .footer-tip { margin-top:24px; font-size:12px; color:#94a3b8; }
          .primary-btn.am-button { --border-color:#6366f1; --background-color:#6366f1; --text-color:#fff; }
          .ghost-btn.am-button { --border-color:#e2e8f0; --background-color:#fff; --text-color:#64748b; }
        `}</style>
      </div>
    )
  }

  return renderResult()
}
