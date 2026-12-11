import { useState, useRef } from 'react'
import { Toast, PullToRefresh } from 'antd-mobile'
import {
  Store, Phone, MapPin, Pencil, Check, X, ToggleRight, ToggleLeft,
  RefreshCw, Camera, ImagePlus, Trash2, Plus, UtensilsCrossed,
  Clock, DollarSign, BookOpen, ChefHat, Link2,
} from 'lucide-react'

// ================ 类型定义 ================
interface ShopDish {
  id: string
  name: string
  price: number
  image: string   // base64 或占位
  desc: string
}

interface ShopProfile {
  name: string
  phone: string
  dialNumber: string     // 一键拨号（可与 phone 不同）
  address: string
  businessHours: string
  avgCost: number
  status: 'online' | 'offline'
  cuisines: string[]
  logo: string           // base64
  banner: string         // base64
  story: string
  dishes: ShopDish[]
}

// localStorage key（商户写入，会员端 ShopDetail 读取）
const LS_SHOP = 'shop_profile_current'
const CUISINE_OPTIONS = ['川菜', '湘菜', '粤菜', '日料', '韩餐', '火锅', '烧烤', '咖啡茶饮', '烘焙甜品', '快餐', '西餐', '海鲜']

// ================ seed 初始数据 ================
function seedShop(): ShopProfile {
  const now = Date.now()
  return {
    name: '泓盈·洋湖公寓 · 湘菜小院',
    phone: '0731-88888888',
    dialNumber: '073188888888',
    address: '湖南省长沙市岳麓区岳麓大道 88 号泓盈·洋湖公寓 8 栋 2 层',
    businessHours: '10:00 - 22:00',
    avgCost: 88,
    status: 'online',
    cuisines: ['湘菜', '川菜'],
    logo: '',
    banner: '',
    story: '10 年湘味传承，主打地道家常湘菜，选用本地新鲜食材，明档厨房看得见的美味。',
    dishes: [
      { id: `d1-${now}`, name: '招牌剁椒鱼头', price: 128, image: '', desc: '新鲜雄鱼头 + 手工剁椒，蒸 15 分钟' },
      { id: `d2-${now}`, name: '小炒黄牛肉', price: 68, image: '', desc: '招牌下饭菜，嫩滑牛肉 + 小米椒' },
      { id: `d3-${now}`, name: '干锅花菜', price: 38, image: '', desc: '家常干锅系列，微辣' },
    ],
  }
}

function loadShop(): ShopProfile {
  try {
    const raw = localStorage.getItem(LS_SHOP)
    if (raw) {
      const p = JSON.parse(raw) as ShopProfile
      // 补字段
      return { ...seedShop(), ...p }
    }
  } catch {}
  const s = seedShop()
  localStorage.setItem(LS_SHOP, JSON.stringify(s))
  return s
}

function saveShop(p: ShopProfile) {
  localStorage.setItem(LS_SHOP, JSON.stringify(p))
}

function readImageAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (file.size > 1024 * 1024) { reject(new Error('图片请小于 1MB')); return }
    const r = new FileReader()
    r.onload = () => resolve(r.result as string)
    r.onerror = () => reject(r.error)
    r.readAsDataURL(file)
  })
}

// ================ 主组件 ================
export default function ShopInfo() {
  const [data, setData] = useState<ShopProfile>(() => loadShop())
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [tab, setTab] = useState<'basic' | 'dishes'>('basic')
  const [form, setForm] = useState<ShopProfile>(() => loadShop())
  const dishImgRefs = useRef<Record<string, HTMLInputElement | null>>({})

  function startEdit() {
    setForm(JSON.parse(JSON.stringify(data)))
    setEditing(true)
  }

  function cancelEdit() {
    setForm(JSON.parse(JSON.stringify(data)))
    setEditing(false)
  }

  function patch<K extends keyof ShopProfile>(key: K, v: ShopProfile[K]) {
    setForm(prev => ({ ...prev, [key]: v }))
  }

  async function saveEdit() {
    if (!form.name.trim()) { Toast.show({ content: '请输入店铺名称', icon: 'fail' }); return }
    if (!form.phone.trim()) { Toast.show({ content: '请输入联系电话', icon: 'fail' }); return }
    if (form.avgCost < 0) { Toast.show({ content: '人均消费不能为负', icon: 'fail' }); return }

    setSaving(true)
    await new Promise(r => setTimeout(r, 300))
    // 默认拨号号 = 电话
    if (!form.dialNumber.trim()) form.dialNumber = form.phone.replace(/\D/g, '')
    saveShop(form)
    setData(JSON.parse(JSON.stringify(form)))
    setEditing(false)
    setSaving(false)
    Toast.show({ content: '已保存，顾客端将同步更新', icon: 'success' })
  }

  async function handleFile(key: 'logo' | 'banner', file?: File) {
    if (!file) return
    try {
      const b64 = await readImageAsBase64(file)
      patch(key, b64)
    } catch (e: any) {
      Toast.show({ content: e.message || '图片读取失败', icon: 'fail' })
    }
  }

  // -------- 菜品增删 --------
  function addDish() {
    patch('dishes', [
      ...form.dishes,
      { id: `d-${Date.now()}`, name: '', price: 0, image: '', desc: '' },
    ])
  }
  function updateDish(id: string, patchD: Partial<ShopDish>) {
    patch('dishes', form.dishes.map(d => d.id === id ? { ...d, ...patchD } : d))
  }
  function removeDish(id: string) {
    patch('dishes', form.dishes.filter(d => d.id !== id))
  }
  async function handleDishImg(id: string, file?: File) {
    if (!file) return
    try {
      const b64 = await readImageAsBase64(file)
      updateDish(id, { image: b64 })
    } catch (e: any) {
      Toast.show({ content: e.message || '图片读取失败', icon: 'fail' })
    }
  }

  return (
    <div className="page shop-info-page">
      <PullToRefresh onRefresh={async () => { setData(loadShop()); setForm(loadShop()) }}>
        {/* Header */}
        <div className="si-header">
          <div className="si-header-mark"><Store size={28} strokeWidth={2} /></div>
          <h1 className="si-title">店铺宣传资料</h1>
          <p className="si-sub">顾客在小程序"店铺导览"中看到的内容</p>
        </div>

        {/* Tabs（仅编辑态显示） */}
        {editing && (
          <div className="si-tabs">
            <button className={`si-tab ${tab === 'basic' ? 'active' : ''}`} onClick={() => setTab('basic')}>基础信息</button>
            <button className={`si-tab ${tab === 'dishes' ? 'active' : ''}`} onClick={() => setTab('dishes')}>
              推荐菜品 <span className="si-tab-count">{form.dishes.length}</span>
            </button>
          </div>
        )}

        {/* 顶部操作 */}
        <div className="si-top-bar">
          {!editing ? (
            <button className="si-edit-btn si-edit-btn--primary" onClick={startEdit}>
              <Pencil size={14} /> 开始编辑
            </button>
          ) : (
            <div className="si-edit-actions">
              <button className="si-edit-btn si-edit-btn--ghost" onClick={cancelEdit} disabled={saving}>
                <X size={14} /> 取消
              </button>
              <button className="si-edit-btn si-edit-btn--primary" onClick={saveEdit} disabled={saving}>
                <Check size={14} /> {saving ? '保存中…' : '保存全部'}
              </button>
            </div>
          )}
        </div>

        {/* ========== Tab 1：基础信息 ========== */}
        {(!editing || tab === 'basic') && (
          <div className="si-card">
            {/* Banner 预览/编辑 */}
            <div className="si-banner-wrap">
              {(editing ? form.banner : data.banner) ? (
                <img className="si-banner" src={editing ? form.banner : data.banner} alt="banner" />
              ) : (
                <div className="si-banner si-banner-empty">
                  <ImagePlus size={28} />
                  <span>{editing ? '点击上传品牌 Banner（3:1 横幅）' : '暂无品牌 Banner'}</span>
                </div>
              )}
              {editing && (
                <label className="si-banner-upload">
                  <Camera size={14} /> 上传 Banner
                  <input type="file" accept="image/*" hidden onChange={e => handleFile('banner', e.target.files?.[0])} />
                </label>
              )}
            </div>

            {/* Logo + 店名 */}
            <div className="si-top-row">
              <div className="si-logo-wrap">
                {(editing ? form.logo : data.logo) ? (
                  <img className="si-logo" src={editing ? form.logo : data.logo} alt="logo" />
                ) : (
                  <div className="si-logo si-logo-empty"><Store size={22} /></div>
                )}
                {editing && (
                  <label className="si-logo-upload">
                    <Camera size={11} />
                    <input type="file" accept="image/*" hidden onChange={e => handleFile('logo', e.target.files?.[0])} />
                  </label>
                )}
              </div>
              <div className="si-top-meta">
                {editing ? (
                  <input className="si-name-input" value={form.name} onChange={e => patch('name', e.target.value)} placeholder="门店名称" />
                ) : (
                  <h2 className="si-name">{data.name}</h2>
                )}
                {editing ? (
                  <input className="si-hours-input" value={form.businessHours} onChange={e => patch('businessHours', e.target.value)} placeholder="营业时间 例：10:00-22:00" />
                ) : (
                  <div className="si-hours"><Clock size={12} /> {data.businessHours || '未设置营业时间'}</div>
                )}
              </div>
            </div>

            {/* 菜系 tag */}
            <div className="si-field-block">
              <label className="si-field-label"><UtensilsCrossed size={13} /> 菜系</label>
              {editing ? (
                <div className="si-cuisine-grid">
                  {CUISINE_OPTIONS.map(c => {
                    const on = form.cuisines.includes(c)
                    return (
                      <button key={c} type="button"
                        className={`si-cuisine-chip ${on ? 'on' : ''}`}
                        onClick={() => patch('cuisines', on ? form.cuisines.filter(x => x !== c) : [...form.cuisines, c])}
                      >{c}</button>
                    )
                  })}
                </div>
              ) : (
                <div className="si-tag-row">
                  {(data.cuisines.length ? data.cuisines : ['未设置']).map(c => <span key={c} className="si-tag">{c}</span>)}
                </div>
              )}
            </div>

            {/* 人均消费 */}
            <div className="si-field-block">
              <label className="si-field-label"><DollarSign size={13} /> 人均消费（元/人）</label>
              {editing ? (
                <input className="si-num-input" type="number" min={0} value={form.avgCost} onChange={e => patch('avgCost', Number(e.target.value) || 0)} />
              ) : (
                <div className="si-readonly">¥{data.avgCost || 0} / 人</div>
              )}
            </div>

            {/* 联系电话 + 一键拨号 */}
            <div className="si-field-block">
              <label className="si-field-label"><Phone size={13} /> 联系电话</label>
              {editing ? (
                <input className="si-text-input" value={form.phone} onChange={e => patch('phone', e.target.value)} placeholder="例：0731-88888888" />
              ) : (
                <div className="si-readonly">{data.phone || '—'}</div>
              )}
            </div>

            {editing && (
              <div className="si-field-block">
                <label className="si-field-label"><Link2 size={13} /> 一键拨号号码（纯数字，默认=联系电话）</label>
                <input className="si-text-input" value={form.dialNumber} onChange={e => patch('dialNumber', e.target.value.replace(/\D/g, ''))} placeholder="例：073188888888" />
              </div>
            )}

            {/* 店铺地址 */}
            <div className="si-field-block">
              <label className="si-field-label"><MapPin size={13} /> 店铺地址</label>
              {editing ? (
                <textarea className="si-textarea" rows={2} value={form.address} onChange={e => patch('address', e.target.value)} placeholder="详细地址" />
              ) : (
                <div className="si-readonly">{data.address || '—'}</div>
              )}
            </div>

            {/* 品牌故事 */}
            <div className="si-field-block">
              <label className="si-field-label"><BookOpen size={13} /> 品牌故事</label>
              {editing ? (
                <textarea className="si-textarea" rows={3} maxLength={200}
                  value={form.story} onChange={e => patch('story', e.target.value)}
                  placeholder="介绍一下你的门店，顾客会在导览页看到..."
                />
              ) : (
                <div className="si-story">{data.story || '暂无品牌故事'}</div>
              )}
            </div>

            {/* 营业状态 */}
            <div className="si-field-block">
              <label className="si-field-label">营业状态</label>
              {editing ? (
                <div className="si-status-toggle">
                  <button type="button" className={`si-status-chip ${form.status === 'online' ? 'active' : ''}`} onClick={() => patch('status', 'online')} disabled={saving}>
                    <ToggleRight size={15} /> 营业中
                  </button>
                  <button type="button" className={`si-status-chip ${form.status === 'offline' ? 'active' : ''}`} onClick={() => patch('status', 'offline')} disabled={saving}>
                    <ToggleLeft size={15} /> 休息中
                  </button>
                </div>
              ) : (
                <span className={`si-status-badge ${data.status === 'online' ? 'online' : 'offline'}`}>
                  {data.status === 'online' ? '● 营业中' : '○ 休息中'}
                </span>
              )}
            </div>
          </div>
        )}

        {/* ========== Tab 2：推荐菜品 ========== */}
        {(editing && tab === 'dishes') && (
          <div className="si-card">
            <div className="si-card-head">
              <div className="si-section-title"><ChefHat size={15} /> 推荐菜品</div>
              <button className="si-add-btn" onClick={addDish}><Plus size={14} /> 添加</button>
            </div>

            {form.dishes.length === 0 ? (
              <div className="si-empty-dishes">
                <ChefHat size={36} />
                <p>还没有添加推荐菜品</p>
                <button className="si-add-btn si-add-btn--lg" onClick={addDish}><Plus size={16} /> 添加第一道</button>
              </div>
            ) : (
              <div className="si-dish-list">
                {form.dishes.map((d, idx) => (
                  <div key={d.id} className="si-dish-item">
                    <div className="si-dish-idx">#{idx + 1}</div>

                    {/* 菜品图片 */}
                    <div className="si-dish-img-wrap">
                      {d.image ? (
                        <img className="si-dish-img" src={d.image} alt={d.name} />
                      ) : (
                        <div className="si-dish-img si-dish-img-empty"><UtensilsCrossed size={18} /></div>
                      )}
                      <label className="si-dish-img-btn">
                        <Camera size={10} />
                        <input type="file" accept="image/*" hidden ref={el => dishImgRefs.current[d.id] = el}
                          onChange={e => handleDishImg(d.id, e.target.files?.[0])} />
                      </label>
                    </div>

                    {/* 菜品字段 */}
                    <div className="si-dish-fields">
                      <input className="si-dish-name" value={d.name} onChange={e => updateDish(d.id, { name: e.target.value })} placeholder="菜品名称" />
                      <div className="si-dish-sub">
                        <span className="si-dish-price-prefix">¥</span>
                        <input className="si-dish-price" type="number" min={0} value={d.price} onChange={e => updateDish(d.id, { price: Number(e.target.value) || 0 })} />
                      </div>
                      <textarea className="si-dish-desc" rows={2} value={d.desc} onChange={e => updateDish(d.id, { desc: e.target.value })} placeholder="菜品描述（可选）" />
                    </div>

                    <button className="si-dish-del" onClick={() => removeDish(d.id)} title="删除">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 非编辑态的菜品列表（只读） */}
        {!editing && data.dishes.length > 0 && (
          <div className="si-card">
            <div className="si-card-head">
              <div className="si-section-title"><ChefHat size={15} /> 推荐菜品（{data.dishes.length}）</div>
            </div>
            <div className="si-dish-preview">
              {data.dishes.map(d => (
                <div key={d.id} className="si-dish-preview-card">
                  <div className="si-dish-preview-img">
                    {d.image ? <img src={d.image} alt={d.name} /> : <UtensilsCrossed size={20} />}
                  </div>
                  <div className="si-dish-preview-name">{d.name || '未命名菜品'}</div>
                  <div className="si-dish-preview-price">¥{d.price}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {!editing && (
          <p className="si-tip"><RefreshCw size={12} /> 保存后顾客在"店铺导览 → 门店详情"中即可看到最新内容</p>
        )}
      </PullToRefresh>

      {/* ================ 内联样式 ================ */}
      <style>{`
        .shop-info-page { padding-bottom: 24px; }
        .si-header { text-align: center; padding: 14px 4px 18px; }
        .si-header-mark { width: 64px; height: 64px; border-radius: 20px; margin: 0 auto 14px;
          background: linear-gradient(135deg, #1e3a8a, #0f172a); display: flex; align-items: center; justify-content: center;
          box-shadow: 0 12px 28px rgba(15,23,42,0.28); color: #fff; }
        .si-title { font-size: 20px; font-weight: 700; color: #0f172a; }
        .si-sub { margin-top: 4px; font-size: 12px; color: #64748b; }

        .si-tabs { display: flex; gap: 6px; padding: 8px 14px; }
        .si-tab { flex: 1; padding: 10px 0; border-radius: 10px; font-size: 13px; font-weight: 600;
          background: #f1f5f9; color: #475569; border: none; cursor: pointer; transition: all .15s; }
        .si-tab.active { background: #1e3a8a; color: #fff; box-shadow: 0 4px 12px rgba(30,58,138,0.25); }
        .si-tab-count { margin-left: 4px; background: rgba(255,255,255,.25); border-radius: 10px; padding: 1px 7px; font-size: 11px; }

        .si-top-bar { padding: 0 14px 12px; display: flex; justify-content: flex-end; }
        .si-edit-btn { display: inline-flex; align-items: center; gap: 5px; font-size: 13px; font-weight: 600;
          padding: 8px 14px; border-radius: 999px; border: none; cursor: pointer; transition: transform .15s; }
        .si-edit-btn:active { transform: scale(.96); }
        .si-edit-btn:disabled { opacity: .6; }
        .si-edit-btn--primary { background: #1e3a8a; color: #fff; box-shadow: 0 4px 12px rgba(30,58,138,0.25); }
        .si-edit-btn--ghost { background: #fff; color: #475569; border: 1px solid #e2e8f0; }
        .si-edit-actions { display: flex; gap: 8px; }

        .si-card { margin: 0 14px 16px; padding: 16px; background: #fff; border-radius: 16px;
          box-shadow: 0 2px 10px rgba(15,23,42,0.05); }
        .si-card-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
        .si-section-title { display: flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 700; color: #0f172a; }

        /* Banner */
        .si-banner-wrap { position: relative; margin: -16px -16px 16px; }
        .si-banner { width: 100%; height: 140px; object-fit: cover; background: #f1f5f9; display: block; }
        .si-banner-empty { display: flex; flex-direction: column; align-items: center; justify-content: center;
          gap: 8px; color: #94a3b8; font-size: 12px; border-bottom: 1px solid #e2e8f0; }
        .si-banner-upload { position: absolute; right: 10px; bottom: 10px;
          display: inline-flex; align-items: center; gap: 4px; padding: 6px 10px; border-radius: 8px;
          background: rgba(15,23,42,.75); color: #fff; font-size: 11px; cursor: pointer; }

        /* Logo */
        .si-top-row { display: flex; gap: 14px; margin-bottom: 14px; }
        .si-logo-wrap { position: relative; flex-shrink: 0; }
        .si-logo { width: 64px; height: 64px; border-radius: 16px; object-fit: cover; }
        .si-logo-empty { background: linear-gradient(135deg, #1e3a8a, #0f172a); color: #fff; display: flex; align-items: center; justify-content: center; }
        .si-logo-upload { position: absolute; right: -4px; bottom: -4px;
          width: 24px; height: 24px; border-radius: 50%; background: #1e3a8a; color: #fff;
          display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 2px 6px rgba(0,0,0,.2); }
        .si-top-meta { flex: 1; min-width: 0; }
        .si-name { font-size: 17px; font-weight: 700; color: #0f172a; margin: 0 0 4px; }
        .si-name-input { width: 100%; font-size: 17px; font-weight: 700; border: none; border-bottom: 1px solid #e2e8f0;
          padding: 4px 0; outline: none; background: transparent; color: #0f172a; }
        .si-hours { display: inline-flex; align-items: center; gap: 4px; font-size: 12px; color: #64748b; }
        .si-hours-input { width: 100%; font-size: 12px; border: none; border-bottom: 1px solid #e2e8f0;
          padding: 4px 0; outline: none; background: transparent; color: #475569; }

        /* 字段块 */
        .si-field-block { margin-bottom: 16px; }
        .si-field-label { display: inline-flex; align-items: center; gap: 5px;
          font-size: 12px; font-weight: 600; color: #64748b; margin-bottom: 8px; }
        .si-text-input, .si-textarea, .si-num-input {
          width: 100%; padding: 10px 12px; background: #f8fafc; border: 1.5px solid #e2e8f0;
          border-radius: 10px; font-size: 14px; color: #0f172a; outline: none; font-family: inherit;
          transition: border-color .15s;
        }
        .si-text-input:focus, .si-textarea:focus, .si-num-input:focus { border-color: #1e3a8a; background: #fff; }
        .si-textarea { resize: none; line-height: 1.5; }
        .si-num-input { max-width: 160px; }
        .si-readonly { padding: 8px 12px; background: #f8fafc; border-radius: 10px; font-size: 14px; color: #0f172a; }
        .si-story { padding: 10px 12px; background: #f8fafc; border-radius: 10px; font-size: 13px;
          color: #475569; line-height: 1.6; white-space: pre-wrap; }

        /* 菜系 */
        .si-cuisine-grid { display: flex; flex-wrap: wrap; gap: 8px; }
        .si-cuisine-chip { padding: 6px 14px; border-radius: 999px; font-size: 12px; font-weight: 500;
          background: #f1f5f9; color: #475569; border: 1px solid transparent; cursor: pointer; }
        .si-cuisine-chip.on { background: #dbeafe; color: #1e3a8a; border-color: #1e3a8a; }
        .si-tag-row { display: flex; flex-wrap: wrap; gap: 6px; }
        .si-tag { padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 500;
          background: #dbeafe; color: #1e3a8a; }

        /* 营业状态 */
        .si-status-toggle { display: flex; gap: 10px; }
        .si-status-chip { flex: 1; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
          padding: 10px 0; border-radius: 10px; background: #f8fafc; border: 1.5px solid #e2e8f0;
          font-size: 13px; font-weight: 600; color: #64748b; cursor: pointer; transition: all .15s; }
        .si-status-chip.active { background: #dcfce7; border-color: #16a34a; color: #16a34a; }
        .si-status-badge { font-size: 13px; font-weight: 600; padding: 4px 12px; border-radius: 999px; }
        .si-status-badge.online { background: #dcfce7; color: #16a34a; }
        .si-status-badge.offline { background: #fef3c7; color: #d97706; }

        /* 菜品 */
        .si-add-btn { display: inline-flex; align-items: center; gap: 4px; padding: 7px 12px;
          border-radius: 999px; background: #1e3a8a; color: #fff; font-size: 12px; font-weight: 600;
          border: none; cursor: pointer; }
        .si-add-btn:active { transform: scale(.96); }
        .si-add-btn--lg { padding: 10px 18px; font-size: 14px; margin-top: 12px; }
        .si-empty-dishes { text-align: center; padding: 24px 16px; color: #94a3b8; }
        .si-empty-dishes p { margin: 10px 0 0; font-size: 13px; }
        .si-dish-list { display: flex; flex-direction: column; gap: 12px; }
        .si-dish-item { display: flex; gap: 10px; padding: 12px; background: #f8fafc; border-radius: 12px; position: relative; }
        .si-dish-idx { position: absolute; top: -8px; left: 8px; background: #1e3a8a; color: #fff;
          font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 10px; }
        .si-dish-img-wrap { position: relative; flex-shrink: 0; margin-top: 10px; }
        .si-dish-img { width: 64px; height: 64px; border-radius: 10px; object-fit: cover; }
        .si-dish-img-empty { background: linear-gradient(135deg,#1e3a8a,#0f172a); color: #fff; display: flex; align-items: center; justify-content: center; }
        .si-dish-img-btn { position: absolute; right: -4px; bottom: -4px;
          width: 22px; height: 22px; border-radius: 50%; background: #1e3a8a; color: #fff;
          display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 2px 4px rgba(0,0,0,.2); }
        .si-dish-fields { flex: 1; display: flex; flex-direction: column; gap: 6px; min-width: 0; }
        .si-dish-name { width: 100%; padding: 6px 8px; background: #fff; border: 1px solid #e2e8f0; border-radius: 8px;
          font-size: 14px; font-weight: 600; color: #0f172a; outline: none; }
        .si-dish-sub { display: flex; align-items: center; gap: 4px; }
        .si-dish-price-prefix { font-size: 13px; font-weight: 600; color: #ef4444; }
        .si-dish-price { width: 80px; padding: 5px 8px; background: #fff; border: 1px solid #e2e8f0; border-radius: 8px;
          font-size: 13px; font-weight: 700; color: #ef4444; outline: none; }
        .si-dish-desc { width: 100%; padding: 6px 8px; background: #fff; border: 1px solid #e2e8f0; border-radius: 8px;
          font-size: 12px; color: #64748b; outline: none; resize: none; font-family: inherit; }
        .si-dish-del { position: absolute; top: 12px; right: 12px; width: 30px; height: 30px;
          border-radius: 8px; background: #fef2f2; color: #ef4444; border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center; }
        .si-dish-del:active { background: #fee2e2; }

        /* 菜品预览（非编辑态） */
        .si-dish-preview { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
        .si-dish-preview-card { background: #f8fafc; border-radius: 10px; padding: 8px; text-align: center; }
        .si-dish-preview-img { width: 100%; aspect-ratio: 1; border-radius: 8px; overflow: hidden;
          background: linear-gradient(135deg,#1e3a8a,#0f172a); color: #fff;
          display: flex; align-items: center; justify-content: center; margin-bottom: 6px; }
        .si-dish-preview-img img { width: 100%; height: 100%; object-fit: cover; }
        .si-dish-preview-name { font-size: 12px; font-weight: 600; color: #0f172a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .si-dish-preview-price { font-size: 13px; font-weight: 700; color: #ef4444; margin-top: 2px; }

        .si-tip { margin-top: 10px; text-align: center; font-size: 11px; color: #94a3b8;
          display: flex; align-items: center; justify-content: center; gap: 4px; }
      `}</style>
    </div>
  )
}
