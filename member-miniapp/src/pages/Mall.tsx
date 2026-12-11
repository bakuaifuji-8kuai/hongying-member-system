/**
 * 积分商城 —— 装修驱动版
 *
 * 金币余额条（顶部展示，业务必需） + 装修渲染区
 * 装修数据源：localStorage['point_mall_decorations']
 */
import { useEffect, useState } from 'react'
import { Coins, ChevronRight } from 'lucide-react'
import DecorationRenderer, { DecorationRendererStyles } from '../components/DecorationRenderer'
import { getPublishedPage, type DecorationComponent } from '../utils/decoration'

export default function Mall() {
  const [components, setComponents] = useState<DecorationComponent[]>([])
  const coins = 12580 // 演示金币余额

  useEffect(() => {
    // 1. 读取当前已发布装修（App.tsx 模块加载时已确保 localStorage 有默认值）
    const refresh = () => {
      const page = getPublishedPage('pointMall')
      setComponents(page?.components || [])
    }
    refresh()
    // 2. 监听同源其他 tab 变更（admin 发布新装修后自动生效）
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'point_mall_decorations') refresh()
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  return (
    <div className="page page--no-tab mall-page">
      {/* 金币余额条（业务必需展示，非装修） */}
      <div className="mall-balance">
        <div className="mall-balance-left">
          <span className="mall-balance-icon">
            <Coins size={18} />
          </span>
          <div>
            <p className="mall-balance-label">可用积分</p>
            <p className="mall-balance-value">{coins.toLocaleString()}</p>
          </div>
        </div>
        <button className="mall-balance-more" onClick={() => alert('赚积分·敬请期待')}>
          赚积分 <ChevronRight size={13} />
        </button>
      </div>

      {/* 装修渲染区 */}
      <DecorationRenderer components={components} pageType="pointMall" />

      <DecorationRendererStyles />

      <style>{`
        .mall-page { padding-bottom: 0; }
        .mall-balance {
          margin: 14px;
          padding: 14px 16px;
          border-radius: 14px;
          background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 60%, #d97706 100%);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 4px 16px rgba(245,158,11,.3);
        }
        .mall-balance-left {
          display: flex; align-items: center; gap: 12px;
        }
        .mall-balance-icon {
          width: 40px; height: 40px;
          border-radius: 10px;
          background: rgba(255,255,255,.25);
          display: flex; align-items: center; justify-content: center;
        }
        .mall-balance-label { font-size: 12px; opacity: .9; }
        .mall-balance-value {
          font-size: 24px; font-weight: 700;
          font-family: 'SF Mono', Consolas, monospace;
          letter-spacing: 1px;
        }
        .mall-balance-more {
          font-size: 12px;
          background: rgba(255,255,255,.2);
          color: #fff;
          border: none;
          border-radius: 20px;
          padding: 6px 12px;
          display: flex; align-items: center;
          cursor: pointer;
        }
      `}</style>
    </div>
  )
}
