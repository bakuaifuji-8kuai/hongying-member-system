// ============================================================================
// 业态分类共享数据
// ============================================================================

export interface CategoryNode {
  id: number
  name: string
  level: number
  parentId: number | null
  sort: number
  remark: string
  createTime: string
  children?: CategoryNode[]
}

export const businessCategoryData: CategoryNode[] = [
  {
    id: 1, name: '餐饮美食', level: 1, parentId: null, sort: 1, remark: '餐饮类业态', createTime: '2026-01-01 00:00:00',
    children: [
      { id: 2, name: '中餐', level: 2, parentId: 1, sort: 1, remark: '中式餐饮（湘菜、粤菜、川菜等）', createTime: '2026-01-01 00:00:00',
        children: [
          { id: 201, name: '湘菜', level: 3, parentId: 2, sort: 1, remark: '湖南菜，以辣、酸、腊为特色', createTime: '2026-01-01 00:00:00' },
          { id: 202, name: '粤菜', level: 3, parentId: 2, sort: 2, remark: '广东菜，以清淡、鲜美著称', createTime: '2026-01-01 00:00:00' },
          { id: 203, name: '川菜', level: 3, parentId: 2, sort: 3, remark: '四川菜，以麻辣鲜香为特色', createTime: '2026-01-01 00:00:00' },
          { id: 204, name: '鲁菜', level: 3, parentId: 2, sort: 4, remark: '山东菜，八大菜系之首', createTime: '2026-01-01 00:00:00' },
        ]
      },
      { id: 9, name: '西餐', level: 2, parentId: 1, sort: 2, remark: '西式餐饮（意大利菜、法国菜等）', createTime: '2026-01-01 00:00:00' },
      { id: 14, name: '日韩料理', level: 2, parentId: 1, sort: 3, remark: '日韩餐饮（日本料理、韩国料理等）', createTime: '2026-01-01 00:00:00' },
      { id: 17, name: '东南亚菜', level: 2, parentId: 1, sort: 4, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 21, name: '快餐简餐', level: 2, parentId: 1, sort: 5, remark: '奶茶饮品、中式快餐、西式快餐等', createTime: '2026-01-01 00:00:00' },
      { id: 25, name: '烘焙甜品', level: 2, parentId: 1, sort: 6, remark: '面包蛋糕、冰淇淋等', createTime: '2026-01-01 00:00:00' },
    ],
  },
  {
    id: 30, name: '零售百货', level: 1, parentId: null, sort: 2, remark: '零售类业态', createTime: '2026-01-01 00:00:00',
    children: [
      { id: 31, name: '综合百货', level: 2, parentId: 30, sort: 1, remark: '传统百货、购物中心', createTime: '2026-01-01 00:00:00' },
      { id: 34, name: '专业零售', level: 2, parentId: 30, sort: 2, remark: '服装鞋帽、化妆品、珠宝配饰、数码家电等', createTime: '2026-01-01 00:00:00' },
      { id: 41, name: '超市卖场', level: 2, parentId: 30, sort: 3, remark: '大型超市、便利店、生鲜超市', createTime: '2026-01-01 00:00:00' },
    ],
  },
  {
    id: 50, name: '休闲娱乐', level: 1, parentId: null, sort: 3, remark: '娱乐类业态', createTime: '2026-01-01 00:00:00',
    children: [
      { id: 51, name: '电影院线', level: 2, parentId: 50, sort: 1, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 52, name: '亲子乐园', level: 2, parentId: 50, sort: 2, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 53, name: 'KTV娱乐', level: 2, parentId: 50, sort: 3, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 54, name: '健身运动', level: 2, parentId: 50, sort: 4, remark: '健身房、游泳馆、球类场馆', createTime: '2026-01-01 00:00:00' },
      { id: 58, name: '网吧电竞', level: 2, parentId: 50, sort: 5, remark: '', createTime: '2026-01-01 00:00:00' },
    ],
  },
  {
    id: 60, name: '生活服务', level: 1, parentId: null, sort: 4, remark: '生活服务类业态', createTime: '2026-01-01 00:00:00',
    children: [
      { id: 61, name: '美容美发', level: 2, parentId: 60, sort: 1, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 62, name: '医疗健康', level: 2, parentId: 60, sort: 2, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 63, name: '教育培训', level: 2, parentId: 60, sort: 3, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 64, name: '宠物服务', level: 2, parentId: 60, sort: 4, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 65, name: '图文快印', level: 2, parentId: 60, sort: 5, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 66, name: '生活缴费', level: 2, parentId: 60, sort: 6, remark: '', createTime: '2026-01-01 00:00:00' },
    ],
  },
  {
    id: 70, name: '酒店住宿', level: 1, parentId: null, sort: 5, remark: '酒店住宿类业态', createTime: '2026-01-01 00:00:00',
    children: [
      { id: 71, name: '商务酒店', level: 2, parentId: 70, sort: 1, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 72, name: '度假酒店', level: 2, parentId: 70, sort: 2, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 73, name: '快捷酒店', level: 2, parentId: 70, sort: 3, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 74, name: '民宿公寓', level: 2, parentId: 70, sort: 4, remark: '', createTime: '2026-01-01 00:00:00' },
    ],
  },
  {
    id: 80, name: '亲子教育', level: 1, parentId: null, sort: 6, remark: '亲子教育类业态', createTime: '2026-01-01 00:00:00',
    children: [
      { id: 81, name: '早教中心', level: 2, parentId: 80, sort: 1, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 82, name: '培训中心', level: 2, parentId: 80, sort: 2, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 83, name: '儿童乐园', level: 2, parentId: 80, sort: 3, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 84, name: '亲子餐厅', level: 2, parentId: 80, sort: 4, remark: '', createTime: '2026-01-01 00:00:00' },
    ],
  },
]

export function getAllCategoryOptions(): { value: number; label: string }[] {
  const flatList: { value: number; label: string }[] = []
  const traverse = (nodes: CategoryNode[], parentPath: string = '') => {
    for (const node of nodes) {
      const label = parentPath ? `${parentPath} / ${node.name}` : node.name
      flatList.push({ value: node.id, label })
      if (node.children) {
        traverse(node.children, label)
      }
    }
  }
  traverse(businessCategoryData)
  return flatList
}

export function getCategoryNameById(id: number): string {
  const search = (nodes: CategoryNode[]): string | null => {
    for (const node of nodes) {
      if (node.id === id) return node.name
      if (node.children) {
        const found = search(node.children)
        if (found) return found
      }
    }
    return null
  }
  return search(businessCategoryData) || ''
}

export function getCategoryFullNameById(id: number): string {
  const search = (nodes: CategoryNode[], path: string[] = []): string | null => {
    for (const node of nodes) {
      const currentPath = [...path, node.name]
      if (node.id === id) return currentPath.join(' / ')
      if (node.children) {
        const found = search(node.children, currentPath)
        if (found) return found
      }
    }
    return null
  }
  return search(businessCategoryData) || ''
}
