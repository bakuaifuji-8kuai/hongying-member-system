/**
 * 会员等级配置 store —— 等级阈值可配置化
 * ==========================================
 * 负责统一管理会员等级（累计消费阈值、颜色、说明、图标），
 * 所有会员的等级标签根据累计消费金额实时动态计算，不再硬编码。
 *
 * 使用：
 *   import { useLevelConfigStore } from '@/stores/levelConfig'
 *   const lc = useLevelConfigStore()
 *   lc.sortedLevels        // 按 minAmount 升序
 *   lc.getLevelByAmount(12800)   // → { level, isTop, currentThreshold, nextThreshold, gap }
 *   lc.updateLevel('gold', { minAmount: 18000 })
 *   lc.reseed()
 */
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export interface LevelItem {
  /** 唯一 key：common / silver / gold / diamond */
  key: string
  /** 等级中文名 */
  name: string
  /** 累计消费阈值（达到该值即进入此等级，含） */
  minAmount: number
  /** 主题渐变色，用于 el-tag / 进度条 / 等级标签 */
  color: string
  /** 图标（emoji 或字符即可，简单直观） */
  icon: string
  /** 等级说明 */
  description: string
}

const LS_KEY = 'hw_level_config_v1'

/** 默认 4 级 —— 普通 / 银卡 / 金卡 / 钻石 */
const DEFAULT_LEVELS: LevelItem[] = [
  {
    key: 'common',
    name: '普通会员',
    minAmount: 0,
    color: 'linear-gradient(135deg, #64b5f6, #2196f3)',
    icon: '●',
    description: '注册即享，开启会员之旅',
  },
  {
    key: 'silver',
    name: '银卡会员',
    minAmount: 5000,
    color: 'linear-gradient(135deg, #b39ddb, #7e57c2)',
    icon: '◆',
    description: '累计消费满 5000 元可升级',
  },
  {
    key: 'gold',
    name: '金卡会员',
    minAmount: 20000,
    color: 'linear-gradient(135deg, #ffb74d, #fb8c00)',
    icon: '★',
    description: '累计消费满 20000 元可升级',
  },
  {
    key: 'diamond',
    name: '钻石会员',
    minAmount: 50000,
    color: 'linear-gradient(135deg, #ef5350, #c62828)',
    icon: '◈',
    description: '累计消费满 50000 元即可升至顶级',
  },
]

function readLS(): LevelItem[] {
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (!raw) return []
    return JSON.parse(raw) as LevelItem[]
  } catch {
    return []
  }
}
function writeLS(v: LevelItem[]) {
  localStorage.setItem(LS_KEY, JSON.stringify(v))
}

export const useLevelConfigStore = defineStore('levelConfig', () => {
  // ---- state ----
  const levels = ref<LevelItem[]>(readLS())

  // ---- 首次 seed ----
  if (levels.value.length === 0) {
    levels.value = JSON.parse(JSON.stringify(DEFAULT_LEVELS))
  }

  // ---- 持久化 ----
  watch(levels, v => writeLS(v), { deep: true })

  // ---- getters ----

  /** 按 minAmount 升序排列的等级列表（计算时依赖） */
  const sortedLevels = computed(() =>
    [...levels.value].sort((a, b) => a.minAmount - b.minAmount)
  )

  /** 仅名称数组（给 select 用） */
  const levelNames = computed(() => sortedLevels.value.map(l => l.name))

  /** 根据 key 找等级 */
  function getByKey(key: string): LevelItem | undefined {
    return levels.value.find(l => l.key === key)
  }

  /** 根据 name 找等级 */
  function getByName(name: string): LevelItem | undefined {
    return levels.value.find(l => l.name === name)
  }

  /**
   * 根据累计消费金额，返回该会员应归属的等级信息
   * @param currentAmount 累计消费金额
   * @returns 计算结果：当前等级 / 是否顶级 / 当前阈值 / 下一级阈值 / 距下一级差额
   */
  function getLevelByAmount(currentAmount: number): {
    level: LevelItem
    isTop: boolean
    currentThreshold: number
    nextThreshold: number | null
    gap: number
    nextLevel: LevelItem | null
  } {
    const sorted = sortedLevels.value
    // 找最后一个 minAmount <= currentAmount 的等级
    let currentIdx = 0
    for (let i = 0; i < sorted.length; i++) {
      if (sorted[i].minAmount <= currentAmount) currentIdx = i
    }
    const level = sorted[currentIdx]
    const isTop = currentIdx === sorted.length - 1
    const nextLevel = isTop ? null : sorted[currentIdx + 1]
    return {
      level,
      isTop,
      currentThreshold: level.minAmount,
      nextThreshold: nextLevel ? nextLevel.minAmount : null,
      gap: nextLevel ? Math.max(nextLevel.minAmount - currentAmount, 0) : 0,
      nextLevel,
    }
  }

  // ---- actions ----

  /** 修改指定 key 的等级配置 */
  function updateLevel(key: string, patch: Partial<Omit<LevelItem, 'key'>>) {
    const idx = levels.value.findIndex(l => l.key === key)
    if (idx === -1) return
    levels.value[idx] = { ...levels.value[idx], ...patch }
  }

  /** 重置为默认 4 级 */
  function reseed() {
    levels.value = JSON.parse(JSON.stringify(DEFAULT_LEVELS))
  }

  /** 整体替换（LevelSettings 里保存后用） */
  function replaceAll(newLevels: LevelItem[]) {
    levels.value = JSON.parse(JSON.stringify(newLevels))
  }

  return {
    levels,
    sortedLevels,
    levelNames,
    getByKey,
    getByName,
    getLevelByAmount,
    updateLevel,
    reseed,
    replaceAll,
  }
})
