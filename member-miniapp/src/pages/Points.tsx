/**
 * 积分商城 —— 全装修驱动
 *
 * 所有 UI 元素（积分大卡/到期提醒/banner/专区/卡券）都由后台装修决定。
 * 本页面只留一个页面壳：← 返回 + 标题。
 *
 * 装修数据源：localStorage['point_mall_decorations']
 */
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import DecorationRenderer, { DecorationRendererStyles } from '../components/DecorationRenderer'
import { getPublishedPage, type DecorationComponent } from '../utils/decoration'

const LS_KEY = 'point_mall_decorations'

export default function Points() {
  const navigate = useNavigate()
  const [components, setComponents] = useState<DecorationComponent[]>([])

  useEffect(() => {
    const refresh = () => {
      const page = getPublishedPage('pointMall')
      setComponents(page?.components || [])
    }
    refresh()
    const onStorage = (e: StorageEvent) => {
      if (e.key === LS_KEY) refresh()
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  return (
    <div className="page points-page">
      {/* 页面壳：返回按钮 + 标题（写死，不在装修里）*/}
      <div className="points-shell">
        <button className="points-back" onClick={() => navigate(-1)} aria-label="返回">
          <ChevronLeft size={22} />
        </button>
        <div className="points-shell-title">积分商城</div>
        <div className="points-shell-spacer" />
      </div>

      {/* 装修渲染 */}
      <DecorationRenderer components={components} pageType="pointMall" />
      <DecorationRendererStyles />

      <style>{`
        .points-page { padding-top: 0; padding-bottom: 0; }
        .points-shell {
          display: flex; align-items: center;
          height: 44px; padding: 0 12px;
          background: #fff;
          border-bottom: 1px solid #F1F5F9;
          position: sticky; top: 0; z-index: 10;
        }
        .points-back {
          width: 32px; height: 32px; border: none; background: transparent;
          display: flex; align-items: center; justify-content: center;
          color: #334155; cursor: pointer; border-radius: 50%;
        }
        .points-back:active { background: #F1F5F9; }
        .points-shell-title {
          flex: 1; text-align: center;
          font-size: 16px; font-weight: 700; color: #0F172A;
          letter-spacing: 0.5px;
        }
        .points-shell-spacer { width: 32px; }
      `}</style>
    </div>
  )
}
