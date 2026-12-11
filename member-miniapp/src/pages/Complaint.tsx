/**
 * 投诉反馈 —— 会员对商户投诉 + 进度查看
 *
 * 功能：
 *   1. 我的投诉：查看自己提交的投诉单状态与商户处理结果，可催办、可确认完成
 *   2. 提交投诉：选择商户门店，拍照 + 文字描述提交投诉
 *
 * 数据源：mock-server /v1/complaint/*（免登录演示接口）
 */
import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Popup, Toast, ImageUploader } from 'antd-mobile'

/** 模拟上传：演示系统无后端存储，返回本地预览地址 */
async function mockUpload(file: File): Promise<{ url: string }> {
  return { url: URL.createObjectURL(file) }
}
import {
  ChevronLeft, Store, Camera, MessageSquareWarning, CheckCircle,
  Clock, AlertTriangle, Plus,
} from 'lucide-react'
import request from '../services/request'

// 演示会员身份（真实接入后从登录态取）
const DEMO_MEMBER = { name: '张三', phone: '13800138000' }

// 可投诉商户（与商户助手登录账号对齐：海底捞=1 / 星巴克=2）
const MERCHANTS = [
  { id: 1, name: '洋湖水街-海底捞火锅' },
  { id: 2, name: '洋湖水街-星巴克咖啡' },
]

interface ComplaintItem {
  id: number
  complaintNo: string
  source: string
  memberName?: string
  memberPhone?: string
  merchantId: number
  merchantName: string
  content: string
  images?: string[]
  status: string
  remindCount?: number
  processContent?: string
  processImages?: string[]
  processTime?: string
  confirmedBy?: string
  confirmTime?: string
  createdAt: string
}

function statusTag(s: string) {
  if (s === '已提交') return { text: '待处理', cls: 'st-pending' }
  if (s === '已处理') return { text: '已处理', cls: 'st-done' }
  return { text: '已完成', cls: 'st-finish' }
}

export default function Complaint() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const preselect = searchParams.get('merchant') || ''
  const [tab, setTab] = useState<'list' | 'submit'>('list')
  const [list, setList] = useState<ComplaintItem[]>([])
  const [loading, setLoading] = useState(false)
  const [detail, setDetail] = useState<ComplaintItem | null>(null)

  // 提交表单
  const [merchantId, setMerchantId] = useState<number | null>(null)
  const [content, setContent] = useState('')
  const [fileList, setFileList] = useState<{ url: string }[]>([])
  const submitting = useRef(false)

  useEffect(() => {
    const hit = MERCHANTS.find((m) => preselect && preselect.includes(m.name.split('-')[1]))
    if (hit) { setMerchantId(hit.id); setTab('submit') }
    loadList()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function loadList() {
    setLoading(true)
    try {
      const d = await request.get<ComplaintItem[]>('/complaint/list', { params: { phone: DEMO_MEMBER.phone } })
      setList(Array.isArray(d) ? d : [])
    } catch (e) {
      Toast.show({ content: (e as Error).message || '加载失败', icon: 'fail' })
    } finally {
      setLoading(false)
    }
  }

  async function openDetail(item: ComplaintItem) {
    // 拉最新详情（列表数据即可）
    setDetail(item)
  }

  async function handleRemind(item: ComplaintItem) {
    try {
      const j = await request.post<{ message: string }>('/complaint/remind', { id: item.id })
      Toast.show({ content: j?.message || '已提醒商户', icon: 'success' })
      setDetail(null)
      loadList()
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    }
  }

  async function handleConfirm(item: ComplaintItem) {
    try {
      const j = await request.post<{ message: string }>('/complaint/confirm', { id: item.id, by: '会员确认' })
      Toast.show({ content: j?.message || '感谢您的确认', icon: 'success' })
      setDetail(null)
      loadList()
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    }
  }

  async function handleSubmit() {
    if (!merchantId) { Toast.show({ content: '请选择投诉商户', icon: 'fail' }); return }
    if (!content.trim() && fileList.length === 0) { Toast.show({ content: '请填写投诉描述或上传图片', icon: 'fail' }); return }
    if (submitting.current) return
    submitting.current = true
    try {
      const merchant = MERCHANTS.find((m) => m.id === merchantId)!
      await request.post('/complaint/create', {
        source: '会员投诉',
        memberName: DEMO_MEMBER.name,
        memberPhone: DEMO_MEMBER.phone,
        merchantId: merchant.id,
        merchantName: merchant.name,
        content: content.trim(),
        images: fileList.map((f) => f.url),
      })
      Toast.show({ content: '投诉提交成功，商户与平台会尽快处理', icon: 'success' })
      setContent('')
      setFileList([])
      setMerchantId(null)
      setTab('list')
      loadList()
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    } finally {
      submitting.current = false
    }
  }

  return (
    <div className="page complaint-page">
      {/* 顶栏 */}
      <div className="cp-topbar">
        <button className="cp-back" onClick={() => navigate(-1)} aria-label="返回">
          <ChevronLeft size={20} />
        </button>
        <span className="cp-title">投诉反馈</span>
      </div>

      {/* Tab 切换 */}
      <div className="cp-tabs">
        <button className={`cp-tab ${tab === 'list' ? 'on' : ''}`} onClick={() => setTab('list')}>我的投诉</button>
        <button className={`cp-tab ${tab === 'submit' ? 'on' : ''}`} onClick={() => setTab('submit')}>提交投诉</button>
      </div>

      {tab === 'list' && (
        <div className="cp-list">
          {list.length === 0 && !loading && (
            <div className="cp-empty">
              <MessageSquareWarning size={40} />
              <p>还没有投诉记录</p>
              <button className="cp-empty-btn" onClick={() => setTab('submit')}>去投诉</button>
            </div>
          )}
          {list.map((c) => {
            const st = statusTag(c.status)
            return (
              <div key={c.id} className="cp-card" onClick={() => openDetail(c)}>
                <div className="cp-card-head">
                  <span className="cp-no">{c.complaintNo}</span>
                  <span className={`cp-status ${st.cls}`}>{st.text}</span>
                </div>
                <div className="cp-merchant"><Store size={13} /> {c.merchantName}</div>
                <div className="cp-content">{c.content || '（仅图片）'}</div>
                <div className="cp-card-foot">
                  <span className="cp-time"><Clock size={12} /> {c.createdAt}</span>
                  {(c.remindCount || 0) > 0 && (
                    <span className="cp-remind"><AlertTriangle size={12} /> 已催办 {c.remindCount} 次</span>
                  )}
                </div>
              </div>
            )
          })}
          {list.length > 0 && (
            <button className="cp-new-btn" onClick={() => setTab('submit')}>
              <Plus size={16} /> 新建投诉
            </button>
          )}
        </div>
      )}

      {tab === 'submit' && (
        <div className="cp-submit">
          <div className="cp-field">
            <label className="cp-label">投诉商户</label>
            <div className="cp-merchant-select">
              {MERCHANTS.map((m) => (
                <button
                  key={m.id}
                  className={`cp-merchant-chip ${merchantId === m.id ? 'on' : ''}`}
                  onClick={() => setMerchantId(m.id)}
                >
                  <Store size={14} /> {m.name}
                </button>
              ))}
            </div>
          </div>
          <div className="cp-field">
            <label className="cp-label">投诉描述</label>
            <textarea
              className="cp-textarea"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="请描述您遇到的问题（门店、时间、经过等）"
              rows={5}
            />
          </div>
          <div className="cp-field">
            <label className="cp-label"><Camera size={14} /> 上传图片（最多3张）</label>
            <ImageUploader
              upload={mockUpload}
              value={fileList}
              onChange={(files) => setFileList(files.map((f) => ({ url: f.url })))}
              maxCount={3}
              style={{ '--cell-size': '76px' }}
            />
          </div>
          <button
            className={`cp-submit-btn ${submitting.current ? 'disabled' : ''}`}
            onClick={handleSubmit}
          >
            提交投诉
          </button>
          <p className="cp-tip">提交后商户与平台会尽快处理，处理结果可在"我的投诉"中查看</p>
        </div>
      )}

      {/* 详情弹层 */}
      <Popup
        visible={!!detail}
        onMaskClick={() => setDetail(null)}
        bodyStyle={{ borderTopLeftRadius: 16, borderTopRightRadius: 16, maxHeight: '82vh', overflowY: 'auto', padding: '16px' }}
      >
        {detail && (
          <div className="cp-detail">
            <div className="cp-detail-head">
              <span className="cp-no">{detail.complaintNo}</span>
              <span className={`cp-status ${statusTag(detail.status).cls}`}>{statusTag(detail.status).text}</span>
            </div>
            <div className="cp-detail-merchant"><Store size={14} /> {detail.merchantName}</div>
            <div className="cp-detail-block">
              <div className="cp-block-title">我的投诉</div>
              <div className="cp-block-text">{detail.content || '（仅图片）'}</div>
              {(detail.images || []).length > 0 && (
                <div className="cp-detail-imgs">
                  {detail.images!.map((img, i) => <img key={i} src={img} className="cp-img" alt="" />)}
                </div>
              )}
              <div className="cp-block-meta">提交时间：{detail.createdAt}</div>
            </div>
            <div className="cp-detail-block">
              <div className="cp-block-title">商户处理结果</div>
              {detail.processContent || (detail.processImages || []).length ? (
                <>
                  <div className="cp-block-text ok"><CheckCircle size={14} /> {detail.processContent}</div>
                  {(detail.processImages || []).length > 0 && (
                    <div className="cp-detail-imgs">
                      {detail.processImages!.map((img, i) => <img key={i} src={img} className="cp-img" alt="" />)}
                    </div>
                  )}
                  <div className="cp-block-meta">处理时间：{detail.processTime}</div>
                </>
              ) : (
                <div className="cp-block-meta">商户处理中，请耐心等待…</div>
              )}
            </div>
            {(detail.remindCount || 0) > 0 && (
              <div className="cp-detail-remind"><AlertTriangle size={13} /> 已催办 {detail.remindCount} 次</div>
            )}
            <div className="cp-detail-actions">
              {detail.status !== '已完成' && (
                <button className="cp-action-btn warn" onClick={() => handleRemind(detail)}>提醒商户</button>
              )}
              {detail.status === '已处理' && (
                <button className="cp-action-btn primary" onClick={() => handleConfirm(detail)}>确认解决</button>
              )}
              {detail.status === '已完成' && (
                <div className="cp-detail-finish">已解决 · 感谢您的反馈（{detail.confirmedBy}）</div>
              )}
            </div>
          </div>
        )}
      </Popup>

      <style>{`
        .complaint-page { background: #f6f7fb; min-height: 100vh; padding-bottom: 24px; }
        .cp-topbar { display: flex; align-items: center; gap: 8px; padding: 14px 16px; background: #fff; position: sticky; top: 0; z-index: 10; }
        .cp-back { border: none; background: #f1f5f9; border-radius: 999px; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; cursor: pointer; color: #0f172a; }
        .cp-title { font-size: 16px; font-weight: 800; color: #0f172a; }
        .cp-tabs { display: flex; gap: 8px; padding: 12px 16px 0; }
        .cp-tab { flex: 1; border: none; background: #fff; border-radius: 999px; padding: 9px 0; font-size: 14px; font-weight: 600; color: #64748b; cursor: pointer; }
        .cp-tab.on { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff; }
        .cp-list { padding: 12px 16px; display: flex; flex-direction: column; gap: 10px; }
        .cp-card { background: #fff; border-radius: 14px; padding: 14px; cursor: pointer; box-shadow: 0 1px 4px rgba(15,23,42,.05); }
        .cp-card:active { opacity: .85; }
        .cp-card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
        .cp-no { font-size: 12px; color: #94a3b8; }
        .cp-status { font-size: 11px; font-weight: 700; border-radius: 999px; padding: 2px 10px; }
        .st-pending { background: #fef3c7; color: #b45309; }
        .st-done { background: #dbeafe; color: #1d4ed8; }
        .st-finish { background: #dcfce7; color: #15803d; }
        .cp-merchant { display: flex; align-items: center; gap: 5px; font-size: 13px; font-weight: 700; color: #0f172a; margin-bottom: 6px; }
        .cp-content { font-size: 13px; color: #475569; line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .cp-card-foot { display: flex; justify-content: space-between; margin-top: 8px; font-size: 11px; color: #94a3b8; }
        .cp-time, .cp-remind { display: inline-flex; align-items: center; gap: 3px; }
        .cp-remind { color: #ea580c; }
        .cp-empty { background: #fff; border-radius: 14px; padding: 40px 0; text-align: center; color: #94a3b8; }
        .cp-empty p { font-size: 13px; margin: 10px 0 14px; }
        .cp-empty-btn { border: none; background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff; border-radius: 999px; padding: 8px 26px; font-size: 13px; font-weight: 600; cursor: pointer; }
        .cp-new-btn { margin-top: 2px; border: 1px dashed #c7d2fe; background: #eef2ff; color: #6366f1; border-radius: 999px; padding: 10px 0; font-size: 13px; font-weight: 600; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 5px; }
        .cp-submit { padding: 12px 16px; display: flex; flex-direction: column; gap: 14px; }
        .cp-field { background: #fff; border-radius: 14px; padding: 14px; }
        .cp-label { display: inline-flex; align-items: center; gap: 4px; font-size: 13px; font-weight: 700; color: #0f172a; margin-bottom: 10px; }
        .cp-merchant-select { display: flex; flex-direction: column; gap: 8px; }
        .cp-merchant-chip { display: flex; align-items: center; gap: 6px; border: 1px solid #e2e8f0; background: #f8fafc; border-radius: 10px; padding: 10px 12px; font-size: 13px; color: #475569; cursor: pointer; }
        .cp-merchant-chip.on { border-color: #6366f1; background: #eef2ff; color: #4f46e5; font-weight: 600; }
        .cp-textarea { width: 100%; border: none; resize: none; font-size: 13px; line-height: 1.6; color: #0f172a; outline: none; min-height: 90px; }
        .cp-submit-btn { border: none; background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff; border-radius: 999px; padding: 13px 0; font-size: 15px; font-weight: 700; cursor: pointer; }
        .cp-submit-btn.disabled { opacity: .6; }
        .cp-tip { font-size: 11px; color: #94a3b8; text-align: center; margin: 0; }
        .cp-detail-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
        .cp-detail-merchant { display: flex; align-items: center; gap: 5px; font-size: 14px; font-weight: 700; color: #0f172a; margin-bottom: 12px; }
        .cp-detail-block { background: #f8fafc; border-radius: 12px; padding: 12px; margin-bottom: 10px; }
        .cp-block-title { font-size: 12px; font-weight: 700; color: #64748b; margin-bottom: 6px; }
        .cp-block-text { font-size: 13px; line-height: 1.6; color: #0f172a; }
        .cp-block-text.ok { color: #15803d; display: flex; align-items: flex-start; gap: 5px; }
        .cp-block-meta { font-size: 11px; color: #94a3b8; margin-top: 6px; }
        .cp-detail-imgs { display: flex; gap: 8px; margin-top: 8px; flex-wrap: wrap; }
        .cp-img { width: 76px; height: 76px; object-fit: cover; border-radius: 8px; }
        .cp-detail-remind { font-size: 12px; color: #ea580c; background: #fff7ed; border-radius: 8px; padding: 8px 10px; display: flex; align-items: center; gap: 5px; margin-bottom: 10px; }
        .cp-detail-actions { display: flex; gap: 10px; margin-top: 4px; }
        .cp-action-btn { flex: 1; border: none; border-radius: 999px; padding: 11px 0; font-size: 14px; font-weight: 700; cursor: pointer; }
        .cp-action-btn.warn { background: #fff7ed; color: #ea580c; border: 1px solid #fdba74; }
        .cp-action-btn.primary { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff; }
        .cp-detail-finish { flex: 1; text-align: center; font-size: 13px; color: #15803d; background: #f0fdf4; border-radius: 999px; padding: 11px 0; }
      `}</style>
    </div>
  )
}
