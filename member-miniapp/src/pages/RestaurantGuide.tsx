import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { UtensilsCrossed, MapPin, ChevronRight } from 'lucide-react'

interface Restaurant {
  id: number
  name: string
  cuisine: string
  floor: string
  avgCost: number
  tag: string
  image: string
}

const TAG_CLS: Record<string, string> = {
  热门: 'tag-danger',
  推荐: 'tag-gold',
  亲子: 'tag-info',
  网红: 'tag-danger',
  便捷: 'tag-ghost',
  新店: 'tag-success',
}

const COVER_GRADIENTS = [
  'linear-gradient(135deg, #1e3a8a, #0f172a)',
  'linear-gradient(135deg, #0e7490, #164e63)',
  'linear-gradient(135deg, #4338ca, #312e81)',
  'linear-gradient(135deg, #0f766e, #134e4a)',
]

// mock 兜底（不走后端，localStorage 模式）
const MOCK: Restaurant[] = [
  { id: 1, name: '泓盈·洋湖公寓 · 湘菜小院', cuisine: '湘菜', floor: '2F', avgCost: 88, tag: '热门', image: '' },
  { id: 2, name: '川味轩 · 麻辣鲜香', cuisine: '川菜', floor: '3F', avgCost: 92, tag: '推荐', image: '' },
  { id: 3, name: '樱花日式料理', cuisine: '日料', floor: '4F', avgCost: 168, tag: '网红', image: '' },
  { id: 4, name: '粤港茶餐厅', cuisine: '粤菜', floor: '1F', avgCost: 68, tag: '亲子', image: '' },
  { id: 5, name: '海底捞火锅', cuisine: '火锅', floor: '3F', avgCost: 128, tag: '热门', image: '' },
  { id: 6, name: '喜茶 · 咖啡茶饮', cuisine: '咖啡茶饮', floor: '1F', avgCost: 22, tag: '便捷', image: '' },
]

export default function RestaurantGuide() {
  const navigate = useNavigate()
  const [list, setList] = useState<Restaurant[]>([])

  useEffect(() => {
    // 纯静态演示：直接走 mock
    setList(MOCK)
  }, [])

  function handleCardClick(r: Restaurant) {
    // 同时把点中的门店信息写入 localStorage（ShopDetail 会读取）
    localStorage.setItem('shop_profile_current', JSON.stringify({
      name: r.name,
      phone: '0731-88888888',
      dialNumber: '073188888888',
      address: `泓盈·洋湖公寓 ${r.floor}`,
      businessHours: '10:00 - 22:00',
      avgCost: r.avgCost,
      status: 'online',
      cuisines: [r.cuisine],
      logo: '',
      banner: '',
      story: '欢迎光临，期待您的到来！',
      dishes: [
        { id: 'd1', name: '招牌推荐', price: Math.round(r.avgCost * 0.8), image: '', desc: '店长力荐' },
        { id: 'd2', name: '人气菜品', price: Math.round(r.avgCost * 0.6), image: '', desc: '销量 TOP' },
      ],
    }))
    navigate('/shop-detail', { state: { id: r.id } })
  }

  return (
    <div className="page page--no-tab restaurant-page">
      <div className="restaurant-intro">
        <UtensilsCrossed size={18} />
        <span>甄选 {list.length || '–'} 家品质餐厅，满足您的味蕾</span>
      </div>

      <div className="restaurant-list">
        {list.length ? (
          list.map((r, i) => (
            <div key={r.id} className="card restaurant-card" onClick={() => handleCardClick(r)} role="button">
              <div
                className="restaurant-cover"
                style={{ background: COVER_GRADIENTS[i % COVER_GRADIENTS.length] }}
              >
                <UtensilsCrossed size={28} color="rgba(255,255,255,0.85)" />
                {r.tag ? (
                  <span className={`tag ${TAG_CLS[r.tag] || 'tag-gold'} restaurant-tag`}>
                    {r.tag}
                  </span>
                ) : null}
              </div>
              <div className="restaurant-info">
                <div className="restaurant-info-top">
                  <h3 className="restaurant-name">{r.name}</h3>
                  <span className="restaurant-cost">¥{r.avgCost}/人</span>
                </div>
                <div className="restaurant-meta">
                  <span className="restaurant-cuisine">{r.cuisine}</span>
                  <span className="restaurant-dot" />
                  <span className="restaurant-floor">
                    <MapPin size={12} /> {r.floor}
                  </span>
                </div>
              </div>
              <div className="restaurant-arrow"><ChevronRight size={18} /></div>
            </div>
          ))
        ) : (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="card restaurant-card">
              <span className="skeleton restaurant-cover" />
              <div className="restaurant-info">
                <span className="skeleton" style={{ width: '40%', height: 16 }} />
                <span className="skeleton" style={{ width: '60%', height: 12, marginTop: 10 }} />
              </div>
            </div>
          ))
        )}
      </div>

      <style>{`
        .restaurant-card { cursor: pointer; transition: transform .15s; position: relative; }
        .restaurant-card:active { transform: scale(.98); }
        .restaurant-arrow { position: absolute; right: 14px; top: 50%; transform: translateY(-50%);
          color: #cbd5e1; pointer-events: none; }
      `}</style>
    </div>
  )
}
