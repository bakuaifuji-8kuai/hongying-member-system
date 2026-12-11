/**
 * 审核中心 Pinia Store
 * 统一管理所有券/活动的审核流程，localStorage 持久化
 *
 * 状态流：提交 → 待审核 → 通过/驳回 → (驳回可重新提交)
 * 白名单 bizType 可跳过审核直接生效
 */
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export type AuditStatus = '待审核' | '审核通过' | '已驳回'

export interface AuditRecord {
  id: string                    // 审核单 ID
  bizType: string               // 业务类型：优惠券/互动活动/积分活动/拉新活动/支付有礼/会员福利/...
  name: string                  // 被审核对象名称
  code?: string                 // 被审核对象编码（可选）
  applyer: string               // 提交人
  applyTime: string             // 提交时间
  status: AuditStatus
  auditTime?: string            // 审核时间
  auditOpinion?: string         // 审核意见
  payload?: Record<string, any> // 原始提交数据（可选，详情展示用）
  targetId?: string | number    // 关联的业务对象 ID（用于审核通过后联动改状态）
  targetModule?: string         // 关联的业务模块名（如 BatchCoupon / GoodsCoupon）
}

// localStorage key
const LS_KEY = 'audit_records_v1'

/** 白名单：这些 bizType 创建时直接生效不进审核流（可运营配置） */
// 空数组 = 全部走审核；填了 = 这些类型跳过审核
const SKIP_AUDIT_TYPES: string[] = [
  // 示例：'活动报名',
]

function now(): string {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

function genId(): string {
  return 'AUD' + Date.now() + Math.random().toString(36).slice(2, 6)
}

function loadFromLS(): AuditRecord[] {
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (!raw) return []
    return JSON.parse(raw) as AuditRecord[]
  } catch {
    return []
  }
}

export const useAuditStore = defineStore('audit', () => {
  // state
  const records = ref<AuditRecord[]>(loadFromLS())

  // 持久化
  watch(records, (v) => {
    localStorage.setItem(LS_KEY, JSON.stringify(v))
  }, { deep: true })

  // ===== getters =====
  const pendingCount = computed(() => records.value.filter(r => r.status === '待审核').length)
  const passedCount = computed(() => records.value.filter(r => r.status === '审核通过').length)
  const rejectedCount = computed(() => records.value.filter(r => r.status === '已驳回').length)

  const pendingByBizType = computed(() => {
    const map: Record<string, number> = {}
    records.value.filter(r => r.status === '待审核').forEach(r => {
      map[r.bizType] = (map[r.bizType] || 0) + 1
    })
    return map
  })

  // ===== actions =====

  /**
   * 提交审核（创建页调用）
   * @returns 审核单 ID（如果走了审核），或 null（如果白名单跳过）
   */
  function submit(payload: {
    bizType: string
    name: string
    code?: string
    applyer?: string
    targetId?: string | number
    targetModule?: string
    payloadData?: Record<string, any>
  }): string | null {
    // 白名单跳过 → 返回 null 让调用方知道直接生效
    if (SKIP_AUDIT_TYPES.includes(payload.bizType)) {
      return null
    }
    const rec: AuditRecord = {
      id: genId(),
      bizType: payload.bizType,
      name: payload.name,
      code: payload.code,
      applyer: payload.applyer || 'admin',
      applyTime: now(),
      status: '待审核',
      targetId: payload.targetId,
      targetModule: payload.targetModule,
      payload: payload.payloadData,
    }
    records.value.unshift(rec)
    return rec.id
  }

  /** 审核通过 */
  function approve(id: string, opinion?: string) {
    const r = records.value.find(x => x.id === id)
    if (!r) return
    r.status = '审核通过'
    r.auditTime = now()
    r.auditOpinion = opinion || '审核通过'
    // 发事件让各业务列表页自动刷新状态
    window.dispatchEvent(new CustomEvent('audit:approved', { detail: r }))
  }

  /** 审核驳回 */
  function reject(id: string, opinion: string) {
    const r = records.value.find(x => x.id === id)
    if (!r) return
    r.status = '已驳回'
    r.auditTime = now()
    r.auditOpinion = opinion
    window.dispatchEvent(new CustomEvent('audit:rejected', { detail: r }))
  }

  /** 重新提交（被驳回后） */
  function resubmit(id: string) {
    const r = records.value.find(x => x.id === id)
    if (!r) return
    r.status = '待审核'
    r.applyTime = now()
    r.auditTime = undefined
    r.auditOpinion = undefined
    window.dispatchEvent(new CustomEvent('audit:audit:resubmitted', { detail: r }))
  }

  /** 是否在白名单（可跳过审核） */
  function isSkipped(bizType: string): boolean {
    return SKIP_AUDIT_TYPES.includes(bizType)
  }

  /** 清空所有数据（调试用） */
  function reset() {
    records.value = []
  }

  return {
    records,
    pendingCount,
    passedCount,
    rejectedCount,
    pendingByBizType,
    submit,
    approve,
    reject,
    resubmit,
    isSkipped,
    reset,
  }
})
