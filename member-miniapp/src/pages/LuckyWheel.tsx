/**
 * LuckyWheel 积分大转盘
 *
 * 数据源（与 PC 后台 LuckyWheel.vue 同源）：
 *   localStorage['lucky_wheel_config']         活动配置（开关/消耗积分/每日限次/说明）
 *   localStorage['lucky_wheel_config_prizes']  8格奖品（名称/类型/概率/库存）
 *   localStorage['lucky_wheel_records']        抽奖记录（追加写入，后台可见）
 *
 * 纯静态 COS 托管演示原型：无配置时走内置默认值，不调用任何服务端接口。
 */
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Coins, Trophy, Ticket, Gift, X } from 'lucide-react'
import { Toast } from 'antd-mobile'

interface Prize { name: string; type: string; value: string; rate: number; stock: number; enabled: boolean }
interface WheelConfig { enabled: boolean; name: string; costPoints: number; dailyLimit: number; remark: string; dateRange?: string[] | null }
interface WheelRecord { prizeName: string; prizeType: string; time: string; memberName?: string; phone?: string; level?: string; cost?: number; status?: string }

const COLORS = ['#fef3c7', '#ffffff', '#fde68a', '#ffffff', '#fef3c7', '#ffffff', '#fde68a', '#ffffff']
const SECTOR_ICON: Record<string, JSX.Element> = {
  coupon: <Ticket size={14} />,
  points: <Coins size={14} />,
  goods: <Gift size={14} />,
  none: <X size={14} />,
}

const DEFAULT_CONFIG: WheelConfig = {
  enabled: true, name: '积分大转盘·幸运一夏', costPoints: 100, dailyLimit: 3,
  remark: '每消耗100积分抽奖1次，奖品数量有限抽完即止',
}
const DEFAULT_PRIZES: Prize[] = [
  { name: '5元无门槛券', type: 'coupon', value: '5元', rate: 20, stock: 500, enabled: true },
  { name: '100积分',     type: 'points', value: '100', rate: 18, stock: 999, enabled: true },
  { name: '满100减20券', type: 'coupon', value: '满100减20', rate: 12, stock: 200, enabled: true },
  { name: '50积分',      type: 'points', value: '50',  rate: 15, stock: 999, enabled: true },
  { name: '停车2小时券', type: 'coupon', value: '2小时', rate: 10, stock: 300, enabled: true },
  { name: '精美保温杯',  type: 'goods',  value: '兑换码', rate: 3, stock: 50, enabled: true },
  { name: '20积分',      type: 'points', value: '20',   rate: 15, stock: 999, enabled: true },
  { name: '谢谢参与',    type: 'none',   value: '-',    rate: 7,  stock: 999, enabled: true },
]

export default function LuckyWheel() {
  const navigate = useNavigate()
  const [config, setConfig] = useState<WheelConfig>(DEFAULT_CONFIG)
  const [prizes, setPrizes] = useState<Prize[]>(DEFAULT_PRIZES)
  const [myPoints, setMyPoints] = useState(3280)
  const [todayCount, setTodayCount] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [result, setResult] = useState<Prize | null>(null)
  const [myRecords, setMyRecords] = useState<WheelRecord[]>([])
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    try {
      const c = localStorage.getItem('lucky_wheel_config')
      if (c) setConfig({ ...DEFAULT_CONFIG, ...JSON.parse(c) })
      const p = localStorage.getItem('lucky_wheel_config_prizes')
      if (p) setPrizes(JSON.parse(p))
      const pt = localStorage.getItem('lw_member_points')
      if (pt) setMyPoints(Number(pt) || 3280)
      const tc = localStorage.getItem('lw_wheel_today_count')
      if (tc) setTodayCount(Number(tc) || 0)
    } catch { /* 默认值兜底 */ }
    return () => { if (timerRef.current) clearTimeout(timerRef.current) }
  }, [])

  const activePrizes = prizes.filter(p => p.enabled)
  const canPlay = config.enabled && myPoints >= config.costPoints && todayCount < config.dailyLimit && !spinning

  /** 按概率抽取奖品索引 */
  function drawIndex(): number {
    const total = activePrizes.reduce((s, p) => s + p.rate, 0) || 1
    let r = Math.random() * total
    for (let i = 0; i < activePrizes.length; i++) {
      r -= activePrizes[i].rate
      if (r <= 0) return prizes.indexOf(activePrizes[i])
    }
    return prizes.indexOf(activePrizes[0])
  }

  function handleSpin() {
    if (spinning) return
    if (!config.enabled) { Toast.show({ content: '活动已关闭' }); return }
    if (todayCount >= config.dailyLimit) { Toast.show({ content: `今日 ${config.dailyLimit} 次已用完，明天再来~` }); return }
    if (myPoints < config.costPoints) { Toast.show({ content: `积分不足，还差 ${config.costPoints - myPoints} 分` }); return }

    const idx = drawIndex()
    const prize = prizes[idx]
    const seg = 360 / prizes.length
    // 指针朝上（12点）：扇区 idx 中心初始在 idx*seg + seg/2 度方向，旋转 (360 - idx*seg - seg/2) 后中心对准顶部
    const target = 360 * 5 + (360 - idx * seg - seg / 2)
    setSpinning(true)
    setResult(null)
    setRotation(prev => prev + target - (prev % 360))

    timerRef.current = setTimeout(() => {
      setSpinning(false)
      setResult(prize)
      // 积分结算：扣消耗 + 积分类奖品立即入账，用当前 state 最新值统一算一次，避免旧闭包覆盖
      const afterCost = Math.max(0, myPoints - config.costPoints)
      const finalPoints = prize.type === 'points' ? afterCost + (Number(prize.value) || 0) : afterCost
      setMyPoints(finalPoints)
      setTodayCount(c => c + 1)
      // 持久化：扣积分 + 次数 + 中奖记录（后台记录表同源可见）
      try {
        localStorage.setItem('lw_member_points', String(finalPoints))
        localStorage.setItem('lw_wheel_today_count', String(todayCount + 1))
        const rec: WheelRecord = {
          memberName: '当前会员', phone: '138****6621', level: '金卡',
          prizeName: prize.name, prizeType: prize.type,
          cost: config.costPoints, time: new Date().toLocaleString('zh-CN'), status: '待发放',
        }
        const list: WheelRecord[] = JSON.parse(localStorage.getItem('lucky_wheel_records') || '[]')
        list.unshift(rec)
        localStorage.setItem('lucky_wheel_records', JSON.stringify(list))
        setMyRecords(list.filter(r => r.memberName === '当前会员').slice(0, 10))
      } catch { /* ignore */ }
    }, 4200)
  }

  // 转盘扇区 conic-gradient
  const seg = 360 / prizes.length
  const gradient = prizes.map((_, i) => `${COLORS[i % COLORS.length]} ${i * seg}deg ${(i + 1) * seg}deg`).join(', ')

  return (
    <div className="page wheel-page">
      <header className="wheel-shell">
        <button className="wheel-back" onClick={() => navigate(-1)} aria-label="返回"><ChevronLeft size={22} /></button>
        <div className="wheel-shell-title">积分大转盘</div>
        <div className="wheel-shell-spacer" />
      </header>

      <div className="wheel-banner">
        <div className="wheel-banner-title">{config.name}</div>
        <div className="wheel-banner-balance">
          <Coins size={14} /> 我的积分 <b>{myPoints.toLocaleString()}</b>
        </div>
      </div>

      {/* 转盘 */}
      <div className="wheel-wrap">
        <div className="wheel-lights">
          {Array.from({ length: 12 }).map((_, i) => <span key={i} className={`wheel-light ${i % 2 === 0 ? 'on' : ''}`} />)}
        </div>
        <div className="wheel-disc" style={{
          transform: `rotate(${rotation}deg)`,
          background: `conic-gradient(${gradient})`,
          transition: spinning ? 'transform 4s cubic-bezier(0.25, 0.1, 0.1, 1)' : 'none',
        }}>
          {prizes.map((p, i) => (
            <div key={i} className="wheel-sector" style={{ transform: `rotate(${i * seg + seg / 2}deg)` }}>
              <div className="wheel-sector-inner">
                <span className="wheel-sector-icon">{SECTOR_ICON[p.type] || <Gift size={14} />}</span>
                <span className="wheel-sector-name">{p.type === 'points' ? `${p.value}积分` : p.name}</span>
              </div>
            </div>
          ))}
        </div>
        <button className={`wheel-btn ${spinning ? 'spinning' : ''}`} onClick={handleSpin} disabled={!canPlay}>
          {spinning ? '转动中…' : <>{config.costPoints}<br /><span style={{ fontSize: 10 }}>积分/次</span></>}
        </button>
      </div>

      <div className="wheel-meta">
        <span>今日剩余 <b>{Math.max(0, config.dailyLimit - todayCount)}</b> 次</span>
        <span>·</span>
        <span>每日限抽 {config.dailyLimit} 次</span>
      </div>
      <p className="wheel-remark">{config.remark}</p>

      {/* 我的中奖记录 */}
      {myRecords.length > 0 && (
        <section className="card wheel-records">
          <div className="wheel-records-head"><Trophy size={14} /> 我的中奖记录</div>
          {myRecords.map((r, i) => (
            <div key={i} className="wheel-record-row">
              <span className="wheel-record-name">{r.prizeType === 'none' ? '谢谢参与' : r.prizeName}</span>
              <span className="wheel-record-time">{r.time}</span>
            </div>
          ))}
        </section>
      )}

      {/* 中奖结果弹窗 */}
      {result && (
        <div className="wheel-mask" onClick={() => setResult(null)}>
          <div className="wheel-result" onClick={e => e.stopPropagation()}>
            <div className="wheel-result-glow" />
            <div className="wheel-result-icon">{SECTOR_ICON[result.type] || <Trophy size={32} />}</div>
            <div className="wheel-result-title">{result.type === 'none' ? '很遗憾~' : '🎉 恭喜中奖！'}</div>
            <div className="wheel-result-prize">{result.type === 'none' ? '谢谢参与，再来一次' : result.name}</div>
            <button className="wheel-result-btn" onClick={() => setResult(null)}>
              {result.type === 'none' ? '再来一次' : '开心收下'}
            </button>
          </div>
        </div>
      )}

      <style>{`
        .wheel-page { padding-top: 0; padding-bottom: 24px; background: linear-gradient(180deg, #fef3c7 0%, #fff7ed 40%, var(--bg) 100%); }
        .wheel-shell { display: flex; align-items: center; height: 44px; padding: 0 12px; background: transparent; }
        .wheel-back { width: 32px; height: 32px; border: none; background: rgba(255,255,255,.7); display: flex; align-items: center; justify-content: center; color: #92400e; cursor: pointer; border-radius: 50%; }
        .wheel-shell-title { flex: 1; text-align: center; font-size: 16px; font-weight: 700; color: #92400e; }
        .wheel-shell-spacer { width: 32px; }
        .wheel-banner { text-align: center; padding: 16px 20px 4px; }
        .wheel-banner-title { font-size: 22px; font-weight: 800; color: #92400e; letter-spacing: 1px; text-shadow: 0 2px 8px rgba(245,158,11,.3); }
        .wheel-banner-balance { display: inline-flex; align-items: center; gap: 4px; margin-top: 8px; padding: 5px 14px; background: rgba(255,255,255,.75); border-radius: 999px; font-size: 12px; color: #a16207; }
        .wheel-banner-balance b { color: #f59e0b; font-size: 14px; }
        .wheel-wrap { position: relative; width: 300px; height: 300px; margin: 20px auto 0; }
        .wheel-lights { position: absolute; inset: -6px; }
        .wheel-light { position: absolute; width: 10px; height: 10px; border-radius: 50%; background: #fde68a; top: 50%; left: 50%; }
        .wheel-light.on { background: #f59e0b; box-shadow: 0 0 8px #fbbf24; }
        .wheel-light:nth-child(1) { transform: rotate(0deg) translate(-150px); } .wheel-light:nth-child(2) { transform: rotate(30deg) translate(-150px); }
        .wheel-light:nth-child(3) { transform: rotate(60deg) translate(-150px); } .wheel-light:nth-child(4) { transform: rotate(90deg) translate(-150px); }
        .wheel-light:nth-child(5) { transform: rotate(120deg) translate(-150px); } .wheel-light:nth-child(6) { transform: rotate(150deg) translate(-150px); }
        .wheel-light:nth-child(7) { transform: rotate(180deg) translate(-150px); } .wheel-light:nth-child(8) { transform: rotate(210deg) translate(-150px); }
        .wheel-light:nth-child(9) { transform: rotate(240deg) translate(-150px); } .wheel-light:nth-child(10) { transform: rotate(270deg) translate(-150px); }
        .wheel-light:nth-child(11) { transform: rotate(300deg) translate(-150px); } .wheel-light:nth-child(12) { transform: rotate(330deg) translate(-150px); }
        .wheel-disc { width: 100%; height: 100%; border-radius: 50%; border: 8px solid #f59e0b; box-shadow: 0 8px 30px rgba(245,158,11,.35), inset 0 0 0 4px #fff7ed; position: relative; }
        .wheel-sector { position: absolute; top: 50%; left: 50%; width: 0; height: 0; }
        .wheel-sector-inner { position: absolute; bottom: 12px; left: 0; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 2px; width: 70px; }
        .wheel-sector-icon { color: #b45309; }
        .wheel-sector-name { font-size: 10px; font-weight: 700; color: #92400e; text-align: center; line-height: 1.2; }
        .wheel-btn { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 84px; height: 84px; border-radius: 50%; border: 4px solid #fff7ed; background: linear-gradient(135deg, #f59e0b, #ef4444); color: #fff; font-size: 18px; font-weight: 800; cursor: pointer; box-shadow: 0 4px 16px rgba(239,68,68,.4); transition: transform .2s; line-height: 1.15; }
        .wheel-btn:active { transform: translate(-50%, -50%) scale(0.96); }
        .wheel-btn:disabled { filter: grayscale(.5); cursor: not-allowed; }
        .wheel-btn.spinning { filter: brightness(.92); }
        .wheel-meta { display: flex; justify-content: center; gap: 8px; margin-top: 18px; font-size: 12px; color: #a16207; }
        .wheel-remark { text-align: center; font-size: 11px; color: #b8a06a; padding: 4px 20px 0; }
        .wheel-records { margin: 16px 12px 0; padding: 0 14px 8px; border-radius: var(--radius-lg); }
        .wheel-records-head { display: flex; align-items: center; gap: 6px; padding: 14px 0 8px; font-size: 14px; font-weight: 700; color: #b45309; }
        .wheel-record-row { display: flex; justify-content: space-between; padding: 9px 0; border-bottom: 1px dashed #f1f5f9; font-size: 12px; }
        .wheel-record-row:last-child { border-bottom: none; }
        .wheel-record-name { color: #b45309; font-weight: 600; }
        .wheel-record-time { color: var(--text-muted); }
        .wheel-mask { position: fixed; inset: 0; background: rgba(15,23,42,.55); backdrop-filter: blur(2px); display: flex; align-items: center; justify-content: center; z-index: 100; animation: wheelFadeIn .2s ease-out; }
        @keyframes wheelFadeIn { from { opacity: 0; } to { opacity: 1; } }
        .wheel-result { position: relative; width: 280px; padding: 28px 20px 24px; background: linear-gradient(160deg, #fffbeb, #fef3c7); border-radius: 20px; text-align: center; overflow: hidden; animation: wheelPop .3s cubic-bezier(.34,1.56,.64,1); }
        @keyframes wheelPop { from { transform: scale(.7); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        .wheel-result-glow { position: absolute; top: -40px; right: -40px; width: 120px; height: 120px; border-radius: 50%; background: radial-gradient(circle, rgba(245,158,11,.35), transparent 70%); }
        .wheel-result-icon { color: #f59e0b; margin-bottom: 10px; }
        .wheel-result-title { font-size: 18px; font-weight: 800; color: #92400e; }
        .wheel-result-prize { margin-top: 8px; font-size: 15px; font-weight: 700; color: #b45309; }
        .wheel-result-btn { margin-top: 18px; width: 100%; padding: 11px; border: none; border-radius: 12px; background: linear-gradient(135deg, #f59e0b, #ef4444); color: #fff; font-size: 15px; font-weight: 700; cursor: pointer; }
        .wheel-result-btn:active { transform: scale(.98); }
      `}</style>
    </div>
  )
}
