// ============================================================================
// 商业体 - 楼栋 - 楼层 - 铺位 层级结构共享数据
// ============================================================================

export interface OccupancyHistory {
  id: string
  storeName: string
  storeCategory: string
  startDate: string
  endDate: string | null
  status: 'current' | 'expired' | 'pending'
  rentAmount: number
}

export interface ShopUnit {
  id: string
  name: string
  code: string
  area: number
  status: 'vacant' | 'occupied' | 'reserved' | 'maintenance'
  merchantCode?: string
  merchantName?: string
  storeId: string | null
  storeName: string | null
  storeCategory: string | null
  rentAmount: number
  layoutType: 'open' | 'closed' | 'semi-open'
  doorWidth: number
  windowArea: number
  orientation: 'east' | 'west' | 'south' | 'north'
  facilities: string[]
  occupancyHistory: OccupancyHistory[]
}

export interface Floor {
  id: string
  name: string
  level: number
  height: number
  totalArea: number
  shops: ShopUnit[]
}

export interface Building {
  id: string
  name: string
  code: string
  totalFloors: number
  totalArea: number
  areaId: string
  areaName: string
  floors: Floor[]
}

export interface CommercialComplex {
  id: string
  name: string
  code: string
  address: string
  totalArea: number
  openingDate: string
  buildings: Building[]
}

// ============================================================================
// 工具函数
// ============================================================================

export function addNode<T extends { id: string }>(
  nodes: T[],
  node: T
): T[] {
  if (!node.id) {
    throw new Error('addNode: 新节点必须包含 id 字段')
  }
  if (nodes.some((n) => n.id === node.id)) {
    throw new Error(`addNode: id "${node.id}" 已存在`)
  }
  return [...nodes, node]
}

export function updateNode<T extends { id: string }>(
  nodes: T[],
  id: string,
  updater: Partial<T> | ((node: T) => Partial<T>)
): T[] {
  const index = nodes.findIndex((n) => n.id === id)
  if (index === -1) {
    throw new Error(`updateNode: 未找到 id "${id}" 的节点`)
  }
  const patch = typeof updater === 'function' ? updater(nodes[index]) : updater
  const updated: T = { ...nodes[index], ...patch }
  const result = [...nodes]
  result[index] = updated
  return result
}

export function deleteNode<T extends { id: string }>(
  nodes: T[],
  id: string
): T[] {
  const index = nodes.findIndex((n) => n.id === id)
  if (index === -1) {
    throw new Error(`deleteNode: 未找到 id "${id}" 的节点`)
  }
  return nodes.filter((n) => n.id !== id)
}

export function findNode<T extends { id: string }>(
  nodes: T[],
  id: string
): T | undefined {
  return nodes.find((n) => n.id === id)
}

export interface Stats {
  totalBuildings: number
  totalFloors: number
  totalShops: number
  occupiedShops: number
  vacantShops: number
  reservedShops: number
  maintenanceShops: number
  occupancyRate: number
  totalArea: number
  occupiedArea: number
}

export function getStats(complex: CommercialComplex): Stats {
  let totalShops = 0
  let occupiedShops = 0
  let vacantShops = 0
  let reservedShops = 0
  let maintenanceShops = 0
  let totalArea = 0
  let occupiedArea = 0
  let totalFloors = 0

  for (const building of complex.buildings) {
    for (const floor of building.floors) {
      totalFloors++
      for (const shop of floor.shops) {
        totalShops++
        totalArea += shop.area
        if (shop.status === 'occupied') {
          occupiedShops++
          occupiedArea += shop.area
        } else if (shop.status === 'vacant') {
          vacantShops++
        } else if (shop.status === 'reserved') {
          reservedShops++
        } else if (shop.status === 'maintenance') {
          maintenanceShops++
        }
      }
    }
  }

  return {
    totalBuildings: complex.buildings.length,
    totalFloors,
    totalShops,
    occupiedShops,
    vacantShops,
    reservedShops,
    maintenanceShops,
    occupancyRate: totalShops > 0 ? Math.round((occupiedShops / totalShops) * 10000) / 100 : 0,
    totalArea: Math.round(totalArea * 100) / 100,
    occupiedArea: Math.round(occupiedArea * 100) / 100
  }
}

// ============================================================================
// 初始模拟数据
// ============================================================================

const storeNames: Record<string, { name: string; category: string; merchantCode?: string; merchantName?: string }> = {
  starbucks: { name: '星巴克咖啡', category: '咖啡茶饮', merchantCode: 'M0001', merchantName: '星巴克咖啡' },
  kfc: { name: '肯德基', category: '快餐', merchantCode: 'M0002', merchantName: '肯德基' },
  mcdonalds: { name: '麦当劳', category: '快餐', merchantCode: 'M0002', merchantName: '肯德基' },
  haidilao: { name: '海底捞火锅', category: '餐饮', merchantCode: 'M0005', merchantName: '海底捞火锅' },
  heytea: { name: '喜茶', category: '咖啡茶饮', merchantCode: 'M0008', merchantName: '美宜佳便利店' },
  nayuki: { name: '奈雪的茶', category: '咖啡茶饮', merchantCode: 'M0008', merchantName: '美宜佳便利店' },
  uniqlo: { name: '优衣库', category: '服饰', merchantCode: 'M0003', merchantName: '优衣库' },
  zara: { name: 'ZARA', category: '服饰', merchantCode: 'M0003', merchantName: '优衣库' },
  hm: { name: 'H&M', category: '服饰', merchantCode: 'M0003', merchantName: '优衣库' },
  watsons: { name: '屈臣氏', category: '美妆个护', merchantCode: 'M0006', merchantName: '屈臣氏' },
  huawei: { name: '华为体验店', category: '数码电器', merchantCode: 'M0004', merchantName: '永辉超市' },
  xiaomi: { name: '小米之家', category: '数码电器', merchantCode: 'M0004', merchantName: '永辉超市' },
  apple: { name: 'Apple官方店', category: '数码电器', merchantCode: 'M0004', merchantName: '永辉超市' },
  dyson: { name: '戴森', category: '数码电器', merchantCode: 'M0004', merchantName: '永辉超市' },
  lego: { name: '乐高授权店', category: '玩具', merchantCode: 'M0004', merchantName: '永辉超市' },
  muji: { name: 'MUJI无印良品', category: '生活杂货', merchantCode: 'M0004', merchantName: '永辉超市' },
  ikea: { name: '宜家家居', category: '家居', merchantCode: 'M0004', merchantName: '永辉超市' },
  bosideng: { name: '波司登', category: '服饰', merchantCode: 'M0003', merchantName: '优衣库' },
  lining: { name: '李宁', category: '运动服饰', merchantCode: 'M0007', merchantName: '耐克' },
  anta: { name: '安踏', category: '运动服饰', merchantCode: 'M0007', merchantName: '耐克' },
  nike: { name: '耐克', category: '运动服饰', merchantCode: 'M0007', merchantName: '耐克' },
  adidas: { name: '阿迪达斯', category: '运动服饰', merchantCode: 'M0007', merchantName: '耐克' },
  converse: { name: '匡威', category: '运动服饰', merchantCode: 'M0007', merchantName: '耐克' },
  vans: { name: 'VANS', category: '运动服饰', merchantCode: 'M0007', merchantName: '耐克' },
  xiaolongkan: { name: '小龙坎老火锅', category: '餐饮', merchantCode: 'M0008', merchantName: '美宜佳便利店' },
  dalongyi: { name: '大龙燚火锅', category: '餐饮', merchantCode: 'M0005', merchantName: '海底捞火锅' },
  coco: { name: 'CoCo都可茶饮', category: '咖啡茶饮', merchantCode: 'M0006', merchantName: '屈臣氏' },
  yoshinoya: { name: '吉野家', category: '快餐', merchantCode: 'M0002', merchantName: '肯德基' },
  yonghe: { name: '永和大王', category: '快餐', merchantCode: 'M0002', merchantName: '肯德基' },
  familymart: { name: '全家便利店', category: '便利店', merchantCode: 'M0008', merchantName: '美宜佳便利店' },
  seven: { name: '7-Eleven', category: '便利店', merchantCode: 'M0008', merchantName: '美宜佳便利店' },
  lawson: { name: '罗森', category: '便利店', merchantCode: 'M0008', merchantName: '美宜佳便利店' },
  yonghui: { name: '永辉超市', category: '超市', merchantCode: 'M0004', merchantName: '永辉超市' },
  hema: { name: '盒马鲜生', category: '超市', merchantCode: 'M0004', merchantName: '永辉超市' },
  wowcol: { name: 'WOW COLOUR', category: '美妆个护', merchantCode: 'M0006', merchantName: '屈臣氏' },
  perfectdiary: { name: '完美日记', category: '美妆个护', merchantCode: 'M0006', merchantName: '屈臣氏' },
  innisfree: { name: '悦诗风吟', category: '美妆个护', merchantCode: 'M0006', merchantName: '屈臣氏' },
  thefaceshop: { name: '菲诗小铺', category: '美妆个护', merchantCode: 'M0006', merchantName: '屈臣氏' },
  dq: { name: 'DQ冰雪皇后', category: '甜品', merchantCode: 'M0008', merchantName: '美宜佳便利店' },
  haagen: { name: '哈根达斯', category: '甜品', merchantCode: 'M0001', merchantName: '星巴克咖啡' },
  boston: { name: '波士顿龙虾', category: '餐饮', merchantCode: 'M0005', merchantName: '海底捞火锅' },
  southmemory: { name: '南翔馒头店', category: '餐饮' },
  quanju: { name: '全聚德', category: '餐饮' },
  xiangyue: { name: '湘外婆', category: '餐饮' },
  thai: { name: '泰香米', category: '餐饮' },
  italian: { name: '意风小镇', category: '餐饮' },
  tsuiwah: { name: '翠华餐厅', category: '餐饮' },
  crystal: { name: '水晶餐厅', category: '餐饮' },
  goldlion: { name: '金利来', category: '服饰' },
  pierrecardin: { name: '皮尔卡丹', category: '服饰' },
  goldfish: { name: '金鱼', category: '图书音像' },
  xinhua: { name: '新华书店', category: '图书音像' },
  maccoll: { name: '麦当劳 McCafé', category: '咖啡茶饮' },
  peet: { name: 'Peet\'s Coffee', category: '咖啡茶饮' },
  luckin: { name: '瑞幸咖啡', category: '咖啡茶饮' },
  cotti: { name: '库迪咖啡', category: '咖啡茶饮' },
  naya: { name: '娜娅瑜伽', category: '休闲娱乐' },
  wumei: { name: '物美大卖场', category: '超市' },
  shuangjing: { name: '双井富力城店', category: '超市' },
  zhongyuan: { name: '中原百货', category: '百货' },
  aier: { name: '爱尔眼科', category: '医疗' },
  hujiang: { name: '沪江网校', category: '教育培训' },
  xdf: { name: '新东方', category: '教育培训' },
  gymboree: { name: '金宝贝早教', category: '教育培训' },
  hamleys: { name: 'Hamleys', category: '玩具' },
  miniso: { name: '名创优品', category: '生活杂货' },
  jm: { name: 'JINS眼镜', category: '配饰' },
  lonsdale: { name: '龙狮戴尔', category: '运动服饰' },
  camel: { name: '骆驼', category: '服饰' },
  northface: { name: '北面', category: '运动服饰' },
  columbia: { name: '哥伦比亚', category: '运动服饰' },
  decathlon: { name: '迪卡侬', category: '运动服饰' },
  burgerking: { name: '汉堡王', category: '快餐' },
  pizza: { name: '必胜客欢乐餐厅', category: '餐饮' },
  sukiya: { name: '食其家', category: '快餐' },
  mixue: { name: '蜜雪冰城', category: '咖啡茶饮' },
  milktea: { name: '一点点奶茶', category: '咖啡茶饮' },
  noodlehouse: { name: '兰州拉面', category: '餐饮' },
  spicy: { name: '麻辣诱惑', category: '餐饮' },
  cakeshop: { name: '好利来蛋糕', category: '甜品' },
  bookstore: { name: 'Page One 书店', category: '图书音像' },
  toystore: { name: '玩具反斗城', category: '玩具' },
  clothing: { name: 'GAP', category: '服饰' },
  sportswear: { name: '特步', category: '运动服饰' },
  shoes: { name: '百丽鞋业', category: '服饰' },
  bagstore: { name: '新秀丽', category: '配饰' },
  watchstore: { name: '卡西欧手表', category: '配饰' }
}

const shopTemplates: Array<Partial<ShopUnit> & { area: number }> = [
  { area: 45, layoutType: 'open', doorWidth: 3.5, windowArea: 12, orientation: 'south', facilities: ['电力', '供水', '空调', '新风'] },
  { area: 68, layoutType: 'closed', doorWidth: 3.0, windowArea: 8, orientation: 'east', facilities: ['电力', '供水', '空调', '排烟', '新风'] },
  { area: 32, layoutType: 'open', doorWidth: 4.0, windowArea: 15, orientation: 'south', facilities: ['电力', '空调'] },
  { area: 55, layoutType: 'semi-open', doorWidth: 3.0, windowArea: 10, orientation: 'west', facilities: ['电力', '供水', '空调'] },
  { area: 88, layoutType: 'closed', doorWidth: 2.8, windowArea: 6, orientation: 'north', facilities: ['电力', '供水', '空调', '排烟', '新风', '天然气'] },
  { area: 28, layoutType: 'open', doorWidth: 4.5, windowArea: 18, orientation: 'south', facilities: ['电力', '空调'] },
  { area: 120, layoutType: 'closed', doorWidth: 4.0, windowArea: 10, orientation: 'east', facilities: ['电力', '供水', '空调', '排烟', '新风', '天然气', '消防'] },
  { area: 38, layoutType: 'semi-open', doorWidth: 3.2, windowArea: 9, orientation: 'west', facilities: ['电力', '供水', '空调'] },
  { area: 72, layoutType: 'closed', doorWidth: 2.8, windowArea: 7, orientation: 'north', facilities: ['电力', '供水', '空调', '排烟', '新风'] },
  { area: 50, layoutType: 'open', doorWidth: 3.5, windowArea: 14, orientation: 'south', facilities: ['电力', '供水', '空调', '新风'] },
  { area: 95, layoutType: 'closed', doorWidth: 3.5, windowArea: 8, orientation: 'east', facilities: ['电力', '供水', '空调', '排烟', '新风', '天然气'] },
  { area: 42, layoutType: 'semi-open', doorWidth: 3.0, windowArea: 10, orientation: 'west', facilities: ['电力', '供水', '空调'] }
]

function buildOccupancyHistory(
  shopId: string,
  storeName: string,
  startYear: number,
  endYear: number | null,
  status: OccupancyHistory['status'],
  rentAmount: number,
  storeCategory: string
): OccupancyHistory {
  return {
    id: `oh-${shopId}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    storeName,
    storeCategory,
    startDate: `${startYear}-01-01`,
    endDate: endYear ? `${endYear}-12-31` : null,
    status,
    rentAmount
  }
}

function createShop(
  id: string,
  code: string,
  name: string,
  template: { area: number; layoutType: ShopUnit['layoutType']; doorWidth: number; windowArea: number; orientation: ShopUnit['orientation']; facilities: string[] },
  status: ShopUnit['status'],
  storeKey?: keyof typeof storeNames,
  extraHistory?: Array<{ year: number; store: keyof typeof storeNames; endYear: number | null; status: OccupancyHistory['status'] }>
): ShopUnit {
  const store = storeKey ? storeNames[storeKey] : null
  const rentAmount = Math.round(template.area * (80 + Math.random() * 120))
  const history: OccupancyHistory[] = []

  if (extraHistory) {
    for (const h of extraHistory) {
      const s = storeNames[h.store]
      history.push(buildOccupancyHistory(id, s.name, h.year, h.endYear, h.status, Math.round(template.area * (60 + Math.random() * 100)), s.category))
    }
  }

  if (store && status === 'occupied') {
    history.push(
      buildOccupancyHistory(id, store.name, 2024, null, 'current', rentAmount, store.category)
    )
  }

  return {
    id,
    name,
    code,
    area: template.area,
    status,
    merchantCode: store?.merchantCode || '',
    merchantName: store?.merchantName || '',
    storeId: storeKey ? `store-${storeKey}` : null,
    storeName: store ? store.name : null,
    storeCategory: store ? store.category : null,
    rentAmount: store ? rentAmount : 0,
    layoutType: template.layoutType,
    doorWidth: template.doorWidth,
    windowArea: template.windowArea,
    orientation: template.orientation,
    facilities: [...template.facilities],
    occupancyHistory: history
  }
}

function createFloor(
  id: string,
  buildingCode: string,
  level: number,
  name: string,
  height: number,
  shopConfigs: Array<{
    codeSeq: number
    area: number
    layoutType: ShopUnit['layoutType']
    doorWidth: number
    windowArea: number
    orientation: ShopUnit['orientation']
    facilities: string[]
    storeKey?: keyof typeof storeNames
    status: ShopUnit['status']
    history?: Array<{ year: number; store: keyof typeof storeNames; endYear: number | null; status: OccupancyHistory['status'] }>
  }>
): Floor {
  const shops: ShopUnit[] = shopConfigs.map((cfg, idx) => {
    const shopId = `${buildingCode}-F${level}-S${cfg.codeSeq}`
    const shopCode = `${buildingCode}-${String(level).padStart(2, '0')}-${String(cfg.codeSeq).padStart(2, '0')}`
    return createShop(
      shopId,
      shopCode,
      `${name} 铺位 ${String(cfg.codeSeq).padStart(2, '0')}`,
      {
        area: cfg.area,
        layoutType: cfg.layoutType,
        doorWidth: cfg.doorWidth,
        windowArea: cfg.windowArea,
        orientation: cfg.orientation,
        facilities: cfg.facilities
      },
      cfg.status,
      cfg.storeKey,
      cfg.history
    )
  })

  const totalArea = shops.reduce((sum, s) => sum + s.area, 0)
  return { id, name, level, height, totalArea, shops }
}

// ============================================================================
// 构建完整商业体数据
// ============================================================================

const complexId = 'hwsc'

// ---- A 座 ----
const a1ShopConfigs = [
  { codeSeq: 1, ...shopTemplates[1], storeKey: 'starbucks' as const, status: 'occupied' as const,
    history: [{ year: 2022, store: 'mcdonalds' as const, endYear: 2023, status: 'expired' as const }] },
  { codeSeq: 2, ...shopTemplates[2], storeKey: 'heytea' as const, status: 'occupied' as const },
  { codeSeq: 3, ...shopTemplates[3], storeKey: 'kfc' as const, status: 'occupied' as const },
  { codeSeq: 4, ...shopTemplates[4], status: 'vacant' as const },
  { codeSeq: 5, ...shopTemplates[5], storeKey: 'lining' as const, status: 'occupied' as const,
    history: [{ year: 2021, store: 'anta' as const, endYear: 2023, status: 'expired' as const }] },
  { codeSeq: 6, ...shopTemplates[6], storeKey: 'huawei' as const, status: 'occupied' as const },
  { codeSeq: 7, ...shopTemplates[7], storeKey: 'xiaomi' as const, status: 'occupied' as const },
  { codeSeq: 8, ...shopTemplates[8], status: 'reserved' as const },
  { codeSeq: 9, ...shopTemplates[9], storeKey: 'familymart' as const, status: 'occupied' as const },
  { codeSeq: 10, ...shopTemplates[10], storeKey: 'haidilao' as const, status: 'occupied' as const,
    history: [{ year: 2020, store: 'dalongyi' as const, endYear: 2022, status: 'expired' as const }] },
  { codeSeq: 11, ...shopTemplates[11], storeKey: 'uniqlo' as const, status: 'occupied' as const }
]

const a2ShopConfigs = [
  { codeSeq: 1, ...shopTemplates[0], storeKey: 'apple' as const, status: 'occupied' as const },
  { codeSeq: 2, ...shopTemplates[1], storeKey: 'nike' as const, status: 'occupied' as const },
  { codeSeq: 3, ...shopTemplates[2], storeKey: 'adidas' as const, status: 'occupied' as const },
  { codeSeq: 4, ...shopTemplates[3], status: 'vacant' as const },
  { codeSeq: 5, ...shopTemplates[4], storeKey: 'zara' as const, status: 'occupied' as const,
    history: [{ year: 2020, store: 'hm' as const, endYear: 2022, status: 'expired' as const }] },
  { codeSeq: 6, ...shopTemplates[5], storeKey: 'watsons' as const, status: 'occupied' as const },
  { codeSeq: 7, ...shopTemplates[6], storeKey: 'yonghui' as const, status: 'occupied' as const },
  { codeSeq: 8, ...shopTemplates[7], storeKey: 'dq' as const, status: 'occupied' as const },
  { codeSeq: 9, ...shopTemplates[8], status: 'maintenance' as const },
  { codeSeq: 10, ...shopTemplates[9], storeKey: 'peet' as const, status: 'occupied' as const }
]

// ---- B 座 ----
const b1ShopConfigs = [
  { codeSeq: 1, ...shopTemplates[1], storeKey: 'luckin' as const, status: 'occupied' as const },
  { codeSeq: 2, ...shopTemplates[2], storeKey: 'cotti' as const, status: 'occupied' as const },
  { codeSeq: 3, ...shopTemplates[3], storeKey: 'yoshinoya' as const, status: 'occupied' as const },
  { codeSeq: 4, ...shopTemplates[4], storeKey: 'yonghe' as const, status: 'occupied' as const },
  { codeSeq: 5, ...shopTemplates[5], status: 'vacant' as const },
  { codeSeq: 6, ...shopTemplates[6], storeKey: 'xiaolongkan' as const, status: 'occupied' as const },
  { codeSeq: 7, ...shopTemplates[7], storeKey: 'coco' as const, status: 'occupied' as const },
  { codeSeq: 8, ...shopTemplates[8], storeKey: 'lawson' as const, status: 'occupied' as const },
  { codeSeq: 9, ...shopTemplates[9], status: 'reserved' as const },
  { codeSeq: 10, ...shopTemplates[10], storeKey: 'hema' as const, status: 'occupied' as const }
]

const b2ShopConfigs = [
  { codeSeq: 1, ...shopTemplates[0], storeKey: 'muji' as const, status: 'occupied' as const },
  { codeSeq: 2, ...shopTemplates[1], storeKey: 'lego' as const, status: 'occupied' as const },
  { codeSeq: 3, ...shopTemplates[2], storeKey: 'dyson' as const, status: 'occupied' as const },
  { codeSeq: 4, ...shopTemplates[3], status: 'vacant' as const },
  { codeSeq: 5, ...shopTemplates[4], storeKey: 'haagen' as const, status: 'occupied' as const },
  { codeSeq: 6, ...shopTemplates[5], storeKey: 'perfectdiary' as const, status: 'occupied' as const },
  { codeSeq: 7, ...shopTemplates[6], storeKey: 'bosideng' as const, status: 'occupied' as const },
  { codeSeq: 8, ...shopTemplates[7], status: 'vacant' as const },
  { codeSeq: 9, ...shopTemplates[8], storeKey: 'converse' as const, status: 'occupied' as const },
  { codeSeq: 10, ...shopTemplates[9], storeKey: 'vans' as const, status: 'occupied' as const },
  { codeSeq: 11, ...shopTemplates[10], storeKey: 'northface' as const, status: 'occupied' as const }
]

// ---- C 座 ----
const c1ShopConfigs = [
  { codeSeq: 1, ...shopTemplates[1], storeKey: 'burgerking' as const, status: 'occupied' as const },
  { codeSeq: 2, ...shopTemplates[2], storeKey: 'pizza' as const, status: 'occupied' as const },
  { codeSeq: 3, ...shopTemplates[3], storeKey: 'sukiya' as const, status: 'occupied' as const },
  { codeSeq: 4, ...shopTemplates[4], status: 'vacant' as const },
  { codeSeq: 5, ...shopTemplates[5], storeKey: 'mixue' as const, status: 'occupied' as const },
  { codeSeq: 6, ...shopTemplates[6], storeKey: 'milktea' as const, status: 'occupied' as const },
  { codeSeq: 7, ...shopTemplates[7], status: 'maintenance' as const },
  { codeSeq: 8, ...shopTemplates[8], storeKey: 'noodlehouse' as const, status: 'occupied' as const },
  { codeSeq: 9, ...shopTemplates[9], storeKey: 'spicy' as const, status: 'occupied' as const },
  { codeSeq: 10, ...shopTemplates[10], storeKey: 'cakeshop' as const, status: 'occupied' as const }
]

const c2ShopConfigs = [
  { codeSeq: 1, ...shopTemplates[0], storeKey: 'bookstore' as const, status: 'occupied' as const },
  { codeSeq: 2, ...shopTemplates[1], storeKey: 'toystore' as const, status: 'occupied' as const },
  { codeSeq: 3, ...shopTemplates[2], storeKey: 'clothing' as const, status: 'occupied' as const },
  { codeSeq: 4, ...shopTemplates[3], status: 'reserved' as const },
  { codeSeq: 5, ...shopTemplates[4], storeKey: 'sportswear' as const, status: 'occupied' as const },
  { codeSeq: 6, ...shopTemplates[5], storeKey: 'shoes' as const, status: 'occupied' as const },
  { codeSeq: 7, ...shopTemplates[6], storeKey: 'bagstore' as const, status: 'occupied' as const },
  { codeSeq: 8, ...shopTemplates[7], status: 'vacant' as const },
  { codeSeq: 9, ...shopTemplates[8], storeKey: 'watchstore' as const, status: 'occupied' as const }
]

const a1Floor = createFloor(`${complexId}-A-F1`, 'A', 1, '1F 零售层', 5.5, a1ShopConfigs)
const a2Floor = createFloor(`${complexId}-A-F2`, 'A', 2, '2F 餐饮娱乐层', 5.0, a2ShopConfigs)
const b1Floor = createFloor(`${complexId}-B-F1`, 'B', 1, '1F 零售层', 5.5, b1ShopConfigs)
const b2Floor = createFloor(`${complexId}-B-F2`, 'B', 2, '2F 生活服务层', 5.0, b2ShopConfigs)
const c1Floor = createFloor(`${complexId}-C-F1`, 'C', 1, '1F 美食广场', 5.5, c1ShopConfigs)
const c2Floor = createFloor(`${complexId}-C-F2`, 'C', 2, '2F 运动休闲层', 5.0, c2ShopConfigs)

const aBuilding: Building = {
  id: `${complexId}-A`,
  name: 'A座',
  code: 'A',
  totalFloors: 2,
  totalArea: a1Floor.totalArea + a2Floor.totalArea,
  areaId: 'area-7',
  areaName: '北京朝阳区',
  floors: [a1Floor, a2Floor]
}

const bBuilding: Building = {
  id: `${complexId}-B`,
  name: 'B座',
  code: 'B',
  totalFloors: 2,
  totalArea: b1Floor.totalArea + b2Floor.totalArea,
  areaId: 'area-7',
  areaName: '北京朝阳区',
  floors: [b1Floor, b2Floor]
}

const cBuilding: Building = {
  id: `${complexId}-C`,
  name: 'C座',
  code: 'C',
  totalFloors: 2,
  totalArea: c1Floor.totalArea + c2Floor.totalArea,
  areaId: 'area-7',
  areaName: '北京朝阳区',
  floors: [c1Floor, c2Floor]
}

export const initialCommercialComplex: CommercialComplex = {
  id: complexId,
  name: '洋湖水街',
  code: 'HWSC',
  address: '北京市朝阳区建国路88号',
  totalArea: aBuilding.totalArea + bBuilding.totalArea + cBuilding.totalArea,
  openingDate: '2018-09-28',
  buildings: [aBuilding, bBuilding, cBuilding]
}

// ============================================================================
// 第二商业体：天心阁古玩城（上海）
// ============================================================================
const complexId2 = 'HWGC'

const d1ShopConfigs = [
  { codeSeq: 1, ...shopTemplates[0], storeKey: 'starbucks' as const, status: 'occupied' as const },
  { codeSeq: 2, ...shopTemplates[1], storeKey: 'nike' as const, status: 'occupied' as const },
  { codeSeq: 3, ...shopTemplates[2], status: 'vacant' as const },
  { codeSeq: 4, ...shopTemplates[3], storeKey: 'kfc' as const, status: 'occupied' as const },
  { codeSeq: 5, ...shopTemplates[4], storeKey: 'uniqlo' as const, status: 'occupied' as const },
  { codeSeq: 6, ...shopTemplates[5], status: 'reserved' as const },
  { codeSeq: 7, ...shopTemplates[6], storeKey: 'huawei' as const, status: 'occupied' as const },
  { codeSeq: 8, ...shopTemplates[7], storeKey: 'haidilao' as const, status: 'occupied' as const },
]

const d2ShopConfigs = [
  { codeSeq: 1, ...shopTemplates[0], storeKey: 'luckin' as const, status: 'occupied' as const },
  { codeSeq: 2, ...shopTemplates[1], storeKey: 'dyson' as const, status: 'occupied' as const },
  { codeSeq: 3, ...shopTemplates[2], status: 'vacant' as const },
  { codeSeq: 4, ...shopTemplates[3], storeKey: 'zara' as const, status: 'occupied' as const },
  { codeSeq: 5, ...shopTemplates[4], storeKey: 'peet' as const, status: 'occupied' as const },
  { codeSeq: 6, ...shopTemplates[5], status: 'vacant' as const },
]

const d1Floor = createFloor(`${complexId2}-D-F1`, 'D', 1, '1F 时尚购物层', 5.5, d1ShopConfigs)
const d2Floor = createFloor(`${complexId2}-D-F2`, 'D', 2, '2F 餐饮休闲层', 5.0, d2ShopConfigs)

const dBuilding: Building = {
  id: `${complexId2}-D`,
  name: 'D座',
  code: 'D',
  totalFloors: 2,
  totalArea: d1Floor.totalArea + d2Floor.totalArea,
  areaId: 'area-8',
  areaName: '上海浦东新区',
  floors: [d1Floor, d2Floor]
}

const e1ShopConfigs = [
  { codeSeq: 1, ...shopTemplates[1], storeKey: 'muji' as const, status: 'occupied' as const },
  { codeSeq: 2, ...shopTemplates[2], storeKey: 'lego' as const, status: 'occupied' as const },
  { codeSeq: 3, ...shopTemplates[3], status: 'maintenance' as const },
  { codeSeq: 4, ...shopTemplates[4], storeKey: 'haagen' as const, status: 'occupied' as const },
  { codeSeq: 5, ...shopTemplates[5], storeKey: 'perfectdiary' as const, status: 'occupied' as const },
  { codeSeq: 6, ...shopTemplates[6], status: 'vacant' as const },
  { codeSeq: 7, ...shopTemplates[7], storeKey: 'converse' as const, status: 'occupied' as const },
]

const e1Floor = createFloor(`${complexId2}-E-F1`, 'E', 1, '1F 生活方式层', 5.0, e1ShopConfigs)

const eBuilding: Building = {
  id: `${complexId2}-E`,
  name: 'E座',
  code: 'E',
  totalFloors: 1,
  totalArea: e1Floor.totalArea,
  areaId: 'area-8',
  areaName: '上海浦东新区',
  floors: [e1Floor]
}

export const secondCommercialComplex: CommercialComplex = {
  id: complexId2,
  name: '天心阁古玩城',
  code: 'HWGC',
  address: '上海市浦东新区陆家嘴环路1000号',
  totalArea: dBuilding.totalArea + eBuilding.totalArea,
  openingDate: '2020-12-18',
  buildings: [dBuilding, eBuilding]
}

// ============================================================================
// 第三商业体：南郊生活广场（长沙）
// ============================================================================
const complexId3 = 'HWDA'

const f1ShopConfigs = [
  { codeSeq: 1, ...shopTemplates[0], storeKey: 'apple' as const, status: 'occupied' as const },
  { codeSeq: 2, ...shopTemplates[1], storeKey: 'mcdonalds' as const, status: 'occupied' as const },
  { codeSeq: 3, ...shopTemplates[2], storeKey: 'heytea' as const, status: 'occupied' as const },
  { codeSeq: 4, ...shopTemplates[3], status: 'vacant' as const },
  { codeSeq: 5, ...shopTemplates[4], storeKey: 'zara' as const, status: 'occupied' as const },
  { codeSeq: 6, ...shopTemplates[5], storeKey: 'gome' as const, status: 'occupied' as const },
  { codeSeq: 7, ...shopTemplates[6], status: 'reserved' as const },
  { codeSeq: 8, ...shopTemplates[7], storeKey: 'familymart' as const, status: 'occupied' as const },
  { codeSeq: 9, ...shopTemplates[8], storeKey: 'yoshinoya' as const, status: 'occupied' as const },
  { codeSeq: 10, ...shopTemplates[9], status: 'vacant' as const },
  { codeSeq: 11, ...shopTemplates[10], storeKey: 'luckin' as const, status: 'occupied' as const },
  { codeSeq: 12, ...shopTemplates[1], storeKey: 'peet' as const, status: 'occupied' as const },
]

const f2ShopConfigs = [
  { codeSeq: 1, ...shopTemplates[0], storeKey: 'cotti' as const, status: 'occupied' as const },
  { codeSeq: 2, ...shopTemplates[1], storeKey: 'yoshinoya' as const, status: 'occupied' as const },
  { codeSeq: 3, ...shopTemplates[2], status: 'vacant' as const },
  { codeSeq: 4, ...shopTemplates[3], storeKey: 'yonghe' as const, status: 'occupied' as const },
  { codeSeq: 5, ...shopTemplates[4], storeKey: 'coco' as const, status: 'occupied' as const },
  { codeSeq: 6, ...shopTemplates[5], status: 'vacant' as const },
  { codeSeq: 7, ...shopTemplates[6], storeKey: 'lawson' as const, status: 'occupied' as const },
  { codeSeq: 8, ...shopTemplates[7], storeKey: 'hema' as const, status: 'occupied' as const },
  { codeSeq: 9, ...shopTemplates[8], status: 'maintenance' as const },
]

const f3ShopConfigs = [
  { codeSeq: 1, ...shopTemplates[0], storeKey: 'muji' as const, status: 'occupied' as const },
  { codeSeq: 2, ...shopTemplates[1], storeKey: 'lego' as const, status: 'occupied' as const },
  { codeSeq: 3, ...shopTemplates[2], storeKey: 'dyson' as const, status: 'occupied' as const },
  { codeSeq: 4, ...shopTemplates[3], status: 'vacant' as const },
  { codeSeq: 5, ...shopTemplates[4], storeKey: 'haagen' as const, status: 'occupied' as const },
  { codeSeq: 6, ...shopTemplates[5], storeKey: 'perfectdiary' as const, status: 'occupied' as const },
  { codeSeq: 7, ...shopTemplates[6], status: 'reserved' as const },
]

const f1Floor = createFloor(`${complexId3}-F-F1`, 'F', 1, '1F 综合零售层', 5.5, f1ShopConfigs)
const f2Floor = createFloor(`${complexId3}-F-F2`, 'F', 2, '2F 餐饮美食层', 5.0, f2ShopConfigs)
const f3Floor = createFloor(`${complexId3}-F-F3`, 'F', 3, '3F 生活娱乐层', 5.0, f3ShopConfigs)

const fBuilding: Building = {
  id: `${complexId3}-F`,
  name: 'F座',
  code: 'F',
  totalFloors: 3,
  totalArea: f1Floor.totalArea + f2Floor.totalArea + f3Floor.totalArea,
  areaId: 'area-3',
  areaName: '广州东区',
  floors: [f1Floor, f2Floor, f3Floor]
}

export const thirdCommercialComplex: CommercialComplex = {
  id: complexId3,
  name: '南郊生活广场',
  code: 'HWDA',
  address: '长沙市天心区南郊公园片区',
  totalArea: fBuilding.totalArea,
  openingDate: '2022-06-30',
  buildings: [fBuilding]
}

// ============================================================================
// 商业体列表
// ============================================================================
export const commercialComplexList: CommercialComplex[] = [
  initialCommercialComplex,
  secondCommercialComplex,
  thirdCommercialComplex,
]
