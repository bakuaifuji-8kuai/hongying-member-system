/**
 * 跨页面筛选条件传递 Pinia Store
 * ------------------------------------------------
 * 典型场景：Dashboard 核心指标卡片点击 → 跳转目标页 → 目标页自动应用筛选。
 *
 * 同时暴露两个通道：
 *   1) route.query    （最通用，刷新页面也不丢）
 *   2) useQueryFilter  （Pinia store，适合复杂 / 嵌套结构）
 *
 * 目标页推荐优先读 route.query（因为刷新仍有效），再 fallback 到本 store。
 */
import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface QueryFilterState {
  /** 来源页面标识，例如 'dashboard' / 'welcome' / 'audit-card' */
  from: string | null
  /** 目标页面要应用的筛选条件，任意结构 */
  filters: Record<string, any>
  /** 目标路由 path，供目标页二次确认 */
  targetPath?: string
}

export const useQueryFilter = defineStore('queryFilter', () => {
  const state = ref<QueryFilterState>({
    from: null,
    filters: {},
    targetPath: undefined,
  })

  /** 设置筛选条件并附带来源标记，目标页读取后应立即 clear */
  function set(from: string, filters: Record<string, any>, targetPath?: string) {
    state.value = { from, filters, targetPath }
  }

  /** 目标页在 onMounted 读走后调用，避免残留影响后续跳转 */
  function clear() {
    state.value = { from: null, filters: {}, targetPath: undefined }
  }

  /** 便捷：判断是否来自指定来源 */
  function isFrom(from: string) {
    return state.value.from === from
  }

  return { state, set, clear, isFrom }
})
