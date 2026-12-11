/**
 * 天心阁古玩城 · 摊位租用业务 数据模型与演示种子
 *
 * 业务链路：摊主档案 → 档期 → 摊位 → 租用订单 → 收款/退款记录
 * 种子数据上下游闭环，禁止孤立单据。
 */

/* ============ 类型定义 ============ */

export type TenantType = '个人' | '个体户' | '公司'
export type CreditStatus = '正常' | '警告' | '黑名单'

export interface BoothTenant {
  id: string
  tenantNo: string
  tenantType: TenantType
  name: string
  idCard: string
  creditCode: string
  category: string
  contact: string
  phone: string
  bankName: string
  bankAccount: string
  materials: string[]
  creditStatus: CreditStatus
  remark: string
  createdAt: string
}

export type SessionStatus = '未开放' | '报名中' | '已截止' | '已结束'

export interface BoothSession {
  id: string
  code: string
  name: string
  startDate: string
  endDate: string
  applyDeadline: string
  status: SessionStatus
  rentAmount: number
  depositAmount: number
  remark: string
}

export type BoothZone = 'A区古玩字画' | 'B区文玩杂项' | 'C区非遗手作'

export interface BoothUnit {
  id: string
  code: string
  zone: BoothZone
  area: number
  size: string
  position: string
  enabled: boolean
  /** 是否已租（占用事实源：商户端购买成交自动置位，后台可批量编辑制造火爆场景） */
  rented?: boolean
}

export type BoothOrderStatus =
  | '待审核'
  | '已驳回'
  | '待缴费'
  | '租用中'
  | '已到期'
  | '已完成'
  | '已取消'
  | '退款中'
  | '已退款'

export type PayMethod = '线下转账' | '线上支付'

export interface BoothOrder {
  id: string
  orderNo: string
  sessionId: string
  sessionName: string
  boothId: string
  boothCode: string
  tenantId: string
  tenantName: string
  category: string
  contact: string
  phone: string
  startDate: string
  endDate: string
  rentAmount: number
  depositAmount: number
  discountAmount: number
  receivable: number
  paidAmount: number
  payMethod: PayMethod | ''
  status: BoothOrderStatus
  auditOpinion: string
  auditTime: string
  payTime: string
  refundAmount: number
  createdAt: string
  remark: string
}

export type ReceiptType = '租金' | '押金' | '退款'
export type ReceiptStatus = '已到账' | '已退款'

export interface BoothReceipt {
  id: string
  receiptNo: string
  orderNo: string
  tenantName: string
  type: ReceiptType
  amount: number
  method: PayMethod
  status: ReceiptStatus
  time: string
  operator: string
}

/* ============ 枚举与常量 ============ */

export const TENANT_TYPES: TenantType[] = ['个人', '个体户', '公司']
export const CREDIT_STATUSES: CreditStatus[] = ['正常', '警告', '黑名单']
export const SESSION_STATUSES: SessionStatus[] = ['未开放', '报名中', '已截止', '已结束']
export const BOOTH_ZONES: BoothZone[] = ['A区古玩字画', 'B区文玩杂项', 'C区非遗手作']
export const ORDER_STATUSES: BoothOrderStatus[] = [
  '待审核', '已驳回', '待缴费', '租用中', '已到期', '已完成', '已取消', '退款中', '已退款',
]
export const PAY_METHODS: PayMethod[] = ['线下转账', '线上支付']
export const TENANT_CATEGORIES = ['古玩字画', '文玩杂项', '非遗手作', '陶瓷玉器', '钱币邮品', '其他']

/** 占用摊位的订单状态（用于同摊位同档期唯一性校验） */
export const OCCUPIED_STATUSES: BoothOrderStatus[] = ['待审核', '待缴费', '租用中', '退款中']

/* ============ 种子数据 ============ */

export const SEED_TENANTS: BoothTenant[] = [
  {
    id: 'T001', tenantNo: 'TZ2026001', tenantType: '公司', name: '沁芳斋文化传播有限公司',
    idCard: '', creditCode: '91430103MA4L1A2B3C', category: '古玩字画', contact: '王建国',
    phone: '13707310001', bankName: '中国银行长沙市天心支行', bankAccount: '6217 8500 0000 1001 001',
    materials: ['营业执照', '法人身份证'], creditStatus: '正常', remark: '长期合作摊主，主打明清字画',
    createdAt: '2026-03-12 09:20:00',
  },
  {
    id: 'T002', tenantNo: 'TZ2026002', tenantType: '个人', name: '文玩老李',
    idCard: '430103197505120011', creditCode: '', category: '文玩杂项', contact: '李茂林',
    phone: '13707310002', bankName: '长沙银行天心支行', bankAccount: '6230 6800 0000 2002 002',
    materials: ['身份证'], creditStatus: '正常', remark: '',
    createdAt: '2026-03-18 14:05:00',
  },
  {
    id: 'T003', tenantNo: 'TZ2026003', tenantType: '个体户', name: '湘绣坊',
    idCard: '', creditCode: '92430103MA4L3C4D5E', category: '非遗手作', contact: '周翠兰',
    phone: '13707310003', bankName: '农业银行长沙天心支行', bankAccount: '6228 4800 0000 3003 003',
    materials: ['营业执照', '非遗传承人证书'], creditStatus: '警告', remark: '2026-10 档期租金逾期 3 天缴纳',
    createdAt: '2026-04-02 10:40:00',
  },
  {
    id: 'T004', tenantNo: 'TZ2026004', tenantType: '公司', name: '藏雅轩艺术品有限公司',
    idCard: '', creditCode: '91430103MA4L4E6F7G', category: '古玩字画', contact: '赵启明',
    phone: '13707310004', bankName: '工商银行长沙天心支行', bankAccount: '6222 0200 0000 4004 004',
    materials: ['营业执照', '文物经营许可证'], creditStatus: '正常', remark: '',
    createdAt: '2026-04-16 16:10:00',
  },
  {
    id: 'T005', tenantNo: 'TZ2026005', tenantType: '个人', name: '石语斋',
    idCard: '430103198203080022', creditCode: '', category: '文玩杂项', contact: '孙德海',
    phone: '13707310005', bankName: '建设银行长沙天心支行', bankAccount: '6217 0000 0000 5005 005',
    materials: ['身份证'], creditStatus: '正常', remark: '主营寿山石、巴林石',
    createdAt: '2026-05-08 11:30:00',
  },
  {
    id: 'T006', tenantNo: 'TZ2026006', tenantType: '个体户', name: '木雕阿斌',
    idCard: '', creditCode: '92430103MA4L6G8H9J', category: '非遗手作', contact: '陈文斌',
    phone: '13707310006', bankName: '长沙农商银行天心支行', bankAccount: '6230 9100 0000 6006 006',
    materials: ['营业执照'], creditStatus: '正常', remark: '',
    createdAt: '2026-06-11 09:05:00',
  },
  {
    id: 'T007', tenantNo: 'TZ2026007', tenantType: '公司', name: '雅集堂文化有限公司',
    idCard: '', creditCode: '91430103MA4L7K1L2M', category: '古玩字画', contact: '吴守义',
    phone: '13707310007', bankName: '中国银行长沙市天心支行', bankAccount: '6217 8500 0000 7007 007',
    materials: ['营业执照'], creditStatus: '黑名单', remark: '两次爽约未缴费，已列入黑名单，禁止下单',
    createdAt: '2026-06-25 15:45:00',
  },
  {
    id: 'T008', tenantNo: 'TZ2026008', tenantType: '个人', name: '老长沙旧物',
    idCard: '430103197911230033', creditCode: '', category: '文玩杂项', contact: '刘桂香',
    phone: '13707310008', bankName: '邮储银行长沙天心支行', bankAccount: '6217 9900 0000 8008 008',
    materials: ['身份证'], creditStatus: '正常', remark: '',
    createdAt: '2026-07-19 13:20:00',
  },
]

export const SEED_SESSIONS: BoothSession[] = [
  {
    id: 'S001', code: 'DJ20261001', name: '十月古玩交流会',
    startDate: '2026-10-01', endDate: '2026-10-07', applyDeadline: '2026-09-25',
    status: '已结束', rentAmount: 600, depositAmount: 400, remark: '国庆档期，已结束',
  },
  {
    id: 'S002', code: 'DJ20261101', name: '十一月文玩集市',
    startDate: '2026-11-01', endDate: '2026-11-15', applyDeadline: '2026-10-28',
    status: '已截止', rentAmount: 800, depositAmount: 500, remark: '正在进行中',
  },
  {
    id: 'S003', code: 'DJ20261201', name: '十二月迎新年大集',
    startDate: '2026-12-01', endDate: '2026-12-10', applyDeadline: '2026-11-28',
    status: '报名中', rentAmount: 800, depositAmount: 500, remark: '当前报名档期',
  },
  {
    id: 'S004', code: 'DJ20270101', name: '元旦非遗手作专场',
    startDate: '2027-01-01', endDate: '2027-01-03', applyDeadline: '2026-12-28',
    status: '未开放', rentAmount: 900, depositAmount: 600, remark: '待开放报名',
  },
]

function buildUnits(): BoothUnit[] {
  const zones: BoothZone[] = BOOTH_ZONES
  const list: BoothUnit[] = []
  // 初始已租摊位：与既有占用态订单对应（UA02/UB03 租用中、UC04 待缴费、UB06 待审核）
  const rentedIds = new Set(['UA02', 'UB03', 'UC04', 'UB06'])
  zones.forEach((zone, zi) => {
    const prefix = ['A', 'B', 'C'][zi]
    for (let i = 1; i <= 8; i++) {
      const no = String(i).padStart(2, '0')
      const id = `U${prefix}${no}`
      list.push({
        id,
        code: `${prefix}${no}`,
        zone,
        area: 12,
        size: '3m×4m',
        position: `${zone}第${i}排`,
        enabled: true,
        rented: rentedIds.has(id),
      })
    }
  })
  return list
}

export const SEED_UNITS: BoothUnit[] = buildUnits()

export const SEED_ORDERS: BoothOrder[] = [
  {
    id: 'O001', orderNo: 'BT20260920001', sessionId: 'S001', sessionName: '十月古玩交流会',
    boothId: 'UA01', boothCode: 'A01', tenantId: 'T001', tenantName: '沁芳斋文化传播有限公司',
    category: '古玩字画', contact: '王建国', phone: '13707310001',
    startDate: '2026-10-01', endDate: '2026-10-07',
    rentAmount: 600, depositAmount: 400, discountAmount: 0, receivable: 1000, paidAmount: 1000,
    payMethod: '线下转账', status: '已到期', auditOpinion: '资质齐全，同意出租', auditTime: '2026-09-21 10:12:00',
    payTime: '2026-09-22 09:30:00', refundAmount: 0, createdAt: '2026-09-20 09:10:00', remark: '',
  },
  {
    id: 'O002', orderNo: 'BT20260920002', sessionId: 'S001', sessionName: '十月古玩交流会',
    boothId: 'UC07', boothCode: 'C07', tenantId: 'T006', tenantName: '木雕阿斌',
    category: '非遗手作', contact: '陈文斌', phone: '13707310006',
    startDate: '2026-10-01', endDate: '2026-10-07',
    rentAmount: 600, depositAmount: 400, discountAmount: 0, receivable: 1000, paidAmount: 1000,
    payMethod: '线上支付', status: '已退款', auditOpinion: '同意出租', auditTime: '2026-09-21 10:20:00',
    payTime: '2026-09-21 11:05:00', refundAmount: 320, createdAt: '2026-09-20 09:40:00',
    remark: '档期第 3 天申请退租，扣违约金 80 元',
  },
  {
    id: 'O003', orderNo: 'BT20261026001', sessionId: 'S002', sessionName: '十一月文玩集市',
    boothId: 'UB03', boothCode: 'B03', tenantId: 'T002', tenantName: '文玩老李',
    category: '文玩杂项', contact: '李茂林', phone: '13707310002',
    startDate: '2026-11-01', endDate: '2026-11-15',
    rentAmount: 800, depositAmount: 500, discountAmount: 0, receivable: 1300, paidAmount: 1300,
    payMethod: '线上支付', status: '租用中', auditOpinion: '同意出租', auditTime: '2026-10-26 14:02:00',
    payTime: '2026-10-26 15:20:00', refundAmount: 0, createdAt: '2026-10-26 11:30:00', remark: '',
  },
  {
    id: 'O004', orderNo: 'BT20261026002', sessionId: 'S002', sessionName: '十一月文玩集市',
    boothId: 'UA02', boothCode: 'A02', tenantId: 'T004', tenantName: '藏雅轩艺术品有限公司',
    category: '古玩字画', contact: '赵启明', phone: '13707310004',
    startDate: '2026-11-01', endDate: '2026-11-15',
    rentAmount: 800, depositAmount: 500, discountAmount: 100, receivable: 1200, paidAmount: 1200,
    payMethod: '线下转账', status: '租用中', auditOpinion: '同意出租，给予 100 元老摊主优惠', auditTime: '2026-10-26 14:10:00',
    payTime: '2026-10-27 09:00:00', refundAmount: 0, createdAt: '2026-10-26 12:05:00', remark: '老摊主优惠 100 元',
  },
  {
    id: 'O005', orderNo: 'BT20261108001', sessionId: 'S003', sessionName: '十二月迎新年大集',
    boothId: 'UC04', boothCode: 'C04', tenantId: 'T008', tenantName: '老长沙旧物',
    category: '文玩杂项', contact: '刘桂香', phone: '13707310008',
    startDate: '2026-12-01', endDate: '2026-12-10',
    rentAmount: 800, depositAmount: 500, discountAmount: 0, receivable: 1300, paidAmount: 0,
    payMethod: '', status: '待缴费', auditOpinion: '审核通过，请按期缴费', auditTime: '2026-11-09 10:00:00',
    payTime: '', refundAmount: 0, createdAt: '2026-11-08 16:20:00', remark: '',
  },
  {
    id: 'O006', orderNo: 'BT20261110001', sessionId: 'S003', sessionName: '十二月迎新年大集',
    boothId: 'UB06', boothCode: 'B06', tenantId: 'T003', tenantName: '湘绣坊',
    category: '非遗手作', contact: '周翠兰', phone: '13707310003',
    startDate: '2026-12-01', endDate: '2026-12-10',
    rentAmount: 800, depositAmount: 500, discountAmount: 0, receivable: 1300, paidAmount: 0,
    payMethod: '', status: '待审核', auditOpinion: '', auditTime: '',
    payTime: '', refundAmount: 0, createdAt: '2026-11-10 15:40:00', remark: '商户端提交',
  },
  {
    id: 'O007', orderNo: 'BT20261109001', sessionId: 'S003', sessionName: '十二月迎新年大集',
    boothId: 'UA05', boothCode: 'A05', tenantId: 'T005', tenantName: '石语斋',
    category: '文玩杂项', contact: '孙德海', phone: '13707310005',
    startDate: '2026-12-01', endDate: '2026-12-10',
    rentAmount: 800, depositAmount: 500, discountAmount: 0, receivable: 1300, paidAmount: 0,
    payMethod: '', status: '已驳回', auditOpinion: '经营品类与 A 区古玩字画定位不符，请改选 B 区摊位',
    auditTime: '2026-11-09 17:30:00', payTime: '', refundAmount: 0, createdAt: '2026-11-09 15:10:00', remark: '',
  },
]

export const SEED_RECEIPTS: BoothReceipt[] = [
  { id: 'R001', receiptNo: 'SK20260922001', orderNo: 'BT20260920001', tenantName: '沁芳斋文化传播有限公司', type: '租金', amount: 600, method: '线下转账', status: '已到账', time: '2026-09-22 09:30:00', operator: '财务-周敏' },
  { id: 'R002', receiptNo: 'SK20260922002', orderNo: 'BT20260920001', tenantName: '沁芳斋文化传播有限公司', type: '押金', amount: 400, method: '线下转账', status: '已到账', time: '2026-09-22 09:30:00', operator: '财务-周敏' },
  { id: 'R003', receiptNo: 'SK20260921001', orderNo: 'BT20260920002', tenantName: '木雕阿斌', type: '租金', amount: 600, method: '线上支付', status: '已到账', time: '2026-09-21 11:05:00', operator: '系统' },
  { id: 'R004', receiptNo: 'SK20260921002', orderNo: 'BT20260920002', tenantName: '木雕阿斌', type: '押金', amount: 400, method: '线上支付', status: '已到账', time: '2026-09-21 11:05:00', operator: '系统' },
  { id: 'R005', receiptNo: 'TK20261003001', orderNo: 'BT20260920002', tenantName: '木雕阿斌', type: '退款', amount: 320, method: '线上支付', status: '已退款', time: '2026-10-03 10:15:00', operator: '财务-周敏' },
  { id: 'R006', receiptNo: 'SK20261026001', orderNo: 'BT20261026001', tenantName: '文玩老李', type: '租金', amount: 800, method: '线上支付', status: '已到账', time: '2026-10-26 15:20:00', operator: '系统' },
  { id: 'R007', receiptNo: 'SK20261026002', orderNo: 'BT20261026001', tenantName: '文玩老李', type: '押金', amount: 500, method: '线上支付', status: '已到账', time: '2026-10-26 15:20:00', operator: '系统' },
  { id: 'R008', receiptNo: 'SK20261027001', orderNo: 'BT20261026002', tenantName: '藏雅轩艺术品有限公司', type: '租金', amount: 700, method: '线下转账', status: '已到账', time: '2026-10-27 09:00:00', operator: '财务-周敏' },
  { id: 'R009', receiptNo: 'SK20261027002', orderNo: 'BT20261026002', tenantName: '藏雅轩艺术品有限公司', type: '押金', amount: 500, method: '线下转账', status: '已到账', time: '2026-10-27 09:00:00', operator: '财务-周敏' },
]

/* ============ 工具函数 ============ */

export function today(): string {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function nowTime(): string {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

export function money(n: number): string {
  return Number(n || 0).toLocaleString('zh-CN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })
}
