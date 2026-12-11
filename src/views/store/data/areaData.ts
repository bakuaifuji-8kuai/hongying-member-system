// ============================================================================
// 区域管理共享数据
// ============================================================================

export interface Area {
  id: string
  code: string
  name: string
  storeCount: number
  status: 'enabled' | 'disabled'
  createTime: string
}

export const areaList: Area[] = [
  { id: 'area-1', code: 'A001', name: '深圳南区', storeCount: 12, status: 'enabled', createTime: '2026-07-20 09:00:00' },
  { id: 'area-2', code: 'A002', name: '深圳北区', storeCount: 8, status: 'enabled', createTime: '2026-07-19 10:30:00' },
  { id: 'area-3', code: 'A003', name: '广州东区', storeCount: 15, status: 'enabled', createTime: '2026-07-18 11:15:00' },
  { id: 'area-4', code: 'A004', name: '广州西区', storeCount: 6, status: 'disabled', createTime: '2026-07-17 14:00:00' },
  { id: 'area-5', code: 'A005', name: '东莞片区', storeCount: 9, status: 'enabled', createTime: '2026-07-16 16:45:00' },
  { id: 'area-6', code: 'A006', name: '佛山片区', storeCount: 7, status: 'enabled', createTime: '2026-07-15 09:30:00' },
  { id: 'area-7', code: 'A007', name: '北京朝阳区', storeCount: 5, status: 'enabled', createTime: '2026-07-14 10:00:00' },
  { id: 'area-8', code: 'A008', name: '上海浦东新区', storeCount: 6, status: 'enabled', createTime: '2026-07-13 10:00:00' },
]

export function getAreaById(id: string): Area | undefined {
  return areaList.find(a => a.id === id)
}

export function getAreaNameById(id: string): string {
  return getAreaById(id)?.name || ''
}
