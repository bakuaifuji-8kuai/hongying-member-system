/**
 * 会员端 - 门店详情页
 *
 * 数据来源：localStorage.shop_profile_current（商户端 ShopInfo 写入）
 *          + localStorage.shop_coupons_current（本店优惠券，平台发布）
 *          + localStorage.shop_activities_current（本店活动，平台发布）
 *
 * 一键拨号：<a href="tel:xxx">
 */
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ActionSheet } from 'antd-mobile'
import { ChevronLeft, Phone, MapPin, Clock, UtensilsCrossed,
  Star, Ticket, CalendarDays, ChefHat, BookOpen, Flag, Navigation } from 'lucide-react'

// ========== 类型 ==========
interface ShopDish { id: string; name: string; price: number; image: string; desc: string }
interface ShopProfile {
  name: string; phone: string; dialNumber: string; address: string; businessHours: string
  avgCost: number; status: 'online' | 'offline'; cuisines: string[]
  logo: string; banner: string; story: string; dishes: ShopDish[]
  /** 门店经纬度（后台组织架构维护），用于调起手机地图导航 */
  longitude?: number; latitude?: number
}
interface ShopCoupon { id: string; title: string; discount: string; tag: string }
interface ShopActivity { id: string; title: string; date: string; status: string }

const LS_SHOP = 'shop_profile_current'
const LS_COUPONS = 'shop_coupons_current'
const LS_ACTIVITIES = 'shop_activities_current'

// ========== seed ==========
function seedShop(): ShopProfile {
  const now = Date.now()
  return {
    name: '泓盈·洋湖公寓 · 湘菜小院',
    phone: '0731-88888888',
    dialNumber: '073188888888',
    address: '湖南省长沙市岳麓区岳麓大道 88 号泓盈·洋湖公寓 8 栋 2 层',
    longitude: 112.9412, latitude: 28.1455,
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
function seedCoupons(): ShopCoupon[] {
  return [
    { id: 'c1', title: '满 100 减 20', discount: '20', tag: '满减券' },
    { id: 'c2', title: '新人到店礼', discount: '50', tag: '到店礼' },
  ]
}
function seedActivities(): ShopActivity[] {
  return [
    { id: 'a1', title: '周末全场 8 折', date: '每周六/日', status: '进行中' },
    { id: 'a2', title: '生日月 7.5 折', date: '2026-02 整月', status: '进行中' },
  ]
}

function load<T>(key: string, seed: () => T): T {
  try {
    const raw = localStorage.getItem(key)
    if (raw) return JSON.parse(raw) as T
  } catch {}
  const s = seed(); localStorage.setItem(key, JSON.stringify(s)); return s
}

// ========== 主组件 ==========
export default function ShopDetail() {
  const navigate = useNavigate()

  const [shop] = useState<ShopProfile>(() => load<ShopProfile>(LS_SHOP, seedShop))
  const [coupons] = useState<ShopCoupon[]>(() => load<ShopCoupon[]>(LS_COUPONS, seedCoupons))
  const [activities] = useState<ShopActivity[]>(() => load<ShopActivity[]>(LS_ACTIVITIES, seedActivities))

  const online = shop.status === 'online'
  const bannerBg = shop.banner ? shop.banner : 'linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)'

  // ===== 地图导航：调起手机自带地图 App（高德/腾讯/百度 H5 URI，纯静态无需密钥） =====
  const [mapSheetVisible, setMapSheetVisible] = useState(false)
  const hasCoord = shop.longitude !== undefined && shop.latitude !== undefined

  function openMapNav(app: string) {
    const lng = shop.longitude!
    const lat = shop.latitude!
    const name = encodeURIComponent(shop.name)
    const url =
      app === 'amap'
        ? `https://uri.amap.com/navigation?to=${lng},${lat},${name}&mode=car&src=hongying&callnative=1`
        : app === 'qq'
          ? `https://apis.map.qq.com/uri/v1/routeplan?type=drive&to=${name}&tocoord=${lat},${lng}&referer=hongying`
          : `https://api.map.baidu.com/direction?destination=latlng:${lat},${lng}|name:${name}&mode=driving&region=长沙&output=html&src=hongying`
    window.location.href = url
  }

  const mapActions = [
    { text: '高德地图', key: 'amap' },
    { text: '腾讯地图', key: 'qq' },
    { text: '百度地图', key: 'baidu' },
  ]

  return (
    <div className="page shop-detail">
      {/* 顶部返回 */}
      <button className="sd-back" onClick={() => navigate(-1)} aria-label="返回">
        <ChevronLeft size={22} />
      </button>

      {/* Banner 头图 */}
      <div className="sd-banner" style={shop.banner ? { backgroundImage: `url(${shop.banner})` } : { background: bannerBg }}>
        <div className="sd-banner-grad" />
        <div className="sd-banner-content">
          <div className="sd-banner-top">
            {shop.logo ? (
              <img className="sd-logo" src={shop.logo} alt={shop.name} />
            ) : (
              <div className="sd-logo sd-logo-fallback"><UtensilsCrossed size={22} /></div>
            )}
            <div className="sd-banner-meta">
              <h1 className="sd-shop-name">{shop.name}</h1>
              <div className="sd-banner-tags">
                {shop.cuisines.map(c => <span key={c} className="sd-cuisine-tag">{c}</span>)}
                <span className="sd-star">
                  <Star size={11} fill="currentColor" /> 人均 ¥{shop.avgCost}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 信息卡 */}
      <div className="sd-info-card">
        <div className="sd-info-row">
          <div className="sd-info-icon"><Clock size={16} /></div>
          <div className="sd-info-text">
            <div className="sd-info-label">营业时间</div>
            <div className="sd-info-val">{shop.businessHours || '未设置'}</div>
          </div>
          <span className={`sd-status ${online ? 'online' : 'offline'}`}>
            {online ? '● 营业中' : '○ 休息中'}
          </span>
        </div>

        <div className="sd-info-row" onClick={() => hasCoord && setMapSheetVisible(true)}>
          <div className="sd-info-icon"><MapPin size={16} /></div>
          <div className="sd-info-text">
            <div className="sd-info-label">门店地址</div>
            <div className="sd-info-val">{shop.address || '未设置'}</div>
          </div>
          {hasCoord && (
            <span className="sd-nav-btn"><Navigation size={13} fill="currentColor" /> 导航</span>
          )}
        </div>

        <a href={`tel:${shop.dialNumber || shop.phone || ''}`} className="sd-info-row sd-call">
          <div className="sd-info-icon sd-icon-call"><Phone size={16} /></div>
          <div className="sd-info-text">
            <div className="sd-info-label">联系电话</div>
            <div className="sd-info-val sd-call-val">{shop.phone || '未设置'}</div>
          </div>
          <span className="sd-call-btn"><Phone size={14} fill="currentColor" /> 一键拨号</span>
        </a>
        <div className="sd-info-row sd-complaint" onClick={() => navigate(`/complaint?merchant=${encodeURIComponent(shop.name)}`)}>
          <div className="sd-info-icon sd-icon-complaint"><Flag size={16} /></div>
          <div className="sd-info-text">
            <div className="sd-info-label">投诉与反馈</div>
            <div className="sd-info-val">对该商户有任何问题都可以告诉我们</div>
          </div>
          <span className="sd-call-btn sd-complaint-btn"><Flag size={14} /> 我要投诉</span>
        </div>
      </div>

      {/* 品牌故事 */}
      {shop.story && (
        <div className="sd-section">
          <div className="sd-section-head"><BookOpen size={15} /> 品牌故事</div>
          <div className="sd-story">{shop.story}</div>
        </div>
      )}

      {/* 推荐菜品 */}
      {shop.dishes.length > 0 && (
        <div className="sd-section">
          <div className="sd-section-head"><ChefHat size={15} /> 推荐菜品（{shop.dishes.length}）</div>
          <div className="sd-dishes-scroll">
            {shop.dishes.map(d => (
              <div key={d.id} className="sd-dish-card">
                <div className="sd-dish-img">
                  {d.image ? <img src={d.image} alt={d.name} /> : <UtensilsCrossed size={22} />}
                </div>
                <div className="sd-dish-name">{d.name || '未命名'}</div>
                {d.desc && <div className="sd-dish-desc">{d.desc}</div>}
                <div className="sd-dish-price">¥{d.price}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 本店优惠券 */}
      {coupons.length > 0 && (
        <div className="sd-section">
          <div className="sd-section-head"><Ticket size={15} /> 本店优惠券</div>
          <div className="sd-coupons">
            {coupons.map(c => (
              <div key={c.id} className="sd-coupon">
                <div className="sd-coupon-left">
                  <div className="sd-coupon-amt"><span>¥</span>{c.discount}</div>
                  <div className="sd-coupon-tag">{c.tag}</div>
                </div>
                <div className="sd-coupon-right">
                  <div className="sd-coupon-title">{c.title}</div>
                  <div className="sd-coupon-get">去领取</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 本店活动 */}
      {activities.length > 0 && (
        <div className="sd-section">
          <div className="sd-section-head"><CalendarDays size={15} /> 本店活动</div>
          <div className="sd-activities">
            {activities.map(a => (
              <div key={a.id} className="sd-activity">
                <div className="sd-activity-dot" />
                <div className="sd-activity-main">
                  <div className="sd-activity-title">{a.title}</div>
                  <div className="sd-activity-date">{a.date}</div>
                </div>
                <span className={`sd-activity-badge ${a.status === '进行中' ? 'on' : ''}`}>{a.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 底部安全区 */}
      <div className="sd-safe" />

      {/* 地图导航选择（高德/腾讯/百度，调起手机地图 App） */}
      <ActionSheet
        visible={mapSheetVisible}
        actions={mapActions}
        extra="选择地图导航到门店"
        cancelText="取消"
        onAction={(node) => { setMapSheetVisible(false); openMapNav(String(node.key)) }}
        onClose={() => setMapSheetVisible(false)}
      />

      {/* 样式 */}
      <style>{`
        .shop-detail { min-height: 100vh; padding-bottom: 24px; background: #f8fafc; position: relative; }

        .sd-back { position: fixed; top: 12px; left: 12px; z-index: 20;
          width: 40px; height: 40px; border-radius: 50%; background: rgba(255,255,255,.9);
          backdrop-filter: blur(10px); border: none; display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 12px rgba(0,0,0,.15); color: #0f172a; cursor: pointer; }

        /* Banner */
        .sd-banner { position: relative; width: 100%; height: 220px; background-size: cover; background-position: center; overflow: hidden; }
        .sd-banner-grad { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.1) 0%, rgba(0,0,0,.55) 100%); }
        .sd-banner-content { position: relative; z-index: 2; padding: 0 16px; display: flex; align-items: flex-end; height: 100%; }
        .sd-banner-top { display: flex; gap: 12px; align-items: flex-end; }
        .sd-logo { width: 56px; height: 56px; border-radius: 14px; object-fit: cover; flex-shrink: 0; background: #fff; box-shadow: 0 4px 12px rgba(0,0,0,.2); }
        .sd-logo-fallback { background: rgba(255,255,255,.2); color: #fff; display: flex; align-items: center; justify-content: center; }
        .sd-banner-meta { padding-bottom: 2px; }
        .sd-shop-name { font-size: 19px; font-weight: 700; color: #fff; margin: 0; text-shadow: 0 1px 4px rgba(0,0,0,.3); }
        .sd-banner-tags { display: flex; align-items: center; gap: 6px; margin-top: 6px; }
        .sd-cuisine-tag { padding: 2px 8px; background: rgba(255,255,255,.2); backdrop-filter: blur(6px);
          border-radius: 999px; font-size: 11px; font-weight: 500; color: #fff; }
        .sd-star { font-size: 11px; font-weight: 600; color: #fde68a; display: inline-flex; align-items: center; gap: 3px; }

        /* 信息卡 */
        .sd-info-card { margin: -18px 14px 16px; position: relative; z-index: 3;
          background: #fff; border-radius: 16px; padding: 4px 16px; box-shadow: 0 8px 24px rgba(15,23,42,.12); }
        .sd-info-row { display: flex; align-items: center; gap: 12px; padding: 14px 0; border-bottom: 1px solid #f1f5f9; text-decoration: none; color: inherit; }
        .sd-info-row:last-child { border-bottom: none; }
        .sd-info-row.sd-call { cursor: pointer; }
        .sd-info-row.sd-call:active { background: #f8fafc; border-radius: 10px; }
        .sd-info-row.sd-complaint { cursor: pointer; margin-top: 8px; }
        .sd-info-row.sd-complaint:active { background: #f8fafc; border-radius: 10px; }
        .sd-icon-complaint { color: #ea580c; }
        .sd-complaint-btn { display: inline-flex; align-items: center; gap: 4px; padding: 6px 12px; border-radius: 999px; background: #fff7ed; color: #ea580c; font-size: 12px; font-weight: 600; }
        .sd-info-icon { width: 32px; height: 32px; border-radius: 10px; background: #eff6ff; color: #1e3a8a;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .sd-icon-call { background: #dcfce7; color: #16a34a; }
        .sd-info-text { flex: 1; min-width: 0; }
        .sd-info-label { font-size: 11px; color: #94a3b8; font-weight: 500; }
        .sd-info-val { font-size: 13px; font-weight: 600; color: #0f172a; margin-top: 2px; }
        .sd-call-val { color: #16a34a; }
        .sd-status { padding: 3px 10px; border-radius: 999px; font-size: 11px; font-weight: 600; }
        .sd-status.online { background: #dcfce7; color: #16a34a; }
        .sd-status.offline { background: #fef3c7; color: #d97706; }
        .sd-nav-btn { display: inline-flex; align-items: center; gap: 4px; padding: 6px 12px;
          border-radius: 999px; font-size: 12px; font-weight: 600; flex-shrink: 0;
          background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff;
          box-shadow: 0 2px 8px rgba(99, 102, 241, .35); }
        .sd-call-btn { display: inline-flex; align-items: center; gap: 4px; padding: 6px 12px;
          background: #16a34a; color: #fff; border-radius: 999px; font-size: 11px; font-weight: 600; flex-shrink: 0; }

        /* 通用 section */
        .sd-section { margin: 0 14px 16px; background: #fff; border-radius: 16px; padding: 16px; box-shadow: 0 2px 10px rgba(15,23,42,.05); }
        .sd-section-head { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 700; color: #0f172a; margin-bottom: 12px; }
        .sd-story { font-size: 13px; color: #475569; line-height: 1.7; }

        /* 菜品 */
        .sd-dishes-scroll { display: flex; gap: 10px; overflow-x: auto; padding-bottom: 4px; margin: 0 -2px; }
        .sd-dishes-scroll::-webkit-scrollbar { display: none; }
        .sd-dish-card { flex-shrink: 0; width: 120px; background: #f8fafc; border-radius: 12px; padding: 8px; text-align: center; }
        .sd-dish-img { width: 100%; aspect-ratio: 1; border-radius: 10px; overflow: hidden;
          background: linear-gradient(135deg,#1e3a8a,#0f172a); color: #fff;
          display: flex; align-items: center; justify-content: center; margin-bottom: 6px; }
        .sd-dish-img img { width: 100%; height: 100%; object-fit: cover; }
        .sd-dish-name { font-size: 12px; font-weight: 700; color: #0f172a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .sd-dish-desc { font-size: 10px; color: #94a3b8; margin-top: 2px; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }
        .sd-dish-price { font-size: 13px; font-weight: 700; color: #ef4444; margin-top: 4px; }

        /* 优惠券 */
        .sd-coupons { display: flex; flex-direction: column; gap: 10px; }
        .sd-coupon { display: flex; background: linear-gradient(135deg,#1e3a8a,#0f172a); color: #fff; border-radius: 12px; overflow: hidden; }
        .sd-coupon-left { padding: 12px 14px; border-right: 1px dashed rgba(255,255,255,.2); display: flex; flex-direction: column; align-items: center; justify-content: center; min-width: 90px; }
        .sd-coupon-amt { font-size: 28px; font-weight: 800; letter-spacing: -1px; line-height: 1; }
        .sd-coupon-amt span { font-size: 14px; margin-right: 2px; font-weight: 600; }
        .sd-coupon-tag { font-size: 10px; padding: 2px 8px; background: rgba(255,255,255,.2); border-radius: 999px; margin-top: 4px; }
        .sd-coupon-right { flex: 1; padding: 12px 14px; display: flex; flex-direction: column; justify-content: center; gap: 6px; }
        .sd-coupon-title { font-size: 13px; font-weight: 600; }
        .sd-coupon-get { align-self: flex-start; padding: 3px 10px; background: #fff; color: #1e3a8a; border-radius: 999px; font-size: 11px; font-weight: 700; }

        /* 活动 */
        .sd-activities { display: flex; flex-direction: column; gap: 10px; }
        .sd-activity { display: flex; align-items: center; gap: 12px; padding: 12px; background: #f8fafc; border-radius: 10px; }
        .sd-activity-dot { width: 8px; height: 8px; border-radius: 50%; background: #1e3a8a; flex-shrink: 0; }
        .sd-activity-main { flex: 1; min-width: 0; }
        .sd-activity-title { font-size: 13px; font-weight: 600; color: #0f172a; }
        .sd-activity-date { font-size: 11px; color: #94a3b8; margin-top: 2px; }
        .sd-activity-badge { font-size: 11px; padding: 3px 10px; border-radius: 999px; background: #e2e8f0; color: #64748b; font-weight: 600; }
        .sd-activity-badge.on { background: #dbeafe; color: #1e3a8a; }

        .sd-safe { height: env(safe-area-inset-bottom, 24px); }
      `}</style>
    </div>
  )
}
