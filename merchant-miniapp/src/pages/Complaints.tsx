/**
 * 投诉处理 —— 商户查看针对自己门店的投诉并提交整改结果
 *
 * 功能：
 *   1. 投诉列表（按当前登录商户过滤），被催办的显示角标提醒
 *   2. 提交处理结果：拍照 + 文字描述 → 投诉单转"已处理（待确认）"
 *
 * 数据源：mock-server /v1/complaint/*（免登录演示接口）
 */
import { useEffect, useState } from 'react'
import { Popup, Toast, ImageUploader } from 'antd-mobile'
import {
  MessageSquareWarning, AlertTriangle, CheckCircle, Clock,
} from 'lucide-react'
import request, { getUserInfo } from '../services/request'

/** 模拟上传：演示系统无后端存储，返回本地预览地址 */
async function mockUpload(file: File): Promise<{ url: string }> {
  return { url: URL.createObjectURL(file) }
}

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

export default function Complaints() {
  const user = getUserInfo()
  const shopId = user?.shopId ?? ''
  const [list, setList] = useState<ComplaintItem[]>([])
  const [loading, setLoading] = useState(false)
  const [processItem, setProcessItem] = useState<ComplaintItem | null>(null)
  const [content, setContent] = useState('')
  const [fileList, setFileList] = useState<{ url: string }[]>([])
  const [submitting, setSubmitting] = useState(false)

  const pending = list.filter((c) => c.status === '已提交').length
  const reminded = list.filter((c) => (c.remindCount || 0) > 0 && c.status !== '已完成').length

  useEffect(() => { loadList() }, [])

  async function loadList() {
    setLoading(true)
    try {
      const d = await request.get<ComplaintItem[]>('/complaint/list', { params: { shopId } })
      setList(Array.isArray(d) ? d : [])
    } catch (e) {
      Toast.show({ content: (e as Error).message || '加载失败', icon: 'fail' })
    } finally {
      setLoading(false)
    }
  }

  function openProcess(item: ComplaintItem) {
    if (item.status === '已完成') {
      Toast.show({ content: '该投诉单已完成', icon: 'none' })
      return
    }
    setContent('')
    setFileList([])
    setProcessItem(item)
  }

  async function handleSubmit() {
    if (!processItem) return
    if (!content.trim() && fileList.length === 0) {
      Toast.show({ content: '请填写处理描述或上传图片', icon: 'fail' })
      return
    }
    if (submitting) return
    setSubmitting(true)
    try {
      await request.post('/complaint/process', {
        id: processItem.id,
        content: content.trim(),
        images: fileList.map((f) => f.url),
      })
      Toast.show({ content: '处理结果已提交，等待会员/平台确认', icon: 'success' })
      setProcessItem(null)
      loadList()
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    } finally {
      setSubmitting(false)
    }
  }

  function statusTag(s: string) {
    if (s === '已提交') return { text: '待处理', cls: 'st-pending' }
    if (s === '已处理') return { text: '已处理', cls: 'st-done' }
    return { text: '已完成', cls: 'st-finish' }
  }

  return (
    <div className="page complaints-page">
      <div className="cp2-head">
        <MessageSquareWarning size={18} />
        <span>投诉处理</span>
        <span className="cp2-shop">{user?.shopName || ''}</span>
      </div>

      <div className="cp2-stats">
        <div className="cp2-stat">
          <span className="cp2-stat-num warn">{pending}</span>
          <span className="cp2-stat-label">待处理</span>
        </div>
        <div className="cp2-stat">
          <span className="cp2-stat-num accent">{reminded}</span>
          <span className="cp2-stat-label">被催办</span>
        </div>
        <div className="cp2-stat">
          <span className="cp2-stat-num">{list.filter((c) => c.status === '已完成').length}</span>
          <span className="cp2-stat-label">已完成</span>
        </div>
      </div>

      <div className="cp2-list">
        {list.length === 0 && !loading && (
          <div className="cp2-empty">
            <CheckCircle size={40} />
            <p>暂无投诉，继续保持～</p>
          </div>
        )}
        {list.map((c) => {
          const st = statusTag(c.status)
          const hot = (c.remindCount || 0) > 0 && c.status !== '已完成'
          return (
            <div key={c.id} className={`cp2-card ${hot ? 'hot' : ''}`} onClick={() => openProcess(c)}>
              {hot && <span className="cp2-hot-badge"><AlertTriangle size={11} /> 已被催办 {c.remindCount} 次</span>}
              <div className="cp2-card-head">
                <span className="cp2-no">{c.complaintNo}</span>
                <span className={`cp2-status ${st.cls}`}>{st.text}</span>
              </div>
              <div className="cp2-member">
                {c.source === '运营提交' ? '运营提交' : (c.memberName || '会员')}
                {c.memberPhone ? ` · ${c.memberPhone}` : ''}
              </div>
              <div className="cp2-content">{c.content || '（仅图片）'}</div>
              {(c.images || []).length > 0 && (
                <div className="cp2-imgs">
                  {c.images!.map((img, i) => <img key={i} src={img} className="cp2-img" alt="" />)}
                </div>
              )}
              <div className="cp2-card-foot">
                <span className="cp2-time"><Clock size={12} /> {c.createdAt}</span>
                {c.status === '已提交' && <span className="cp2-go">去处理 →</span>}
                {c.status === '已处理' && <span className="cp2-go">查看详情 →</span>}
                {c.status === '已完成' && (
                  <span className="cp2-finish"><CheckCircle size={12} /> {c.confirmedBy}</span>
                )}
              </div>
              {c.status !== '已提交' && c.processContent && (
                <div className="cp2-process"><CheckCircle size={12} /> {c.processContent}</div>
              )}
            </div>
          )
        })}
      </div>

      {/* 提交处理结果弹层 */}
      <Popup
        visible={!!processItem}
        onMaskClick={() => setProcessItem(null)}
        bodyStyle={{ borderTopLeftRadius: 16, borderTopRightRadius: 16, maxHeight: '82vh', overflowY: 'auto', padding: '16px' }}
      >
        {processItem && (
          <div className="cp2-form">
            <div className="cp2-form-title">提交处理结果</div>
            <div className="cp2-form-no">{processItem.complaintNo}</div>
            <div className="cp2-origin">
              <div className="cp2-origin-label">会员投诉</div>
              <div className="cp2-origin-text">{processItem.content || '（仅图片）'}</div>
              {(processItem.images || []).length > 0 && (
                <div className="cp2-imgs">
                  {processItem.images!.map((img, i) => <img key={i} src={img} className="cp2-img" alt="" />)}
                </div>
              )}
              {(processItem.remindCount || 0) > 0 && (
                <div className="cp2-remind-tag"><AlertTriangle size={11} /> 会员已催办 {processItem.remindCount} 次，请尽快处理</div>
              )}
            </div>
            <label className="cp2-field-label">处理描述</label>
            <textarea
              className="cp2-textarea"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="请描述整改措施与处理结果"
              rows={4}
            />
            <label className="cp2-field-label">整改图片（最多3张）</label>
            <ImageUploader
              upload={mockUpload}
              value={fileList}
              onChange={(files) => setFileList(files.map((f) => ({ url: f.url })))}
              maxCount={3}
              style={{ '--cell-size': '76px' }}
            />
            <button
              className={`cp2-submit-btn ${submitting ? 'disabled' : ''}`}
              onClick={handleSubmit}
            >
              提交处理结果
            </button>
          </div>
        )}
      </Popup>

      <style>{`
        .complaints-page { background: #f6f7fb; min-height: 100vh; padding-bottom: 24px; }
        .cp2-head { display: flex; align-items: center; gap: 7px; padding: 14px 16px; background: #fff; font-size: 16px; font-weight: 800; color: #0f172a; }
        .cp2-shop { margin-left: auto; font-size: 12px; font-weight: 500; color: #94a3b8; }
        .cp2-stats { display: flex; gap: 10px; padding: 12px 16px 0; }
        .cp2-stat { flex: 1; background: #fff; border-radius: 12px; padding: 12px 0; text-align: center; }
        .cp2-stat-num { display: block; font-size: 20px; font-weight: 900; color: #0f172a; }
        .cp2-stat-num.warn { color: #ea580c; }
        .cp2-stat-num.accent { color: #4f46e5; }
        .cp2-stat-label { font-size: 11px; color: #94a3b8; }
        .cp2-list { padding: 12px 16px; display: flex; flex-direction: column; gap: 10px; }
        .cp2-card { background: #fff; border-radius: 14px; padding: 14px; cursor: pointer; box-shadow: 0 1px 4px rgba(15,23,42,.05); position: relative; }
        .cp2-card.hot { border: 1px solid #fdba74; }
        .cp2-hot-badge { position: absolute; top: 12px; right: 12px; display: inline-flex; align-items: center; gap: 3px; font-size: 10px; color: #ea580c; background: #fff7ed; border: 1px solid #fdba74; border-radius: 999px; padding: 2px 8px; }
        .cp2-card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; padding-right: 88px; }
        .cp2-no { font-size: 12px; color: #94a3b8; }
        .cp2-status { font-size: 11px; font-weight: 700; border-radius: 999px; padding: 2px 10px; }
        .st-pending { background: #fef3c7; color: #b45309; }
        .st-done { background: #dbeafe; color: #1d4ed8; }
        .st-finish { background: #dcfce7; color: #15803d; }
        .cp2-member { font-size: 12px; color: #64748b; margin-bottom: 6px; }
        .cp2-content { font-size: 13px; color: #0f172a; line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .cp2-imgs { display: flex; gap: 6px; margin-top: 8px; flex-wrap: wrap; }
        .cp2-img { width: 56px; height: 56px; object-fit: cover; border-radius: 8px; }
        .cp2-card-foot { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; font-size: 11px; color: #94a3b8; }
        .cp2-time { display: inline-flex; align-items: center; gap: 3px; }
        .cp2-go { color: #6366f1; font-weight: 600; }
        .cp2-finish { display: inline-flex; align-items: center; gap: 3px; color: #15803d; }
        .cp2-process { margin-top: 8px; font-size: 12px; color: #15803d; background: #f0fdf4; border-radius: 8px; padding: 7px 9px; display: flex; align-items: flex-start; gap: 4px; }
        .cp2-empty { background: #fff; border-radius: 14px; padding: 40px 0; text-align: center; color: #94a3b8; }
        .cp2-empty p { font-size: 13px; margin-top: 10px; }
        .cp2-form-title { font-size: 16px; font-weight: 800; color: #0f172a; }
        .cp2-form-no { font-size: 12px; color: #94a3b8; margin: 4px 0 12px; }
        .cp2-origin { background: #f8fafc; border-radius: 10px; padding: 10px 12px; margin-bottom: 12px; }
        .cp2-origin-label { font-size: 11px; font-weight: 700; color: #64748b; margin-bottom: 4px; }
        .cp2-origin-text { font-size: 13px; color: #0f172a; line-height: 1.5; }
        .cp2-remind-tag { margin-top: 8px; font-size: 11px; color: #ea580c; background: #fff7ed; border-radius: 8px; padding: 6px 8px; display: flex; align-items: center; gap: 4px; }
        .cp2-field-label { display: block; font-size: 13px; font-weight: 700; color: #0f172a; margin: 12px 0 8px; }
        .cp2-textarea { width: 100%; border: 1px solid #e2e8f0; border-radius: 10px; resize: none; font-size: 13px; line-height: 1.6; color: #0f172a; outline: none; min-height: 84px; padding: 10px; }
        .cp2-submit-btn { width: 100%; margin-top: 16px; border: none; background: linear-gradient(135deg, #f97316, #ea580c); color: #fff; border-radius: 999px; padding: 12px 0; font-size: 15px; font-weight: 700; cursor: pointer; }
        .cp2-submit-btn.disabled { opacity: .6; }
      `}</style>
    </div>
  )
}
