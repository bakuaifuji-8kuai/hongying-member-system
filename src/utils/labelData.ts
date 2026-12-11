/**
 * 标签共享数据（labelData.ts）
 * 供「标签管理」「会员列表」「人群标签筛选」等模块统一使用，
 * 保证标签数据源唯一：手动标签/模型标签均来自本模块。
 */

export type TagType = 'manual' | 'model'

export interface ITagItem {
  id: string
  name: string
  /** 标签类型：manual 手动 / model 模型 */
  type: TagType
  /** 标签分类（10 类） */
  category: string
  /** 命中人数（演示） */
  memberCount?: number
  /** 规则描述（模型标签） */
  ruleDesc?: string
  /** 创建时间 */
  createTime?: string
  /** 状态：启用/停用 */
  status?: '启用' | '停用'
  /** 颜色 */
  color?: string
}

/** 标签分类（10 类） */
export const TAG_CATEGORIES = [
  '消费偏好',
  '消费能力',
  '活跃度',
  '生命周期',
  '积分行为',
  '营销偏好',
  '停车行为',
  '活动偏好',
  '来源渠道',
  '基础属性',
]

/** 标签颜色池 */
export const TAG_COLORS = [
  '#6366f1',
  '#8b5cf6',
  '#0ea5e9',
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#14b8a6',
  '#ec4899',
  '#84cc16',
  '#f97316',
]

/** 过滤字段分组（7 组 29 字段） */
export interface FilterField {
  field: string
  label: string
  type: 'input' | 'select' | 'number' | 'boolean' | 'date'
  options?: Array<{ label: string; value: any }>
  placeholder?: string
}

export interface FilterGroup {
  group: string
  groupLabel: string
  fields: FilterField[]
}

export const FILTER_GROUPS: FilterGroup[] = [
  {
    group: 'member',
    groupLabel: '会员属性',
    fields: [
      { field: 'level', label: '会员等级', type: 'select', options: [
        { label: '普通会员', value: '普通会员' },
        { label: '银卡会员', value: '银卡会员' },
        { label: '金卡会员', value: '金卡会员' },
        { label: '钻石会员', value: '钻石会员' },
        { label: '黑卡会员', value: '黑卡会员' },
      ] },
      { field: 'registerTime', label: '注册时间', type: 'date' },
      { field: 'source', label: '注册来源', type: 'select', options: [
        { label: '小程序', value: '小程序' },
        { label: '扫码', value: '扫码' },
        { label: '人工录入', value: '人工录入' },
        { label: '活动拉新', value: '活动拉新' },
      ] },
      { field: 'gender', label: '性别', type: 'select', options: [
        { label: '男', value: '男' },
        { label: '女', value: '女' },
      ] },
      { field: 'ageRange', label: '年龄区间', type: 'select', options: [
        { label: '18-25岁', value: '18-25' },
        { label: '26-35岁', value: '26-35' },
        { label: '36-45岁', value: '36-45' },
        { label: '46岁以上', value: '46+' },
      ] },
    ],
  },
  {
    group: 'consume',
    groupLabel: '消费行为',
    fields: [
      { field: 'consumeCount', label: '消费次数', type: 'number' },
      { field: 'consumeAmount', label: '累计消费金额', type: 'number' },
      { field: 'avgOrderAmount', label: '平均客单价', type: 'number' },
      { field: 'freqStore', label: '高频消费店铺', type: 'select', options: [
        { label: '洋湖水街-星巴克咖啡(1F)', value: '星巴克咖啡' },
        { label: '洋湖水街-海底捞火锅(3F)', value: '海底捞火锅' },
        { label: '洋湖水街-优衣库(2F)', value: '优衣库' },
        { label: '天心阁古玩城-永辉超市(B1)', value: '永辉超市' },
        { label: '天心阁古玩城-喜茶(1F)', value: '喜茶' },
      ] },
      { field: 'consumeTrend', label: '消费趋势', type: 'select', options: [
        { label: '上升', value: '上升' },
        { label: '平稳', value: '平稳' },
        { label: '下降', value: '下降' },
      ] },
    ],
  },
  {
    group: 'points',
    groupLabel: '积分行为',
    fields: [
      { field: 'pointsBalance', label: '当前积分余额', type: 'number' },
      { field: 'pointsGetCount', label: '累计获得积分', type: 'number' },
      { field: 'pointsConsumeCount', label: '累计消耗积分', type: 'number' },
      { field: 'pointsExpire', label: '积分即将过期', type: 'select', options: [
        { label: '7天内过期', value: '7' },
        { label: '30天内过期', value: '30' },
      ] },
    ],
  },
  {
    group: 'marketing',
    groupLabel: '营销行为',
    fields: [
      { field: 'couponCount', label: '持有优惠券数', type: 'number' },
      { field: 'couponUseRate', label: '券核销率', type: 'select', options: [
        { label: '高(≥80%)', value: 'high' },
        { label: '中(50%-80%)', value: 'mid' },
        { label: '低(<50%)', value: 'low' },
      ] },
      { field: 'couponPrefer', label: '偏好券类型', type: 'select', options: [
        { label: '满减券', value: '满减券' },
        { label: '折扣券', value: '折扣券' },
        { label: '停车券', value: '停车券' },
        { label: '团抵券', value: '团抵券' },
      ] },
      { field: 'giftPrefer', label: '偏好礼品', type: 'select', options: [
        { label: '实物礼品', value: '实物' },
        { label: '优惠券礼品', value: '优惠券' },
        { label: '停车券礼品', value: '停车券' },
      ] },
    ],
  },
  {
    group: 'parking',
    groupLabel: '停车行为',
    fields: [
      { field: 'parkingCount', label: '停车次数', type: 'number' },
      { field: 'parkingPlateCount', label: '绑定车牌数', type: 'number' },
      { field: 'parkingVip', label: '停车权益会员', type: 'boolean' },
    ],
  },
  {
    group: 'activity',
    groupLabel: '活动偏好',
    fields: [
      { field: 'signCount', label: '签到天数', type: 'number' },
      { field: 'activityJoinCount', label: '参与活动数', type: 'number' },
      { field: 'lotteryCount', label: '抽奖次数', type: 'number' },
      { field: 'surveyCount', label: '完成问卷数', type: 'number' },
    ],
  },
  {
    group: 'source',
    groupLabel: '注册来源',
    fields: [
      { field: 'channel', label: '注册渠道', type: 'select', options: [
        { label: '线下扫码', value: '线下扫码' },
        { label: '活动海报', value: '活动海报' },
        { label: '好友邀请', value: '好友邀请' },
      ] },
      { field: 'label', label: '来源标签', type: 'input' },
    ],
  },
]

/** 条件操作符 */
export const OPERATORS = [
  { label: '大于', value: 'gt' },
  { label: '大于等于', value: 'gte' },
  { label: '小于', value: 'lt' },
  { label: '小于等于', value: 'lte' },
  { label: '等于', value: 'eq' },
  { label: '不等于', value: 'neq' },
  { label: '属于', value: 'in' },
  { label: '包含', value: 'contains' },
]

export const OP_LABELS: Record<string, string> = {
  gt: '>',
  gte: '≥',
  lt: '<',
  lte: '≤',
  eq: '=',
  neq: '≠',
  in: '属于',
  contains: '包含',
}

export interface RuleCondition {
  field: string
  fieldLabel?: string
  operator: string
  value: any
}

export interface RuleGroup {
  /** 组内逻辑：and / or */
  logic: 'and' | 'or'
  conditions: RuleCondition[]
}

export interface ModelRule {
  groups: RuleGroup[]
  /** 组间逻辑：and / or */
  groupLogic: 'and' | 'or'
}

/** 格式化字段选项值（用于规则描述） */
function formatValue(field: string, value: any): string {
  if (value == null || value === '') return ''
  if (Array.isArray(value)) return `[${value.join('、')}]`
  // 日期类型展示原值
  if (typeof value === 'object' && value !== null) return ''
  return String(value)
}

/** 根据条件生成规则描述（使用各组自身的 logic） */
export function generateRuleDesc(rule?: ModelRule): string {
  if (!rule || !rule.groups || rule.groups.length === 0) return ''
  const parts = rule.groups.map((group) => {
    if (!group.conditions || group.conditions.length === 0) return ''
    const condTexts = group.conditions.map((cond) => {
      const label = cond.fieldLabel || cond.field
      const opLabel = OP_LABELS[cond.operator] || cond.operator
      const val = formatValue(cond.field, cond.value)
      return `${label} ${opLabel} ${val}`.trim()
    })
    return condTexts.join(group.logic === 'or' ? ' 或 ' : ' 且 ')
  })
  const valid = parts.filter(Boolean)
  return valid.join(rule.groupLogic === 'or' ? '；或 ' : '；且 ')
}

/** 标签默认演示数据 */
export const DEFAULT_TAGS: ITagItem[] = [
  { id: 'T001', name: '高价值会员', type: 'model', category: '消费能力', memberCount: 1280, status: '启用', color: TAG_COLORS[0], createTime: '2026-08-01 10:00:00' },
  { id: 'T002', name: '价格敏感型', type: 'model', category: '营销偏好', memberCount: 860, status: '启用', color: TAG_COLORS[4], createTime: '2026-08-01 10:05:00' },
  { id: 'T003', name: '品牌忠实者', type: 'model', category: '消费偏好', memberCount: 640, status: '启用', color: TAG_COLORS[2], createTime: '2026-08-01 10:10:00' },
  { id: 'T004', name: '活跃会员', type: 'model', category: '活跃度', memberCount: 2100, status: '启用', color: TAG_COLORS[5], createTime: '2026-08-01 10:15:00' },
  { id: 'T005', name: '沉睡会员', type: 'model', category: '生命周期', memberCount: 1500, status: '启用', color: TAG_COLORS[6], createTime: '2026-08-01 10:20:00' },
  { id: 'T006', name: '新注册会员', type: 'model', category: '生命周期', memberCount: 980, status: '启用', color: TAG_COLORS[3], createTime: '2026-08-01 10:25:00' },
  { id: 'T007', name: '本月生日会员', type: 'model', category: '基础属性', memberCount: 320, status: '启用', color: TAG_COLORS[7], createTime: '2026-08-01 10:30:00' },
  { id: 'T008', name: '优惠券使用者', type: 'model', category: '营销偏好', memberCount: 1760, status: '启用', color: TAG_COLORS[8], createTime: '2026-08-01 10:35:00' },
  { id: 'T009', name: '首单会员', type: 'model', category: '生命周期', memberCount: 1150, status: '启用', color: TAG_COLORS[9], createTime: '2026-08-01 10:40:00' },
  { id: 'T010', name: '邀请达人', type: 'model', category: '来源渠道', memberCount: 210, status: '启用', color: TAG_COLORS[1], createTime: '2026-08-01 10:45:00' },
]

/** 获取标签集合（localStorage 持久化，无则用默认） */
const TAG_DB_KEY = 'lw_labels'

export function getTags(): ITagItem[] {
  try {
    const raw = localStorage.getItem(TAG_DB_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    /* ignore */
  }
  localStorage.setItem(TAG_DB_KEY, JSON.stringify(DEFAULT_TAGS))
  return [...DEFAULT_TAGS]
}

export function saveTags(list: ITagItem[]): void {
  localStorage.setItem(TAG_DB_KEY, JSON.stringify(list))
}
