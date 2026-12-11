import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Dialog, PullToRefresh, TextArea, Toast } from 'antd-mobile'
import { CalendarDays, CheckCircle2, MapPin, Store, Wallet } from 'lucide-react'
import {
  buyRental,
  demoIdentity,
  listSessions,
  listUnits,
  type BoothSession,
  type BoothUnit,
} from '../services/booth'

const CATEGORIES = ['古玩字画', '文玩杂项', '非遗手作', '陶瓷玉器', '钱币邮品', '其他']
const ZONES = ['A区古玩字画', 'B区文玩杂项', 'C区非遗手作']

export default function BoothRent() {
  const navigate = useNavigate()
  const identity = demoIdentity()

  const [sessions, setSessions] = useState<BoothSession[]>([])
  const [session, setSession] = useState<BoothSession | null>(null)
  const [units, setUnits] = useState<BoothUnit[]>([])
  const [zone, setZone] = useState(ZONES[0])
  const [unitId, setUnitId] = useState('')
  const [category, setCategory] = useState(CATEGORIES[1])
  const [remark, setRemark] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [offline, setOffline] = useState(false)

  async function loadSessions() {
    setLoading(true)
    const res = await listSessions()
    const usable = res.list.filter(s => !['已结束', '未开放'].includes(s.status))
    setSessions(usable)
    setOffline(res.fallback)
    if (usable.length) {
      const first = usable.find(s => s.status === '报名中') || usable[0]
      setSession(first)
      await loadUnits(first.id)
    }
    setLoading(false)
  }

  async function loadUnits(sessionId: string) {
    const res = await listUnits(sessionId)
    setUnits(res.list)
    setUnitId('')
    if (res.fallback) setOffline(true)
  }

  useEffect(() => {
    loadSessions()
  }, [])

  function onSelectSession(s: BoothSession) {
    setSession(s)
    loadUnits(s.id)
  }

  const zoneUnits = useMemo(() => units.filter(u => u.zone === zone), [units, zone])
  const selectedUnit = units.find(u => u.id === unitId) || null

  async function handleBuy() {
    if (!session) {
      Toast.show({ content: '请选择档期' })
      return
    }
    if (!selectedUnit) {
      Toast.show({ content: '请选择摊位' })
      return
    }
    // 确认订单：租金/押金明细 + 模拟支付说明
    const confirmed = await Dialog.confirm({
      title: '确认订单',
      content: (
        <div className="br-confirm">
          <div className="br-confirm-row"><span>档期</span><b>{session.name}</b></div>
          <div className="br-confirm-row"><span>摊位</span><b>{selectedUnit.code}（{selectedUnit.zone}）</b></div>
          <div className="br-confirm-row"><span>经营品类</span><b>{category}</b></div>
          <div className="br-confirm-row"><span>租期</span><b>{session.startDate} 至 {session.endDate}</b></div>
          <div className="br-confirm-row"><span>租金</span><b>￥{session.rentAmount}</b></div>
          <div className="br-confirm-row"><span>押金</span><b>￥{session.depositAmount}</b></div>
          <div className="br-confirm-row total"><span>应付合计</span><b>￥{session.rentAmount + session.depositAmount}</b></div>
          <p className="br-confirm-tip">支付方式：模拟线上支付。支付成功后订单立即成交，摊位默认锁定，可在「我的摊位」查看。</p>
        </div>
      ),
      confirmText: '模拟支付并购买',
      cancelText: '再想想',
    })
    if (!confirmed) return
    setSubmitting(true)
    try {
      const { order, fallback } = await buyRental({
        sessionId: session.id,
        boothId: selectedUnit.id,
        boothCode: selectedUnit.code,
        sessionName: session.name,
        startDate: session.startDate,
        endDate: session.endDate,
        rentAmount: session.rentAmount,
        depositAmount: session.depositAmount,
        category,
        remark,
      })
      await Dialog.alert({
        title: '购买成功',
        content: `订单号 ${order.orderNo}\n支付金额 ￥${order.paidAmount}\n摊位 ${selectedUnit.code} 已锁定${fallback ? '\n（当前为本地演示数据）' : ''}`,
        confirmText: '查看我的摊位',
      })
      navigate('/my-booth')
    } catch (e) {
      Toast.show({ content: e instanceof Error ? e.message : '购买失败', icon: 'fail' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page br-page">
      <PullToRefresh onRefresh={loadSessions}>
        <header className="br-header">
          <p className="dash-greeting">天心阁古玩城</p>
          <h1 className="page-title">摊位租用</h1>
          <p className="page-subtitle">选择档期与空闲摊位，下单购买成功后摊位立即锁定</p>
        </header>

        {offline && (
          <div className="br-notice">
            当前展示本地演示数据（mock-server 未启动），提交结果仅保存在本机浏览器。
          </div>
        )}

        <section className="br-section">
          <div className="br-section-title"><CalendarDays size={16} /> 选择档期</div>
          {loading && <div className="br-empty">加载中…</div>}
          {!loading && sessions.length === 0 && <div className="br-empty">暂无可报名档期</div>}
          <div className="br-sessions">
            {sessions.map(s => (
              <button
                key={s.id}
                type="button"
                className={`br-session${session?.id === s.id ? ' active' : ''}`}
                onClick={() => onSelectSession(s)}
              >
                <div className="br-session-top">
                  <span className="br-session-name">{s.name}</span>
                  <span className={`badge ${s.status === '报名中' ? 'badge-success' : 'badge-warning'}`}>{s.status}</span>
                </div>
                <div className="br-session-meta">{s.startDate} 至 {s.endDate}</div>
                <div className="br-session-meta">报名截止 {s.applyDeadline}</div>
                <div className="br-session-fee">
                  <span><Wallet size={13} /> 租金 ￥{s.rentAmount}</span>
                  <span>押金 ￥{s.depositAmount}</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="br-section">
          <div className="br-section-title"><Store size={16} /> 选择摊位</div>
          <div className="br-zones">
            {ZONES.map(z => (
              <button
                key={z}
                type="button"
                className={`br-zone${zone === z ? ' active' : ''}`}
                onClick={() => { setZone(z); setUnitId('') }}
              >
                {z.slice(0, 2)}
              </button>
            ))}
          </div>
          <div className="br-units">
            {zoneUnits.map(u => {
              const disabled = !u.enabled || u.occupied || u.rented
              return (
                <button
                  key={u.id}
                  type="button"
                  disabled={disabled}
                  className={`br-unit${unitId === u.id ? ' active' : ''}${disabled ? ' disabled' : ''}`}
                  onClick={() => setUnitId(u.id)}
                >
                  <span className="br-unit-code">{u.code}</span>
                  <span className={`br-unit-state${u.rented ? ' rented' : ''}`}>
                    {disabled ? (u.rented ? '已租' : u.occupied ? '已占用' : '停用') : '可租'}
                  </span>
                  {unitId === u.id && <CheckCircle2 size={14} className="br-unit-check" />}
                </button>
              )
            })}
            {zoneUnits.length === 0 && <div className="br-empty">该区域暂无摊位</div>}
          </div>
          <div className="br-tip"><MapPin size={13} /> 已租/已占用/停用的摊位不可选择，购买成功后立即锁定</div>
        </section>

        <section className="br-section">
          <div className="br-section-title">摊主与经营信息</div>
          <div className="br-info-row"><span>摊主名称</span><b>{identity.tenantName}</b></div>
          <div className="br-info-row"><span>联系人</span><b>{identity.contact}</b></div>
          <div className="br-info-row"><span>手机号</span><b>{identity.phone}</b></div>

          <div className="br-label">经营品类</div>
          <div className="br-categories">
            {CATEGORIES.map(c => (
              <button
                key={c}
                type="button"
                className={`br-category${category === c ? ' active' : ''}`}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="br-label">备注</div>
          <TextArea
            value={remark}
            onChange={setRemark}
            placeholder="选填，如需要相邻摊位、用电需求等"
            rows={3}
            maxLength={100}
            showCount
          />
        </section>

        {session && (
          <div className="br-summary">
            <div>
              <span>应收合计</span>
              <b>￥{session.rentAmount + session.depositAmount}</b>
            </div>
            <div className="br-summary-sub">
              租金 ￥{session.rentAmount} + 押金 ￥{session.depositAmount}
              {selectedUnit ? ` · 摊位 ${selectedUnit.code}` : ''}
            </div>
          </div>
        )}

        <button type="button" className="btn btn-primary btn-block br-submit" disabled={submitting} onClick={handleBuy}>
          {submitting ? '支付中…' : '立即下单购买'}
        </button>
      </PullToRefresh>

      <style>{`
        .br-page { padding-bottom: 32px; }
        .br-header { padding: 8px 0 4px; }
        .br-notice {
          margin: 8px 0; padding: 10px 12px; border-radius: 10px; font-size: 12px;
          background: var(--warning-soft); color: var(--warning); line-height: 1.6;
        }
        .br-section {
          background: var(--bg-elevated); border: 1px solid var(--line);
          border-radius: var(--radius-md); padding: 14px; margin-top: 12px;
        }
        .br-section-title {
          display: flex; align-items: center; gap: 6px;
          font-size: 15px; font-weight: 700; color: var(--ink); margin-bottom: 12px;
        }
        .br-sessions { display: flex; flex-direction: column; gap: 10px; }
        .br-session {
          text-align: left; width: 100%; padding: 12px; border-radius: 12px;
          border: 1px solid var(--line); background: var(--bg); color: var(--text);
        }
        .br-session.active { border-color: var(--primary); background: var(--primary-soft); }
        .br-session-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
        .br-session-name { font-size: 15px; font-weight: 700; color: var(--ink); }
        .br-session-meta { font-size: 12px; color: var(--text-soft); }
        .br-session-fee { display: flex; gap: 16px; margin-top: 6px; font-size: 12px; color: var(--accent-deep); }
        .br-session-fee span { display: flex; align-items: center; gap: 4px; }
        .br-zones { display: flex; gap: 8px; margin-bottom: 12px; }
        .br-zone {
          flex: 1; height: 34px; border-radius: 999px; font-size: 13px; font-weight: 600;
          border: 1px solid var(--line); background: var(--bg); color: var(--text-soft);
        }
        .br-zone.active { background: var(--primary); border-color: var(--primary); color: #fff; }
        .br-units { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
        .br-unit {
          position: relative; padding: 10px 4px; border-radius: 10px; border: 1px solid var(--line);
          background: var(--bg); display: flex; flex-direction: column; align-items: center; gap: 2px;
        }
        .br-unit-code { font-size: 14px; font-weight: 700; color: var(--ink); }
        .br-unit-state { font-size: 11px; color: var(--success); }
        .br-unit-state.rented { color: #ef4444; font-weight: 600; }
        .br-unit.active { border-color: var(--primary); background: var(--primary-soft); }
        .br-unit.disabled { background: var(--line-soft); opacity: .6; }
        .br-unit.disabled .br-unit-code { color: var(--text-muted); }
        .br-unit.disabled .br-unit-state { color: var(--text-muted); }
        .br-unit.disabled .br-unit-state.rented { color: #f87171; }
        .br-confirm { font-size: 13px; }
        .br-confirm-row {
          display: flex; justify-content: space-between; padding: 5px 0;
          border-bottom: 1px dashed var(--line-soft); color: var(--text-soft);
        }
        .br-confirm-row b { color: var(--ink); font-weight: 600; }
        .br-confirm-row.total { border-bottom: none; padding-top: 8px; }
        .br-confirm-row.total b { font-size: 17px; color: #c9a86a; }
        .br-confirm-tip { margin-top: 8px; font-size: 11px; color: var(--text-muted); line-height: 1.6; }
        .br-unit-check { position: absolute; top: 3px; right: 3px; color: var(--primary); }
        .br-tip { display: flex; align-items: center; gap: 4px; font-size: 11px; color: var(--text-muted); margin-top: 10px; }
        .br-info-row {
          display: flex; justify-content: space-between; font-size: 13px;
          color: var(--text-soft); padding: 6px 0; border-bottom: 1px dashed var(--line-soft);
        }
        .br-info-row b { color: var(--ink); font-weight: 600; }
        .br-label { font-size: 13px; font-weight: 600; color: var(--text-soft); margin: 14px 0 8px; }
        .br-categories { display: flex; flex-wrap: wrap; gap: 8px; }
        .br-category {
          padding: 6px 12px; border-radius: 999px; font-size: 12px;
          border: 1px solid var(--line); background: var(--bg); color: var(--text-soft);
        }
        .br-category.active { border-color: var(--primary); background: var(--primary-soft); color: var(--primary); font-weight: 600; }
        .br-summary {
          margin-top: 12px; padding: 14px; border-radius: var(--radius-md);
          background: var(--accent-soft); border: 1px solid rgba(201, 168, 106, .35);
        }
        .br-summary > div:first-child { display: flex; justify-content: space-between; align-items: center; font-size: 14px; color: var(--text); }
        .br-summary b { font-size: 20px; color: var(--accent-deep); }
        .br-summary-sub { font-size: 12px; color: var(--text-soft); margin-top: 4px; }
        .br-submit { margin-top: 16px; }
        .br-empty { font-size: 13px; color: var(--text-muted); text-align: center; padding: 16px 0; }
      `}</style>
    </div>
  )
}
