import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Button, Toast } from 'antd-mobile'
import { Camera, Copy, Share2 } from 'lucide-react'

const API_BASE = 'http://localhost:8080'

interface MemberCodeData { memberCode: string; phone: string; memberUrl: string }
interface ReceiveLog {
  id: string; phone: string; actualReceiverPhone?: string; couponName: string;
  sourceType: string; referrerPhone?: string; receiveAt: string;
}

export default function MyMemberCode() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [codeData, setCodeData] = useState<MemberCodeData | null>(null)
  const [receives, setReceives] = useState<ReceiveLog[]>([])
  const [qrSvg, setQrSvg] = useState('')
  const [loading, setLoading] = useState(true)

  const codeFromUrl = searchParams.get('code')
  const savedPhone = localStorage.getItem('lw_member_phone') || '13900001234'

  useEffect(() => {
    loadMemberCode()
  }, [])

  async function loadMemberCode() {
    setLoading(true)
    try {
      let targetPhone = savedPhone
      // 如果 URL 里带了 code 参数（别人扫了我的码），那我的手机号是 MC_xxx 里提取的
      if (codeFromUrl && codeFromUrl.startsWith('MC_')) {
        targetPhone = codeFromUrl.replace('MC_', '')
      }

      const r = await fetch(`${API_BASE}/v1/member/code/${targetPhone}`)
      const j = await r.json()
      const data = j.data
      setCodeData(data)
      localStorage.setItem('lw_member_phone', targetPhone)

      // 生成 QR 码 SVG（用简单的方式——用 qrcode 库但如果 member-miniapp 没装，就展示纯文本码）
      await loadQR(data.memberCode)
      await loadReceives(data.phone)
    } catch (e: any) {
      Toast.show('加载失败：' + (e?.message || ''))
    } finally { setLoading(false) }
  }

  async function loadQR(text: string) {
    // 简单内嵌 QR 码生成器（用 21x21 的二维码逻辑可能太复杂）
    // 这里用 qrcode 库动态 import
    try {
      const QRCode = await import('qrcode')
      const svg = await QRCode.toString(text, { type: 'svg', width: 260 })
      setQrSvg(svg)
    } catch {
      // 如果 qrcode 没装，就显示占位
      setQrSvg('')
    }
  }

  async function loadReceives(phone: string) {
    try {
      const r = await fetch(`${API_BASE}/v1/member/receives/${phone}`)
      const j = await r.json()
      setReceives((j.data || []).slice(0, 10))
    } catch { /* ignore */ }
  }

  async function handleCopy() {
    if (!codeData) return
    try {
      await navigator.clipboard.writeText(codeData.memberUrl)
      Toast.show('链接已复制')
    } catch {
      Toast.show('请手动复制：' + codeData.memberUrl)
    }
  }

  function handleShare() {
    Toast.show('请截图分享给好友')
  }

  if (loading) {
    return (
      <div style={{ padding: 40, textAlign: 'center', color: '#64748b' }}>加载中...</div>
    )
  }

  if (!codeData) {
    return (
      <div style={{ padding: 40, textAlign: 'center', color: '#ef4444' }}>
        加载失败，请返回首页重试
        <Button onClick={() => navigate('/home')} style={{ marginTop: 16 }}>返回首页</Button>
      </div>
    )
  }

  return (
    <div className="my-member-code">
      <div className="code-card">
        <div className="code-header">
          <div className="header-title">我的专属会员码</div>
          <div className="header-badge">老带新推荐</div>
        </div>

        {/* QR 码展示 */}
        <div className="qr-wrap">
          {qrSvg ? (
            <div className="qr-svg" dangerouslySetInnerHTML={{ __html: qrSvg }} />
          ) : (
            <div className="qr-placeholder">
              <Camera size={48} color="#94a3b8" />
              <p>二维码加载中</p>
            </div>
          )}
        </div>

        <div className="code-text">
          <span className="code-label">专属码：</span>
          <span className="code-value">{codeData.memberCode}</span>
        </div>
        <div className="phone-text">
          <span>绑定手机号：{codeData.phone}</span>
        </div>

        <div className="tip-box">
          💡 让好友扫描此码领券，他们领到的券会归属到你名下<br />
          适合老带新、亲友推荐等场景
        </div>

        <div className="action-btns">
          <Button
            onClick={handleCopy}
            style={{ flex: 1 }}
          >
            <Copy size={16} style={{ marginRight: 4, verticalAlign: '-3px' }} /> 复制链接
          </Button>
          <Button
            onClick={handleShare}
            style={{ flex: 1 }}
            color="warning"
          >
            <Share2 size={16} style={{ marginRight: 4, verticalAlign: '-3px' }} /> 分享给好友
          </Button>
        </div>
      </div>

      {/* 领取记录 */}
      <div className="records-card">
        <div className="records-title">
          通过此码领取的记录
          <span className="records-count">共 {receives.length} 条</span>
        </div>
        {receives.length === 0 ? (
          <div className="empty-hint">暂无领取记录，分享给好友试试～</div>
        ) : (
          <div className="records-list">
            {receives.map(item => (
              <div key={item.id} className="record-item">
                <div className="record-left">
                  <div className="record-coupon">🎫 {item.couponName}</div>
                  <div className="record-phone">
                    {item.actualReceiverPhone || item.phone} 扫了你的码
                  </div>
                </div>
                <div className="record-right">
                  <div className="record-time">{item.receiveAt?.slice(5, 16)}</div>
                  <div className="record-source">
                    {item.sourceType === 'member_code' ? '推荐奖励' : '扫码领取'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .my-member-code {
          min-height: 100vh;
          background: linear-gradient(135deg, #fef3c7 0%, #fff7ed 60%, #f8fafc 100%);
          padding: 20px 16px 40px;
          font-family: -apple-system, 'PingFang SC', sans-serif;
        }
        .code-card {
          background: #fff;
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 8px 30px rgba(245,158,11,.12);
          text-align: center;
        }
        .code-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        .header-title { font-size: 16px; font-weight: 700; color: #1e293b; }
        .header-badge {
          background: linear-gradient(135deg, #f59e0b, #f97316);
          color: #fff;
          padding: 4px 10px;
          border-radius: 12px;
          font-size: 12px;
        }
        .qr-wrap {
          display: flex;
          justify-content: center;
          align-items: center;
          margin: 16px 0;
          padding: 16px;
          background: linear-gradient(135deg, #fff7ed, #fffbeb);
          border-radius: 12px;
        }
        .qr-svg svg { width: 200px; height: 200px; }
        .qr-placeholder { text-align: center; color: #94a3b8; padding: 20px; }
        .code-text {
          font-size: 18px;
          color: #475569;
          margin-top: 8px;
        }
        .code-label { color: #94a3b8; font-size: 13px; }
        .code-value {
          font-family: 'SF Mono', Consolas, monospace;
          font-weight: 700;
          color: #6366f1;
          letter-spacing: 1px;
        }
        .phone-text { font-size: 13px; color: #64748b; margin-top: 4px; }
        .tip-box {
          background: #fffbeb;
          border: 1px solid #fde68a;
          border-radius: 8px;
          padding: 12px;
          margin: 16px 0;
          font-size: 12px;
          color: #92400e;
          line-height: 1.7;
          text-align: left;
        }
        .action-btns { display: flex; gap: 10px; }

        .records-card {
          margin-top: 16px;
          background: #fff;
          border-radius: 16px;
          padding: 16px;
        }
        .records-title {
          font-size: 15px;
          font-weight: 700;
          color: #1e293b;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }
        .records-count { font-size: 12px; color: #94a3b8; font-weight: normal; }
        .empty-hint { padding: 30px; text-align: center; color: #94a3b8; font-size: 14px; }
        .record-item {
          display: flex;
          justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px solid #f1f5f9;
        }
        .record-item:last-child { border-bottom: none; }
        .record-coupon { font-size: 14px; color: #1e293b; font-weight: 500; }
        .record-phone { font-size: 12px; color: #64748b; margin-top: 4px; }
        .record-time { font-size: 12px; color: #94a3b8; }
        .record-source {
          font-size: 12px;
          color: #f59e0b;
          background: #fef3c7;
          padding: 2px 8px;
          border-radius: 10px;
          margin-top: 4px;
          text-align: right;
        }
      `}</style>
    </div>
  )
}
