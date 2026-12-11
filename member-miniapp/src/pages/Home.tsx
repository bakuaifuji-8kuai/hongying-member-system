/**
 * 小程序首页 —— 全装修驱动
 *
 * 所有 UI 元素由后台装修组件决定（TopBar / LocationBar / Banner / Nav 等）。
 * 本页面不再硬编码任何头部元素。
 *
 * 装修数据源：localStorage['hw_miniapp_pages_v2']
 */
import { useEffect, useState } from 'react'
import DecorationRenderer, { DecorationRendererStyles } from '../components/DecorationRenderer'
import { getPublishedPage, getCurrentComplex, type DecorationComponent } from '../utils/decoration'

export default function Home() {
  const [components, setComponents] = useState<DecorationComponent[]>([])

  useEffect(() => {
    const refresh = () => {
      // 多商业体：按当前商业体 biz 过滤首页装修；无匹配回退默认首页
      const page = getPublishedPage('mall', getCurrentComplex() || undefined)
      setComponents(page?.components || [])
    }
    refresh()
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'hw_miniapp_pages_v2' || e.key === 'hw_current_complex') refresh()
    }
    // 同页签内切换商业体（locationBar 弹层选中后派发）
    const onComplexChange = () => refresh()
    window.addEventListener('storage', onStorage)
    window.addEventListener('hw_complex_change', onComplexChange)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('hw_complex_change', onComplexChange)
    }
  }, [])

  return (
    <div className="page home-page">
      <DecorationRenderer components={components} pageType="mall" />
      <DecorationRendererStyles />
      <style>{`
        .home-page { padding-bottom: 0; }
      `}</style>
    </div>
  )
}
