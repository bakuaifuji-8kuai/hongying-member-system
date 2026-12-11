import { useState, useEffect } from 'react'
import { CalendarCheck, Coins, Flame, CheckCircle2, ChevronLeft, Undo2, Gift } from 'lucide-react'
import { Toast } from 'antd-mobile'
import request from '../services/request'

/** 签到奖励规则（与后台 SignGift.vue 同源：localStorage['checkin_rules']） */
interface CheckinRules {
  basePoints: number
  day3Bonus: number
  day7Bonus: number
  day15Bonus: number
  monthFullBonus: number
  makeupCost: number
  makeupLimit: number
}
const DEFAULT_RULES: CheckinRules = {
  basePoints: 20, day3Bonus: 30, day7Bonus: 100, day15Bonus: 300,
  monthFullBonus: 500, makeupCost: 50, makeupLimit: 3,
}

function loadRules(): CheckinRules {
  try {
    const raw = localStorage.getItem('checkin_rules')
    if (raw) return { ...DEFAULT_RULES, ...JSON.parse(raw) }
  } catch { /* 默认 */ }
  return DEFAULT_RULES
}

interface CheckinData {
  checkedToday: boolean
  continuousDays: number
  totalDays: number
  todayPoints: number
  monthCheckedDays: number
  makeupUsed: number
  rewards: { day: number; points: number; claimed: boolean }[]
  monthCalendar: { date: string; checked: boolean }[]
}

export default function Checkin() {
  const [data, setData] = useState<CheckinData | null>(null)
  const [loading, setLoading] = useState(false)
  const [rules, setRules] = useState<CheckinRules>(loadRules())

  useEffect(() => {
    setRules(loadRules())
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'checkin_rules') setRules(loadRules())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  /** 生成阶梯奖励节点（连续 3/7/15 天 + 每日基础） */
  function buildLadder(): { day: number; points: number; claimed: boolean }[] {
    const cont = data?.continuousDays ?? 0
    const ladderDay = (day: number) =>
      day === 1 ? rules.basePoints : day === 3 ? rules.day3Bonus : day === 7 ? rules.day7Bonus : rules.day15Bonus
    return [1, 3, 7, 15].map(day => ({
      day,
      points: ladderDay(day),
      claimed: cont >= day,
    }))
  }

  async function fetchData() {
    try {
      const d = await request.get<unknown, CheckinData>('/capp/checkin')
      setData(d)
    } catch {
      // 纯静态 COS 托管无真后端：本地生成演示数据（签到状态持久化在 localStorage）
      setData(buildLocalData())
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  async function handleCheckin() {
    if (data?.checkedToday || loading) return
    setLoading(true)
    try {
      const res = await request.post<unknown, { points: number; message: string }>('/capp/checkin')
      Toast.show({ content: res.message, icon: 'success' })
      fetchData()
    } catch {
      // 纯静态 COS 托管无真后端：本地签到（写 localStorage，跨刷新持久）
      const today = new Date().toISOString().slice(0, 10)
      try {
        const checked: string[] = JSON.parse(localStorage.getItem('hw_checkin_days') || '[]')
        if (!checked.includes(today)) checked.push(today)
        localStorage.setItem('hw_checkin_days', JSON.stringify(checked))
      } catch { /* ignore */ }
      Toast.show({ content: `签到成功 +${rules.basePoints} 积分`, icon: 'success' })
      setData(buildLocalData())
    } finally {
      setLoading(false)
    }
  }

  /** 补签：花积分补一个断签日（受每月上限约束） */
  function handleMakeup(date: string) {
    const used = data?.makeupUsed ?? 0
    if (used >= rules.makeupLimit) { Toast.show({ content: `本月补签已达上限 ${rules.makeupLimit} 次` }); return }
    Toast.show({
      content: `花 ${rules.makeupCost} 积分补签 ${date.slice(5)}？`,
      afterClose: () => {
        try {
          const pts = Number(localStorage.getItem('lw_member_points') || '3280')
          if (pts < rules.makeupCost) { Toast.show({ content: '积分不足' }); return }
          localStorage.setItem('lw_member_points', String(pts - rules.makeupCost))
          const makeup: string[] = JSON.parse(localStorage.getItem('hw_checkin_makeup') || '[]')
          makeup.push(date)
          localStorage.setItem('hw_checkin_makeup', JSON.stringify(makeup))
          Toast.show({ content: '补签成功！', icon: 'success' })
          setData(buildLocalData())
        } catch { /* ignore */ }
      },
      action: '确定补签',
    })
  }

  /** 本地演示数据（无后端兜底）：从 localStorage 签到记录生成日历与连续天数 */
  function buildLocalData(): CheckinData {
    const today = new Date()
    const todayStr = today.toISOString().slice(0, 10)
    let checkedDays: string[] = []
    let makeupDays: string[] = []
    try {
      checkedDays = JSON.parse(localStorage.getItem('hw_checkin_days') || '[]')
      makeupDays = JSON.parse(localStorage.getItem('hw_checkin_makeup') || '[]')
    } catch { /* ignore */ }
    if (!checkedDays.includes(todayStr)) checkedDays = checkedDays
    const ym = todayStr.slice(0, 7)
    // 连续天数：从今天往前数连续签到日（含补签）
    const allSet = new Set([...checkedDays, ...makeupDays])
    let cont = 0
    const cursor = new Date(today)
    if (!allSet.has(todayStr)) cursor.setDate(cursor.getDate() - 1)
    while (allSet.has(cursor.toISOString().slice(0, 10))) {
      cont++
      cursor.setDate(cursor.getDate() - 1)
    }
    const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate()
    const monthCalendar: { date: string; checked: boolean }[] = []
    for (let d = 1; d <= daysInMonth; d++) {
      const ds = `${ym}-${String(d).padStart(2, '0')}`
      monthCalendar.push({ date: ds, checked: allSet.has(ds) })
    }
    const monthCheckedDays = monthCalendar.filter(c => c.checked).length
    return {
      checkedToday: allSet.has(todayStr),
      continuousDays: cont,
      totalDays: checkedDays.length,
      todayPoints: rules.basePoints,
      monthCheckedDays,
      makeupUsed: makeupDays.length,
      rewards: [],
      monthCalendar,
    }
  }

  const today = new Date()
  const monthStr = `${today.getFullYear()}年${today.getMonth() + 1}月`

  return (
    <div className="page checkin-page">
      {/* Header */}
      <header className="checkin-header">
        <div className="checkin-header-glow" />
        <div className="checkin-header-top">
          <div className="checkin-coin-icon">
            <CalendarCheck size={26} />
          </div>
          <span className="checkin-header-label">每日签到</span>
        </div>
        <div className="checkin-stats">
          <div className="checkin-stat">
            <Flame size={16} />
            <span className="checkin-stat-val">{data?.continuousDays ?? 0}</span>
            <span className="checkin-stat-lbl">连续签到</span>
          </div>
          <div className="checkin-stat-divider" />
          <div className="checkin-stat">
            <CheckCircle2 size={16} />
            <span className="checkin-stat-val">{data?.totalDays ?? 0}</span>
            <span className="checkin-stat-lbl">累计签到</span>
          </div>
        </div>
        <button
          className={`checkin-btn ${data?.checkedToday ? 'checked' : ''}`}
          disabled={data?.checkedToday || loading}
          onClick={handleCheckin}
        >
          {data?.checkedToday ? '今日已签到' : loading ? '签到中…' : `立即签到 +${rules.basePoints} 积分`}
        </button>
      </header>

      {/* 月满勤进度 */}
      <section className="section card checkin-full">
        <div className="checkin-full-row">
          <span className="checkin-full-label"><Gift size={13} /> 月满勤奖励</span>
          <span className="checkin-full-val">{rules.monthFullBonus} 积分</span>
        </div>
        <div className="checkin-full-bar">
          <div className="checkin-full-fill" style={{ width: `${Math.min(100, ((data?.monthCheckedDays ?? 0) / new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate()) * 100)}%` }} />
        </div>
        <div className="checkin-full-desc">本月已签 {data?.monthCheckedDays ?? 0} 天 / 共 {new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate()} 天 · 补签 {rules.makeupCost} 积分/次（本月已用 {data?.makeupUsed ?? 0}/{rules.makeupLimit}）</div>
      </section>

      {/* 阶梯奖励 */}
      <section className="section card checkin-rewards">
        <div className="section-head" style={{ padding: '16px 16px 10px' }}>
          <div className="section-title">
            <span className="accent-bar" />
            <span>连续签到阶梯奖励</span>
          </div>
        </div>
        <div className="checkin-week">
          {buildLadder().map((r) => (
            <div key={r.day} className={`checkin-day ${r.claimed ? 'claimed' : ''}`}>
              <div className="checkin-day-circle">
                {r.claimed ? (
                  <CheckCircle2 size={18} />
                ) : (
                  <span className="checkin-day-num">{r.day}</span>
                )}
              </div>
              <span className="checkin-day-pts">
                <Coins size={10} />
                +{r.points}
              </span>
              <span className="checkin-day-label">{r.day === 1 ? '每日' : `连${r.day}天`}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Calendar */}
      <section className="section card checkin-calendar">
        <div className="section-head" style={{ padding: '16px 16px 10px' }}>
          <div className="section-title">
            <span className="accent-bar" />
            <span>{monthStr}签到日历</span>
          </div>
        </div>
        <div className="checkin-cal-grid">
          {(data?.monthCalendar || []).map((c) => {
            const day = c.date.split('-')[2]
            const isPast = c.date < new Date().toISOString().slice(0, 10)
            return (
              <div key={c.date} className={`checkin-cal-cell ${c.checked ? 'checked' : ''}`}>
                <span className="checkin-cal-day">{day}</span>
                {c.checked ? <CheckCircle2 size={12} className="checkin-cal-mark" /> : (isPast && (
                  <button className="checkin-cal-makeup" onClick={() => handleMakeup(c.date)}>
                    <Undo2 size={9} /> 补
                  </button>
                ))}
              </div>
            )
          })}
        </div>
      </section>

      <p className="checkin-tip">
        <ChevronLeft size={12} />
        每日签到 +{rules.basePoints} 积分，连续3天 +{rules.day3Bonus} / 连续7天 +{rules.day7Bonus} / 连续15天 +{rules.day15Bonus}，中断可用补签卡续上
      </p>

      <style>{`
        .checkin-header {
          position: relative;
          margin: 4px 0 0;
          padding: 28px 20px 24px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 55%, #3b82f6 100%);
          text-align: center;
        }
        .checkin-header-glow {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(100% 80% at 100% 0%, rgba(201, 168, 106, 0.2) 0%, transparent 55%),
            radial-gradient(80% 60% at 0% 100%, rgba(255, 255, 255, 0.08) 0%, transparent 55%);
        }
        .checkin-header-top {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }
        .checkin-coin-icon {
          width: 56px; height: 56px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.18);
          backdrop-filter: blur(10px);
          display: flex; align-items: center; justify-content: center;
          color: #fff;
        }
        .checkin-header-label {
          color: #fff; font-size: 16px; font-weight: 600;
        }
        .checkin-stats {
          position: relative;
          display: flex; align-items: center; justify-content: center;
          gap: 20px; margin-top: 20px;
        }
        .checkin-stat {
          display: flex; flex-direction: column; align-items: center; gap: 2px;
          color: #fff;
        }
        .checkin-stat-val { font-size: 24px; font-weight: 700; }
        .checkin-stat-lbl { font-size: 11px; opacity: 0.8; }
        .checkin-stat-divider {
          width: 1px; height: 32px;
          background: rgba(255, 255, 255, 0.2);
        }
        .checkin-btn {
          position: relative;
          margin-top: 20px;
          width: 100%;
          padding: 13px;
          border: none;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.95);
          color: #1d4ed8;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          transition: all .2s;
        }
        .checkin-btn:active { transform: scale(.98); }
        .checkin-btn.checked {
          background: rgba(255, 255, 255, 0.2);
          color: rgba(255, 255, 255, 0.7);
        }
        .checkin-btn:disabled { cursor: not-allowed; }
        .checkin-week {
          display: flex; justify-content: space-between;
          padding: 4px 12px 16px;
          gap: 6px;
        }
        .checkin-day {
          display: flex; flex-direction: column; align-items: center; gap: 4px;
          flex: 1;
        }
        .checkin-day-circle {
          width: 40px; height: 40px;
          border-radius: 50%;
          background: var(--bg);
          border: 2px solid var(--line);
          display: flex; align-items: center; justify-content: center;
          color: var(--text-muted);
        }
        .checkin-day.claimed .checkin-day-circle {
          background: var(--success-soft);
          border-color: var(--success);
          color: var(--success);
        }
        .checkin-day-num { font-size: 14px; font-weight: 600; }
        .checkin-day-pts {
          display: flex; align-items: center; gap: 2px;
          font-size: 11px; color: var(--accent-deep); font-weight: 600;
        }
        .checkin-day-label { font-size: 10px; color: var(--text-muted); }
        .checkin-cal-grid {
          display: grid; grid-template-columns: repeat(7, 1fr);
          gap: 6px; padding: 4px 12px 16px;
        }
        .checkin-cal-cell {
          aspect-ratio: 1;
          border-radius: 8px;
          background: var(--bg);
          border: 1px solid var(--line-soft);
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          gap: 2px; position: relative;
        }
        .checkin-cal-cell.checked {
          background: var(--primary-soft);
          border-color: var(--primary);
        }
        .checkin-cal-day { font-size: 13px; font-weight: 600; color: var(--ink); }
        .checkin-cal-mark { color: var(--primary); }
        .checkin-tip {
          display: flex; align-items: center; gap: 4px;
          padding: 12px 16px;
          font-size: 12px; color: var(--text-muted);
        }
        .checkin-full { padding: 14px 16px; }
        .checkin-full-row { display: flex; justify-content: space-between; align-items: center; }
        .checkin-full-label { display: flex; align-items: center; gap: 5px; font-size: 13px; font-weight: 700; color: var(--ink); }
        .checkin-full-val { font-size: 13px; font-weight: 800; color: var(--accent-deep); }
        .checkin-full-bar { margin-top: 10px; height: 8px; border-radius: 999px; background: var(--bg); overflow: hidden; }
        .checkin-full-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, #10b981, #059669); transition: width .4s ease-out; }
        .checkin-full-desc { margin-top: 7px; font-size: 11px; color: var(--text-muted); }
        .checkin-cal-makeup { border: none; background: transparent; color: #f59e0b; font-size: 9px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 1px; padding: 0; }
      `}</style>
    </div>
  )
}
