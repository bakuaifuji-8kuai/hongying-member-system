/**
 * 社区首页 — 装修驱动
 * （后续用户会单独设计完整装修种子）
 */
import { useEffect, useState } from 'react'
import DecorationRenderer, { DecorationRendererStyles } from '../components/DecorationRenderer'
import { getPublishedPage, type DecorationComponent } from '../utils/decoration'

export default function Community() {
  const [components, setComponents] = useState<DecorationComponent[]>([])

  useEffect(() => {
    const refresh = () => {
      const page = getPublishedPage('mall')  // 暂时复用 mall，等后续单独 seed
      setComponents(page?.components || [])
    }
    refresh()
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'hw_miniapp_pages_v2') refresh()
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  return (
    <div className="page home-page">
      <DecorationRenderer components={components} pageType="mall" />
      <DecorationRendererStyles />
      <style>{`.home-page { padding-bottom: 0; }`}</style>
    </div>
  )
}
