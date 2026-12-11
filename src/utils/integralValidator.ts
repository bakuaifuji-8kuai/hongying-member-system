/**
 * 积分调整校验工具
 * 拦截：负数/零、非整数、超额扣减、余额为 0 扣减、浮点精度问题（Epsilon）
 * 被 积分调整(IntegralAdjust.vue) 等页面复用
 */

/** 浮点精度容差 */
const EPSILON = 1e-8

export interface IntegralValidationResult {
  valid: boolean
  message?: string
}

/** 判断是否为正整数 */
export function isPositiveInteger(value: number): boolean {
  if (!Number.isFinite(value)) return false
  if (value <= 0) return false
  return Math.abs(value - Math.round(value)) < EPSILON
}

/** 判断是否为非负整数（允许 0） */
export function isNonNegativeInteger(value: number): boolean {
  if (!Number.isFinite(value)) return false
  if (value < 0) return false
  return Math.abs(value - Math.round(value)) < EPSILON
}

export interface AdjustOptions {
  /** 调整数值（正=增加，负=扣减） */
  amount: number
  /** 调整方向：add 增加 / deduct 扣减 */
  mode: 'add' | 'deduct'
  /** 当前可用积分（扣减时必填） */
  balance?: number
}

/**
 * 校验积分调整参数
 * @example
 * validateIntegralAdjustment({ amount: -5, mode: 'add' }) // => { valid: false, message: '积分增加数量不能为负数' }
 */
export function validateIntegralAdjustment(options: AdjustOptions): IntegralValidationResult {
  const { amount, mode, balance } = options

  // 非数字
  if (amount == null || !Number.isFinite(amount)) {
    return { valid: false, message: '请输入有效的积分数量' }
  }

  // 负数 / 零
  if (amount <= 0) {
    return { valid: false, message: '积分数量必须大于 0' }
  }

  // 非整数
  if (Math.abs(amount - Math.round(amount)) >= EPSILON) {
    return { valid: false, message: '积分数量必须为整数' }
  }

  // 扣减：超额 / 余额为 0
  if (mode === 'deduct') {
    if (balance == null) {
      return { valid: false, message: '缺少当前可用积分，无法校验扣减' }
    }
    if (balance <= 0) {
      return { valid: false, message: '当前可用积分为 0，无法扣减' }
    }
    // 浮点精度保护
    if (amount - balance > EPSILON) {
      return { valid: false, message: `扣减积分不能超过当前可用积分（${balance}）` }
    }
  }

  return { valid: true }
}

/** 扣减后余额（带精度保护，不会小于 0） */
export function calcDeductBalance(balance: number, amount: number): number {
  const result = balance - amount
  return result < 0 ? 0 : Math.round(result * 1e8) / 1e8
}

/** 增加后余额 */
export function calcAddBalance(balance: number, amount: number): number {
  return Math.round((balance + amount) * 1e8) / 1e8
}

export default validateIntegralAdjustment
