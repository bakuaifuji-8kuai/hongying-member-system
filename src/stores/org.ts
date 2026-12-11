/**
 * 组织架构 store —— 统一管理商业体/楼栋/楼层/门店 四级组织
 * 数据源：src/utils/orgSeed.ts 种子数据 + localStorage 持久化
 *
 * 读取方式：
 *   import { useOrgStore } from '@/stores/org'
 *   const org = useOrgStore()
 *   org.treeData / org.flatStores / org.getById(id) / org.flatten(type)
 */
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { orgTreeSeed, type OrgNode } from '@/utils/orgSeed'

const LS_KEY = 'hw_org_tree_v1'

function readLS(): OrgNode[] {
  try { return JSON.parse(localStorage.getItem(LS_KEY) || '[]') } catch { return [] }
}
function writeLS(v: any) { localStorage.setItem(LS_KEY, JSON.stringify(v)) }

/** 扁平化：按类型提取所有节点 */
function flattenByType(nodes: OrgNode[], type: OrgNode['type']): OrgNode[] {
  const out: OrgNode[] = []
  function walk(arr: OrgNode[]) {
    for (const n of arr) {
      if (n.type === type) out.push(n)
      if (n.children?.length) walk(n.children)
    }
  }
  walk(nodes)
  return out
}

/** 把四级嵌套转为扁平门店列表（StoreGuide 用） */
function extractStores(nodes: OrgNode[]) {
  const out: Array<{
    id: string; name: string; category: string; floor: string; position: string;
    hours: string; phone: string; rating: number; status: string;
    isNew: boolean; isHot: boolean; tags?: string[]; commercial: string;
    // === 新增扩展字段 ===
    dialNumber?: string;        // 一键拨号
    storeAddress?: string;      // 详细地址
    avgCost?: number;           // 人均消费
    cuisines?: string[];        // 菜系
    dishesCount?: number;       // 菜品数量
    story?: string;             // 门店故事
    todayOrders?: number;       // 今日订单
    todayRevenue?: number;      // 今日营收
  }> = []
  // 递归时传递当前商业体短码 + 当前楼层号
  function walk(arr: OrgNode[], commercialCode: string, floorNo: string) {
    for (const n of arr) {
      if (n.type === 'commercial') commercialCode = n.id.replace(/^org-/, '').split('-')[0]
      if (n.type === 'floor') floorNo = n.floorNo || n.label
      if (n.type === 'store') {
        out.push({
          id: n.id,
          name: n.label.split('-').pop() || n.label,
          category: n.businessType || '生活服务',
          floor: floorNo || '-',
          position: n.code || '-',
          hours: n.hours || '10:00-22:00',
          phone: n.phone || '-',
          rating: n.rating ?? 4.5,
          status: n.status === 'active' ? '营业中' : '已停业',
          isNew: !!n.isNew, isHot: !!n.isHot,
          tags: n.tags?.length ? n.tags : (n.businessType ? [n.businessType] : []),
          commercial: commercialCode,
          // === 新增扩展字段 ===
          dialNumber: n.dialNumber,
          storeAddress: n.storeAddress,
          avgCost: n.avgCost,
          cuisines: n.cuisines,
          dishesCount: n.dishesCount,
          story: n.story,
          todayOrders: n.todayOrders,
          todayRevenue: n.todayRevenue,
        })
      }
      if (n.children?.length) walk(n.children, commercialCode, floorNo)
    }
  }
  walk(nodes, '', '')
  return out
}

export const useOrgStore = defineStore('org', () => {
  // ---- state ----
  const treeData = ref<OrgNode[]>(readLS())

  // ---- 首次 seed ----
  if (treeData.value.length === 0) {
    treeData.value = JSON.parse(JSON.stringify(orgTreeSeed))
  }

  // ---- 持久化 ----
  watch(treeData, v => writeLS(v), { deep: true })

  // ---- getters ----
  const commercials = computed(() => flattenByType(treeData.value, 'commercial'))
  const buildings = computed(() => flattenByType(treeData.value, 'building'))
  const floors = computed(() => flattenByType(treeData.value, 'floor'))
  const allStores = computed(() => flattenByType(treeData.value, 'store'))

  /** 扁平门店列表（StoreGuide 用） */
  const flatStoreList = computed(() => extractStores(treeData.value))

  /** 商业体列表（StoreGuide tab 用）—— id 用短码跟门店 commercial 字段对齐 */
  const commercialList = computed(() =>
    commercials.value.map(c => ({
      id: c.id.replace(/^org-/, '').split('-')[0], // org-kaide → kaide
      name: c.label.replace('商业体', ''),
      fullId: c.id, // 保留完整 ID 给 getStoreCount 用
    }))
  )

  /** 各商业体门店数 */
  function getStoreCount(commercialId: string): number {
    const c = treeData.value.find(n => n.id === commercialId)
    return c ? flattenByType([c], 'store').length : 0
  }

  /** 按 ID 查节点 */
  function getById(id: string): OrgNode | undefined {
    function walk(arr: OrgNode[]): OrgNode | undefined {
      for (const n of arr) {
        if (n.id === id) return n
        if (n.children?.length) { const r = walk(n.children); if (r) return r }
      }
      return undefined
    }
    return walk(treeData.value)
  }

  /** 按类型提取 */
  function getByType(type: OrgNode['type']): OrgNode[] {
    return flattenByType(treeData.value, type)
  }

  /** 重置为默认种子 */
  function reseed() {
    treeData.value = JSON.parse(JSON.stringify(orgTreeSeed))
  }

  return {
    treeData,
    commercials, buildings, floors, allStores, flatStoreList, commercialList,
    getStoreCount, getById, getByType, reseed,
  }
})
