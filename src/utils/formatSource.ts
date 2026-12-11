/**
 * 统一「商业体 · 门店」来源展示工具
 * ==================================
 * 把 commercialName + storeName 组合成人类可读字符串。
 * 规则：
 *   有商业体 + 有门店 → "洋湖水街 · 瑞幸咖啡"
 *   有商业体 + 无门店 → "洋湖水街"
 *   都没有            → 兜底 fallback 文本（兼容历史数据）
 */
export interface SourceNames {
  commercialName?: string
  storeName?: string
}

/** 纯文本组合：已经有名字了，直接拼 */
export function formatSourceText(src: SourceNames, fallback?: string): string {
  const parts: string[] = []
  if (src.commercialName) parts.push(src.commercialName)
  if (src.storeName) parts.push(src.storeName)
  return parts.length > 0 ? parts.join(' · ') : (fallback || '-')
}

/** 根据 org store 节点 id 取简短展示名（去掉 "商业体" 后缀、去掉门店 "洋湖水街-" 前缀） */
export function shortNodeLabel(label: string, type: 'commercial' | 'store'): string {
  if (type === 'commercial') return label.replace(/商业体$/, '').replace(/商业$/, '')
  // store: "洋湖水街-瑞幸咖啡" → "瑞幸咖啡"
  const idx = label.indexOf('-')
  return idx >= 0 ? label.slice(idx + 1) : label
}

/* ===================== 历史 registerSource → commercialId/storeId 批量迁移 ===================== */

/** 商业体名称 → id 映射（从 orgSeed.ts 同步，新增商业体时记得更新此表） */
const COMMERCIAL_NAME_MAP: Array<{ keywords: RegExp; id: string }> = [
  { keywords: /洋湖水街|Kaide/i, id: 'org-kaide' },
  { keywords: /天心阁古玩城|Bixiang/i, id: 'org-bixiang' },
]

/** 常见门店关键词 → storeId 映射（兜底，org store 的 flatStoreList 能动态匹配更好） */
const STORE_NAME_MAP: Array<{ commercialId: string; keywords: RegExp; storeId: string }> = [
  // 洋湖水街商业体下的门店
  { commercialId: 'org-kaide', keywords: /瑞幸|Luckin/i, storeId: 'org-kaide-a-f1-01' },
  { commercialId: 'org-kaide', keywords: /喜茶|Heytea/i, storeId: 'org-kaide-a-f1-02' },
  { commercialId: 'org-kaide', keywords: /海底捞|Haidilao/i, storeId: 'org-kaide-a-f2-01' },
  { commercialId: 'org-kaide', keywords: /屈臣氏|Watsons/i, storeId: 'org-kaide-b-f1-01' },
  { commercialId: 'org-kaide', keywords: /优衣库|Uniqlo/i, storeId: 'org-kaide-b-f1-02' },
  // 天心阁古玩城商业体下的门店
  { commercialId: 'org-bixiang', keywords: /吉野家|Yoshinoya/i, storeId: 'org-bixiang-a-f1-01' },
  { commercialId: 'org-bixiang', keywords: /CoCo|都可/i, storeId: 'org-bixiang-a-f1-02' },
]

/**
 * 迁移单条会员的 registerSource → commercialId + storeId
 * 返回 { commercialId, storeId } 两个字段（可能为空）
 */
export function migrateRegisterSource(registerSource?: string): { commercialId?: string; storeId?: string } {
  if (!registerSource) return {}
  const src = String(registerSource).trim()
  let commercialId: string | undefined
  let storeId: string | undefined

  // 1. 匹配商业体
  for (const rule of COMMERCIAL_NAME_MAP) {
    if (rule.keywords.test(src)) {
      commercialId = rule.id
      break
    }
  }

  // 2. 匹配门店（必须先匹配到商业体）
  if (commercialId) {
    for (const rule of STORE_NAME_MAP) {
      if (rule.commercialId === commercialId && rule.keywords.test(src)) {
        storeId = rule.storeId
        break
      }
    }
  }

  return { commercialId, storeId }
}

/**
 * 批量迁移 localStorage.lw_mock_members 里的历史 registerSource 数据
 * 浏览器 console 直接执行：migrateLegacyMembers()
 * 或者 import 后调用
 */
export function migrateLegacyMembers(): { total: number; migrated: number; alreadyFine: number; skipped: number } {
  const LS_KEY = 'lw_mock_members'
  const raw = localStorage.getItem(LS_KEY)
  if (!raw) {
    console.warn('[migrateLegacyMembers] localStorage 里没有会员数据')
    return { total: 0, migrated: 0, alreadyFine: 0, skipped: 0 }
  }
  const members: any[] = JSON.parse(raw)
  let migrated = 0
  let alreadyFine = 0
  let skipped = 0

  members.forEach(m => {
    // 已经有 commercialId 的不处理
    if (m.commercialId) {
      alreadyFine++
      return
    }
    const { commercialId, storeId } = migrateRegisterSource(m.registerSource)
    if (commercialId) {
      m.commercialId = commercialId
      if (storeId) m.storeId = storeId
      migrated++
    } else {
      skipped++
    }
  })

  localStorage.setItem(LS_KEY, JSON.stringify(members))
  const result = { total: members.length, migrated, alreadyFine, skipped }
  console.log('[migrateLegacyMembers] 迁移完成:', result)
  console.table(members.filter(m => m.commercialId || m.registerSource).map(m => ({
    cardNo: m.cardNo,
    name: m.name,
    registerSource: m.registerSource,
    commercialId: m.commercialId || '(未匹配)',
    storeId: m.storeId || '',
  })))
  return result
}

// 挂到 window 方便浏览器 console 直接调用（Vite dev 环境下会被 treate 执行）
if (typeof window !== 'undefined') {
  (window as any).migrateLegacyMembers = migrateLegacyMembers
  (window as any).migrateRegisterSource = migrateRegisterSource
}
