/**
 * 会员站内信种子数据
 *
 * 和 Messages.tsx 接口对齐：
 *   localStorage key: hw_member_messages
 *   结构: { unreadCount, categories: [{key,label,count}], list: [{id,type,title,content,time,read}] }
 *
 * 触发时机：App.tsx 模块加载时调用 ensureMessageSeed()
 *       ：仅在 localStorage 没有该 key 时注入，不覆盖后台发布的数据
 */
export interface MessageItem {
  id: number
  type: 'points' | 'coupon' | 'system'
  title: string
  content: string
  time: string
  read: boolean
}

export interface MessageData {
  unreadCount: number
  categories: { key: string; label: string; count: number }[]
  list: MessageItem[]
}

const LS_KEY = 'hw_member_messages'

const SEED_MESSAGES: MessageItem[] = [
  // === 积分类 ===
  {
    id: 1, type: 'points', title: '积分到账',
    content: '新春签到福利 +88 积分，继续打卡可领更多',
    time: '刚刚', read: false,
  },
  {
    id: 2, type: 'points', title: '积分消耗',
    content: '兑换「精品手冲咖啡豆礼盒」 -2,680 积分',
    time: '2 小时前', read: false,
  },

  // === 优惠券类 ===
  {
    id: 3, type: 'coupon', title: '优惠券到账',
    content: '新年专享 · 餐饮 7 折券 1 张已发放',
    time: '10 分钟前', read: false,
  },
  {
    id: 4, type: 'coupon', title: '优惠券已核销',
    content: '「满 299 减 30」已在喜茶消费使用',
    time: '昨天 18:32', read: true,
  },
  {
    id: 5, type: 'coupon', title: '优惠券即将过期',
    content: '「¥50 新人专享券」还剩 3 天，记得使用哦',
    time: '3 天前', read: true,
  },

  // === 系统/活动类 ===
  {
    id: 6, type: 'system', title: '会员等级升级',
    content: '您已升级为金卡会员，可享受专属折扣与积分加速',
    time: '1 周前', read: true,
  },
]

export function ensureMessageSeed() {
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (raw) {
      // 已有数据且格式正确 → 跳过（不覆盖后台同步的数据）
      try {
        const exist = JSON.parse(raw)
        if (exist && Array.isArray(exist.list) && exist.list.length > 0) return
      } catch { /* fallthrough to inject */ }
    }

    const unreadCount = SEED_MESSAGES.filter(m => !m.read).length
    const categories: MessageData['categories'] = [
      { key: 'all',    label: '全部',   count: SEED_MESSAGES.length },
      { key: 'points', label: '积分',   count: SEED_MESSAGES.filter(m => m.type === 'points').length },
      { key: 'coupon', label: '优惠券', count: SEED_MESSAGES.filter(m => m.type === 'coupon').length },
      { key: 'system', label: '系统',   count: SEED_MESSAGES.filter(m => m.type === 'system').length },
    ]

    const data: MessageData = { unreadCount, categories, list: SEED_MESSAGES }
    localStorage.setItem(LS_KEY, JSON.stringify(data))
    console.log(`[MessageSeed] 注入 ${SEED_MESSAGES.length} 条站内信（未读 ${unreadCount}）`)
  } catch (e) {
    console.error('[MessageSeed] 注入失败:', e)
  }
}

export function getMessageUnreadCount(): number {
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (!raw) return 0
    const data = JSON.parse(raw) as MessageData
    return data?.unreadCount ?? 0
  } catch { return 0 }
}
