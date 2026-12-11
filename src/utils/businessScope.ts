/**
 * 业务适用范围共享数据模块（businessScope.ts）
 *
 * 供各营销/活动创建页「适用业态 / 适用商业体 / 适用店铺」三级联动统一使用。
 * 数据源：组织架构（商业体 → 楼栋 → 楼层 → 门店）与业态分类管理。
 *
 * 重要：本系统为纯前端演示原型，数据保存在浏览器本地，仅同一浏览器同源访问时生效。
 */

import { businessCategoryData, getAllCategoryOptions, getCategoryFullNameById } from '@/views/store/data/businessCategoryData'
import { storeList, BIZ_LIST } from '@/utils/storeData'

// ============ 业态 ============

/** 业态级联多选数据（级联选择器用）：
 *  { value: id, label: name, children: [...] } */
export function getCategoryCascade(): { value: number; label: string; children: any[] }[] {
  const map = (nodes: any[]): any[] => {
    return nodes.map((n) => ({
      value: n.id,
      label: n.name,
      children: n.children && n.children.length ? map(n.children) : undefined,
    }))
  }
  return map(businessCategoryData)
}

/** 业态扁平多选选项（下拉/checkbox 用），label 带层级路径 */
export const bizCategoryOptions = getAllCategoryOptions()

/** 由 id 取业态完整名称 */
export function getBizCategoryName(id: number): string {
  return getCategoryFullNameById(id)
}

// ============ 商业体 ============

export interface ICommercialItem {
  id: string
  name: string
  address?: string
}

/** 商业体列表 */
export const commercialList: ICommercialItem[] = [
  { id: 'com-kaide', name: '洋湖水街', address: '湖南省长沙市岳麓区河西商圈' },
  { id: 'com-bixiang', name: '天心阁古玩城', address: '湖南省长沙市天心区白沙路' },
]

/** 商业体编码名 → id 兼容映射（老数据 storeData.biz 用的是名称） */
const BIZ_NAME_TO_ID: Record<string, string> = {
  '洋湖水街': 'com-kaide',
  '天心阁古玩城': 'com-bixiang',
}
export function getCommercialIdByName(name: string): string {
  return BIZ_NAME_TO_ID[name] || name
}
export function getCommercialNameById(id: string): string {
  return commercialList.find((c) => c.id === id)?.name || id
}

// ============ 商业体 → 门店 ============

export interface IShopItem {
  id: string
  name: string
  biz: string
  category: string
  area: string
  status: string
}

/** 由商业体 id 取下属门店。 */
export function getShopsByCommercialId(comId: string): IShopItem[] {
  const bizName = getCommercialNameById(comId)
  // storeData.storeList.biz 存的是商业体名称（洋湖水街/天心阁古玩城）
  return storeList.filter((s) => s.biz === bizName || getCommercialIdByName(s.biz) === comId)
    .map((s) => ({ id: s.id, name: s.name, biz: s.biz, category: s.category, area: s.area, status: s.status }))
}

/** 由多个商业体 id 取合并门店列表（去重） */
export function getShopsByCommercialIds(ids: string[]): IShopItem[] {
  if (!ids || ids.length === 0) return []
  const map = new Map<string, IShopItem>()
  ids.forEach((id) => getShopsByCommercialId(id).forEach((s) => map.set(s.id, s)))
  return Array.from(map.values())
}

/** 门店 id → 所属商业体 id */
export function getShopById(shopId: string): IShopItem | undefined {
  return storeList.find((s) => s.id === shopId)
}
export function getBizIdByShopId(shopId: string): string {
  const shop = getShopById(shopId)
  return shop ? getCommercialIdByName(shop.biz) : ''
}