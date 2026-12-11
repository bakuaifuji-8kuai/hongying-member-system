/**
 * 商户助手 · 在线演示兜底数据
 *
 * 场景：GitHub Pages 纯静态托管无 Node 后端，/v1/bapp/* 接口 404。
 * 查询类页面在接口不可达时回退到本文件内置种子，并提示"在线演示数据"；
 * 本地启动 mock-server 时接口正常，优先使用真实接口，不受影响。
 */

export interface FallbackResult<T> {
  data: T
  fallback: boolean
}

export const DEMO_DASHBOARD = {
  shopName: '海迪旗舰店（洋湖水街）',
  today: { verifyCount: 23, revenue: 4860, newMembers: 6, issuedCoins: 520 },
  week: { verifyCount: 156, revenue: 31500, newMembers: 41, issuedCoins: 3260 },
  tasks: [
    { id: 1, title: '3 张优惠券今日到期', desc: '到店消费满减券，请引导会员及时使用', level: 'high' as const },
    { id: 2, title: '2 场门店活动进行中', desc: '周末亲子火锅节 · 会员日 88 折', level: 'normal' as const },
    { id: 3, title: '本月新客礼包待发放 12 份', desc: '新注册会员到店礼', level: 'low' as const },
  ],
}

export const DEMO_RECORDS = [
  { id: 1, orderNo: 'HX20261211001', memberName: '林小红', couponName: '满100减20券', amount: 20, time: '2026-12-11 12:32', status: '已核销' },
  { id: 2, orderNo: 'HX20261211002', memberName: '陈志强', couponName: '会员日 88 折', amount: 46, time: '2026-12-11 11:08', status: '已核销' },
  { id: 3, orderNo: 'HX20261211003', memberName: '王芳', couponName: '生日赠菜券', amount: 58, time: '2026-12-11 10:45', status: '已核销' },
  { id: 4, orderNo: 'HX20261211004', memberName: '赵磊', couponName: '积分兑换 50 元券', amount: 50, time: '2026-12-11 09:20', status: '已核销' },
  { id: 5, orderNo: 'HX20261210005', memberName: '孙丽', couponName: '新客立减 15 元', amount: 15, time: '2026-12-10 20:15', status: '已核销' },
]

export const DEMO_PROFILE = {
  shopName: '海迪旗舰店（洋湖水街）',
  category: '火锅烧烤',
  floor: 'A座 2F-01',
  contact: '李娜',
  phone: '13800000000',
  monthly: { memberCount: 1286, revenue: 126800, verifyCount: 214, issuedCoins: 5260 },
}

/** 近 7 日销售统计（核销流水页图表用） */
export const DEMO_SALES = [
  { id: 1, date: '2026-12-05', revenue: 3820, orders: 32, status: 'success' },
  { id: 2, date: '2026-12-06', revenue: 4560, orders: 41, status: 'success' },
  { id: 3, date: '2026-12-07', revenue: 5120, orders: 46, status: 'success' },
  { id: 4, date: '2026-12-08', revenue: 3480, orders: 29, status: 'success' },
  { id: 5, date: '2026-12-09', revenue: 4090, orders: 35, status: 'success' },
  { id: 6, date: '2026-12-10', revenue: 4760, orders: 39, status: 'success' },
  { id: 7, date: '2026-12-11', revenue: 4860, orders: 23, status: 'success' },
]
