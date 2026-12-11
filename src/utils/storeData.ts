/**
 * 店铺共享数据（storeData.ts）
 * 供 StorePicker / 各营销表单「适用店铺」选择统一使用
 * 数据源：组织架构（商业体 → 店铺），仅含洋湖水街、天心阁古玩城两个商业体
 */

export interface IStoreItem {
  id: string
  name: string
  /** 所属商业体 */
  biz: string
  /** 业态 */
  category: string
  /** 所在区域 */
  area: string
  /** 状态 */
  status: '在营' | '停业' | '筹备中'
  /** 租期 */
  leaseStart?: string
  leaseEnd?: string
}

/** 商业体列表（唯一合法值） */
export const BIZ_LIST = ['洋湖水街', '天心阁古玩城']

export const storeList: IStoreItem[] = [
  // 洋湖水街
  { id: 'S001', name: '洋湖水街-星巴克咖啡(1F)', biz: '洋湖水街', category: '餐饮', area: '1F', status: '在营', leaseStart: '2024-01-01', leaseEnd: '2026-12-31' },
  { id: 'S002', name: '洋湖水街-优衣库(2F)', biz: '洋湖水街', category: '服饰', area: '2F', status: '在营', leaseStart: '2024-03-01', leaseEnd: '2027-02-28' },
  { id: 'S003', name: '洋湖水街-海底捞火锅(3F)', biz: '洋湖水街', category: '餐饮', area: '3F', status: '在营', leaseStart: '2024-05-01', leaseEnd: '2027-04-30' },
  { id: 'S004', name: '洋湖水街-耐克(2F)', biz: '洋湖水街', category: '服饰', area: '2F', status: '在营', leaseStart: '2024-06-01', leaseEnd: '2026-12-31' },
  { id: 'S005', name: '洋湖水街-中影国际影城(4F)', biz: '洋湖水街', category: '娱乐', area: '4F', status: '在营', leaseStart: '2024-02-01', leaseEnd: '2027-01-31' },
  { id: 'S006', name: '洋湖水街-喜茶(1F)', biz: '洋湖水街', category: '餐饮', area: '1F', status: '在营', leaseStart: '2024-08-01', leaseEnd: '2026-12-31' },
  { id: 'S007', name: '洋湖水街-屈臣氏(1F)', biz: '洋湖水街', category: '零售', area: '1F', status: '在营', leaseStart: '2024-04-01', leaseEnd: '2026-10-31' },
  { id: 'S008', name: '洋湖水街-华为体验店(1F)', biz: '洋湖水街', category: '数码', area: '1F', status: '在营', leaseStart: '2025-01-01', leaseEnd: '2027-12-31' },
  { id: 'S009', name: '洋湖水街-奈雪的茶(1F)', biz: '洋湖水街', category: '餐饮', area: '1F', status: '筹备中', leaseStart: '2026-09-01', leaseEnd: '2028-08-31' },
  { id: 'S010', name: '洋湖水街-名创优品(2F)', biz: '洋湖水街', category: '零售', area: '2F', status: '在营', leaseStart: '2024-07-01', leaseEnd: '2027-06-30' },
  // 天心阁古玩城
  { id: 'S011', name: '天心阁古玩城-永辉超市(B1)', biz: '天心阁古玩城', category: '商超', area: 'B1', status: '在营', leaseStart: '2024-01-15', leaseEnd: '2027-01-14' },
  { id: 'S012', name: '天心阁古玩城-茶颜悦色(1F)', biz: '天心阁古玩城', category: '餐饮', area: '1F', status: '在营', leaseStart: '2024-09-01', leaseEnd: '2027-08-31' },
  { id: 'S013', name: '天心阁古玩城-长沙文和友(2F)', biz: '天心阁古玩城', category: '餐饮', area: '2F', status: '在营', leaseStart: '2024-11-01', leaseEnd: '2027-10-31' },
  { id: 'S014', name: '天心阁古玩城-金逸影城(3F)', biz: '天心阁古玩城', category: '娱乐', area: '3F', status: '在营', leaseStart: '2024-03-15', leaseEnd: '2027-03-14' },
  { id: 'S015', name: '天心阁古玩城-名创优品(1F)', biz: '天心阁古玩城', category: '零售', area: '1F', status: '在营', leaseStart: '2025-02-01', leaseEnd: '2028-01-31' },
  { id: 'S016', name: '天心阁古玩城-奈雪PRO(1F)', biz: '天心阁古玩城', category: '餐饮', area: '1F', status: '停业', leaseStart: '2024-05-01', leaseEnd: '2026-06-30' },
]

export function getStoreList(biz?: string): IStoreItem[] {
  if (biz) return storeList.filter((s) => s.biz === biz)
  return storeList
}

export function getStoreName(id: string): string {
  return storeList.find((s) => s.id === id)?.name || ''
}

/** 获取某商业体下所有店铺名（供展示） */
export function getStoreNamesByIds(ids: string[] | undefined): string {
  if (!ids || ids.length === 0) return '全部'
  return ids.map(getStoreName).filter(Boolean).join('、')
}

export default storeList
