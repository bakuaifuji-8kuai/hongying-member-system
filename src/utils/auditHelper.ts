/**
 * 审核流全局工具
 *
 * 用法 —— 创建页：
 *   import { useAuditStore } from '@/stores/audit'
 *   import { withAudit } from '@/utils/auditHelper'
 *   const audit = useAuditStore()
 *
 *   function handleSave() {
 *     // 原来的保存逻辑... (saveData)
 *     const data = { ...form, status: '待发布' }
 *     audit.submit({
 *       bizType: '批量发券',
 *       name: form.activityName,
 *       code: form.activityCode,
 *       targetId: newId,
 *       targetModule: 'BatchCoupon',
 *     })
 *     // 根据返回值决定本地状态
 *   }
 *
 * 用法 —— 列表页：
 *   import { setupAuditListener } from '@/utils/auditHelper'
 *   setupAuditListener(tableData, { moduleName: 'BatchCoupon' })
 *   // 审核通过后自动把 row.status 从 '待审核' → '待发布'
 *   // 审核驳回后自动把 row.status 从 '待审核' → '已驳回'
 */

import { onMounted, onBeforeUnmount } from 'vue'

interface ListenerOptions {
  /** 业务模块名，匹配 auditStore 里的 targetModule */
  moduleName: string
  /** 审核通过后状态改成啥，默认 '待发布' */
  approvedStatus?: string
  /** 审核驳回后状态改成啥，默认 '已驳回' */
  rejectedStatus?: string
  /** 是否按 name + code 匹配（某些页面没有 targetId） */
  matchBy?: 'targetId' | 'name-code'
}

/**
 * 列表页：监听审核通过/驳回事件，自动改本地 mock ref 状态
 * @param tableData 本地 ref 列表
 * @param options 配置
 */
export function setupAuditListener(
  tableData: { value: any[] },
  options: ListenerOptions
) {
  const {
    moduleName,
    approvedStatus = '待发布',
    rejectedStatus = '已驳回',
    matchBy = 'targetId',
  } = options

  function findRow(detail: any): any | undefined {
    if (!detail) return undefined
    // 只处理 targetModule 匹配的
    if (detail.targetModule && detail.targetModule !== moduleName) return undefined

    if (matchBy === 'targetId' && detail.targetId !== undefined) {
      return tableData.value.find((r: any) =>
        String(r.id) === String(detail.targetId) ||
        String(r.code) === String(detail.code)
      )
    }
    // fallback: 按 name + code
    return tableData.value.find((r: any) =>
      r.name === detail.name || r.code === detail.code
    )
  }

  function onApproved(e: Event) {
    const detail = (e as CustomEvent).detail
    const row = findRow(detail)
    if (row) {
      row.status = approvedStatus
      // 删掉 _audit 标记（如果有的话）
      if ('_audit' in row) delete (row as any)._audit
    }
  }

  function onRejected(e: Event) {
    const detail = (e as CustomEvent).detail
    const row = findRow(detail)
    if (row) {
      row.status = rejectedStatus
      ;(row as any)._audit = { status: '已驳回', opinion: detail.auditOpinion }
    }
  }

  onMounted(() => {
    window.addEventListener('audit:approved', onApproved as EventListener)
    window.addEventListener('audit:rejected', onRejected as EventListener)
  })
  onBeforeUnmount(() => {
    window.removeEventListener('audit:approved', onApproved as EventListener)
    window.removeEventListener('audit:rejected', onRejected as EventListener)
  })
}

/**
 * 带审核的状态映射：列表页 status column 用
 * 把 auditStatus (待审核/已驳回/审核通过) + 业务状态 (待发布/执行中/已结束) 映射成一个显示值
 */
export function getMergedStatus(row: any): string {
  if (!row) return ''
  // 如果有审核标记，优先显示审核状态
  if (row._audit?.status === '已驳回') return '已驳回'
  if (row.status === '待审核') return '待审核'
  // 正常业务状态
  return row.status || ''
}

/** 带审核的 status tag 类型映射 */
export function getMergedStatusType(status: string): 'primary' | 'success' | 'warning' | 'info' | 'danger' {
  const s = status || ''
  if (s === '待审核') return 'warning'
  if (s === '已驳回') return 'danger'
  if (s === '审核通过') return 'success'
  if (s === '待发布') return 'info'
  if (s === '执行中' || s === '进行中') return 'success'
  if (s === '已结束') return 'info'
  return 'info'
}

/** 判断行是否需要审核按钮禁用心 */
export function isAuditing(row: any): boolean {
  return row?.status === '待审核' || row?._audit?.status === '已驳回'
}
