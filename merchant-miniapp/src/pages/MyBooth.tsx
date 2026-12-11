import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Dialog, PullToRefresh, Toast } from 'antd-mobile'
import { CalendarDays, ChevronRight, Inbox, MapPin, Plus, Route, Wallet } from 'lucide-react'
import {
  listMyOrders,
  payMyOrder,
  refundMyOrder,
  type BoothOrder,
  type BoothOrderStatus,
} from '../services/booth'

function statusClass(status: BoothOrderStatus): string {
  if (['租用中', '已完成'].includes(status)) return 'badge-success'
  if (['待审核', '待缴费', '退款中'].includes(status)) return 'badge-warning'
  if (['已驳回', '已退款'].includes(status)) return 'badge-danger'
  return 'badge-neutral'
}

interface TimelineStep {
  label: string
  time: string
  state: 'done' | 'active' | 'error'
  desc?: string
}

/** 按订单状态生成审核/缴费/成交进度时间线 */
function buildTimeline(o: BoothOrder): TimelineStep[] {
  const isBuy = (o.remark || '').includes('购买') || (o.auditOpinion || '').includes('直接购买')
  const steps: TimelineStep[] = [
    { label: isBuy ? '下单购买（模拟支付）' : '提交租用申请', time: o.createdAt, state: 'done' },
  ]
  if (o.status === '待审核') {
    steps.push({ label: '运营审核', time: '', state: 'active', desc: '等待运营在后台审核中心处理' })
    return steps
  }
  if (o.status === '已驳回') {
    steps.push({ label: '审核未通过', time: o.auditTime || '', state: 'error', desc: o.auditOpinion || '驳回' })
    return steps
  }
  if (o.status === '已取消') {
    steps.push({ label: '订单取消', time: '', state: 'error', desc: o.remark || '' })
    return steps
  }
  steps.push({ label: '审核通过', time: o.auditTime || '', state: 'done', desc: o.auditOpinion || '' })
  if (o.status === '待缴费') {
    steps.push({ label: '待缴费', time: '', state: 'active', desc: `应付 ￥${o.receivable}（含押金 ￥${o.depositAmount}）` })
    return steps
  }
  steps.push({ label: '缴费成功', time: o.payTime, state: 'done', desc: o.payMethod ? `支付方式：${o.payMethod}` : '' })
  if (o.status === '退款中') {
    steps.push({ label: '退款处理中', time: '', state: 'active', desc: '运营核算违约金后退还押金' })
    return steps
  }
  if (o.status === '已退款') {
    steps.push({ label: '退租完成', time: '', state: 'done', desc: `已退 ￥${o.refundAmount}${o.remark ? `；${o.remark}` : ''}` })
    return steps
  }
  if (o.status === '已完成') {
    steps.push({ label: '订单完成', time: '', state: 'done' })
    return steps
  }
  // 租用中 / 已到期
  steps.push({
    label: o.status === '租用中' ? '摊位租用中' : '档期结束（已到期）',
    time: '',
    state: 'done',
    desc: `${o.startDate} 至 ${o.endDate}${o.status === '已到期' ? '，可续租新档期' : ''}`,
  })
  return steps
}

function showTimeline(o: BoothOrder) {
  const steps = buildTimeline(o)
  Dialog.alert({
    title: `订单进度 · ${o.orderNo}`,
    content: (
      <div className="mb-timeline">
        {steps.map((s, i) => (
          <div key={i} className={`mb-step ${s.state}`}>
            <div className="mb-step-dot" />
            <div className="mb-step-body">
              <div className="mb-step-head">
                <span className="mb-step-label">{s.label}</span>
                {s.time && <span className="mb-step-time">{s.time}</span>}
              </div>
              {s.desc && <div className="mb-step-desc">{s.desc}</div>}
            </div>
          </div>
        ))}
        <div className="mb-timeline-tip">审批操作由运营在管理后台完成，此处仅同步展示进度。</div>
      </div>
    ),
    confirmText: '知道了',
  })
}

export default function MyBooth() {
  const navigate = useNavigate()
  const [orders, setOrders] = useState<BoothOrder[]>([])
  const [loading, setLoading] = useState(true)
  const [offline, setOffline] = useState(false)

  async function fetchData() {
    try {
      const res = await listMyOrders()
      setOrders(res.list)
      setOffline(res.fallback)
    } catch (e) {
      Toast.show({ content: e instanceof Error ? e.message : '订单加载失败', icon: 'fail' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  async function handlePay(order: BoothOrder) {
    const confirmed = await Dialog.confirm({
      title: '模拟线上支付',
      content: `订单 ${order.orderNo}\n应付 ￥${order.receivable}（租金 + 押金）\n演示环境不接入真实支付通道。`,
      confirmText: '确认支付',
      cancelText: '取消',
    })
    if (!confirmed) return
    try {
      const res = await payMyOrder(order.orderNo)
      Toast.show({ content: res.fallback ? '支付成功（本地演示）' : '支付成功', icon: 'success' })
      fetchData()
    } catch (e) {
      Toast.show({ content: e instanceof Error ? e.message : '支付失败', icon: 'fail' })
    }
  }

  async function handleRefund(order: BoothOrder) {
    const confirmed = await Dialog.confirm({
      title: '申请退租',
      content: `确认对订单 ${order.orderNo}（摊位 ${order.boothCode}）申请退租？\n押金 ￥${order.depositAmount}，实际退款以运营核算违约金后为准。`,
      confirmText: '提交申请',
      cancelText: '取消',
    })
    if (!confirmed) return
    try {
      const res = await refundMyOrder(order.orderNo, '商户端申请退租', 0)
      Toast.show({ content: res.fallback ? '退租成功（本地演示）' : '退租成功', icon: 'success' })
      fetchData()
    } catch (e) {
      Toast.show({ content: e instanceof Error ? e.message : '退租失败', icon: 'fail' })
    }
  }

  return (
    <div className="page mb-page">
      <PullToRefresh onRefresh={fetchData}>
        <header className="mb-header">
          <div>
            <p className="dash-greeting">天心阁古玩城</p>
            <h1 className="page-title">我的摊位</h1>
            <p className="page-subtitle">查看摊位租用订单、缴费与退租</p>
          </div>
          <button type="button" className="btn btn-primary mb-add" onClick={() => navigate('/booth-rent')}>
            <Plus size={16} /> 租摊位
          </button>
        </header>

        {offline && (
          <div className="mb-notice">当前展示本地演示数据（mock-server 未启动），操作仅保存在本机浏览器。</div>
        )}

        {loading && <div className="mb-empty">加载中…</div>}

        {!loading && orders.length === 0 && (
          <div className="mb-empty">
            <Inbox size={34} strokeWidth={1.6} />
            <p>还没有摊位订单</p>
            <button type="button" className="btn btn-ghost" onClick={() => navigate('/booth-rent')}>去租一个摊位</button>
          </div>
        )}

        <div className="mb-list">
          {orders.map(o => (
            <div key={o.orderNo} className="mb-card">
              <div className="mb-card-top">
                <span className="mb-order-no">{o.orderNo}</span>
                <span className={`badge ${statusClass(o.status)}`}>{o.status}</span>
              </div>
              <div className="mb-card-title">{o.sessionName}</div>
              <div className="mb-meta"><MapPin size={13} /> 摊位 {o.boothCode} · {o.category}</div>
              <div className="mb-meta"><CalendarDays size={13} /> {o.startDate} 至 {o.endDate}</div>
              <div className="mb-fee">
                <span>应收 ￥{o.receivable}</span>
                <span>已收 ￥{o.paidAmount}</span>
                {o.refundAmount > 0 && <span className="mb-refund">已退 ￥{o.refundAmount}</span>}
              </div>
              {o.auditOpinion && <div className="mb-opinion">审核意见：{o.auditOpinion}</div>}
              {o.remark && <div className="mb-opinion">备注：{o.remark}</div>}
              <div className="mb-actions">
                <button type="button" className="btn btn-ghost mb-btn" onClick={() => showTimeline(o)}>
                  <Route size={14} /> 查看进度
                </button>
                {o.status === '待缴费' && (
                  <button type="button" className="btn btn-primary mb-btn" onClick={() => handlePay(o)}>
                    <Wallet size={14} /> 立即缴费
                  </button>
                )}
                {o.status === '租用中' && (
                  <button type="button" className="btn btn-ghost mb-btn" onClick={() => handleRefund(o)}>
                    申请退租 <ChevronRight size={14} />
                  </button>
                )}
                {['待审核', '已驳回', '已到期', '已退款', '已取消'].includes(o.status) && (
                  <span className="mb-hint">
                    {o.status === '待审核' && '等待运营审核，可在后台审核中心处理'}
                    {o.status === '已驳回' && '可联系运营修改后重新提交'}
                    {o.status === '已到期' && '档期已结束，可再次租用新档期'}
                    {o.status === '已退款' && '押金已按约定退还'}
                    {o.status === '已取消' && '订单已取消'}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </PullToRefresh>

      <style>{`
        .mb-page { padding-bottom: 32px; }
        .mb-header { display: flex; justify-content: space-between; align-items: flex-end; padding: 8px 0 4px; gap: 12px; }
        .mb-add { display: flex; align-items: center; gap: 4px; padding: 8px 14px; font-size: 13px; white-space: nowrap; }
        .mb-notice {
          margin: 8px 0; padding: 10px 12px; border-radius: 10px; font-size: 12px;
          background: var(--warning-soft); color: var(--warning); line-height: 1.6;
        }
        .mb-list { display: flex; flex-direction: column; gap: 12px; margin-top: 12px; }
        .mb-card {
          background: var(--bg-elevated); border: 1px solid var(--line); border-radius: var(--radius-md);
          padding: 14px; box-shadow: var(--shadow-xs);
        }
        .mb-card-top { display: flex; justify-content: space-between; align-items: center; }
        .mb-order-no { font-size: 12px; color: var(--text-muted); }
        .mb-card-title { font-size: 15px; font-weight: 700; color: var(--ink); margin: 6px 0 8px; }
        .mb-meta { display: flex; align-items: center; gap: 5px; font-size: 12px; color: var(--text-soft); margin-bottom: 4px; }
        .mb-fee { display: flex; gap: 14px; font-size: 12px; color: var(--text-soft); margin-top: 8px; }
        .mb-refund { color: var(--danger); }
        .mb-opinion { font-size: 12px; color: var(--text-muted); margin-top: 6px; line-height: 1.5; }
        .mb-actions { margin-top: 12px; display: flex; justify-content: flex-end; gap: 8px; }
        .mb-btn { display: flex; align-items: center; gap: 4px; padding: 8px 16px; font-size: 13px; width: auto; }
        .mb-hint { font-size: 12px; color: var(--text-muted); }
        .mb-timeline { font-size: 13px; }
        .mb-step { position: relative; display: flex; gap: 10px; padding: 0 0 18px 2px; }
        .mb-step:last-of-type { padding-bottom: 6px; }
        .mb-step::before {
          content: ''; position: absolute; left: 7px; top: 16px; bottom: 2px; width: 2px;
          background: var(--line-soft);
        }
        .mb-step:last-of-type::before { display: none; }
        .mb-step-dot {
          flex: none; width: 16px; height: 16px; border-radius: 50%; margin-top: 2px;
          background: var(--line-soft); position: relative; z-index: 1;
        }
        .mb-step.done .mb-step-dot { background: var(--success); }
        .mb-step.active .mb-step-dot { background: var(--primary); box-shadow: 0 0 0 4px var(--primary-soft); }
        .mb-step.error .mb-step-dot { background: var(--danger); }
        .mb-step-head { display: flex; justify-content: space-between; gap: 8px; align-items: baseline; }
        .mb-step-label { font-weight: 700; color: var(--ink); }
        .mb-step.active .mb-step-label { color: var(--primary); }
        .mb-step.error .mb-step-label { color: var(--danger); }
        .mb-step-time { font-size: 11px; color: var(--text-muted); white-space: nowrap; }
        .mb-step-desc { font-size: 12px; color: var(--text-soft); margin-top: 3px; line-height: 1.5; }
        .mb-timeline-tip {
          margin-top: 4px; padding-top: 10px; border-top: 1px dashed var(--line-soft);
          font-size: 11px; color: var(--text-muted); line-height: 1.6;
        }
        .badge-danger { background: var(--danger-soft); color: var(--danger); }
        .mb-empty {
          margin-top: 40px; display: flex; flex-direction: column; align-items: center; gap: 10px;
          color: var(--text-muted); font-size: 13px;
        }
      `}</style>
    </div>
  )
}
