<template>
  <div class="page-container">
    <el-alert
      title="操作说明"
      type="info"
      :closable="false"
      show-icon
      style="margin-bottom: 16px"
    >
      <template #default>
        <span>开关仅影响生效后新发放业务数据，不修改历史积分批次规则，所有变更留存审计日志。</span>
      </template>
    </el-alert>

    <BaseListPage
      ref="listRef"
      :filters="filters"
      :columns="columns"
      :fetch-data="fetchData"
      show-index
      show-action
      :action-width="140"
    >
      <template #crossPoints="{ row }">
        <el-switch
          v-model="row.canCrossEntityPoints"
          :loading="row._loadingPoints"
          active-text="允许"
          inactive-text="禁止"
          @change="(val: boolean) => handleSwitchChange(row, 'canCrossEntityPoints', val)"
        />
      </template>

      <template #crossCash="{ row }">
        <el-switch
          v-model="row.canCrossEntityCash"
          :loading="row._loadingCash"
          active-text="允许"
          inactive-text="禁止"
          @change="(val: boolean) => handleSwitchChange(row, 'canCrossEntityCash', val)"
        />
      </template>

      <template #action="{ row }">
        <el-button type="primary" link size="small" @click="handleViewAudit(row)">查看变更记录</el-button>
      </template>
    </BaseListPage>

    <el-dialog v-model="auditVisible" title="变更记录详情" width="720px">
      <div v-if="currentItem" class="audit-header">
        <el-descriptions :column="2" border size="small">
          <el-descriptions-item label="主体编号">{{ currentItem.entityCode }}</el-descriptions-item>
          <el-descriptions-item label="主体名称">{{ currentItem.entityName }}</el-descriptions-item>
        </el-descriptions>
      </div>
      <div style="margin-top: 16px">
        <el-timeline v-if="auditLogs.length">
          <el-timeline-item
            v-for="(log, idx) in auditLogs"
            :key="idx"
            :timestamp="log.opTime"
            placement="top"
          >
            <el-card shadow="never">
              <div class="audit-log-item">
                <div class="audit-log-title">
                  <span class="log-operator">{{ log.operator }}</span>
                  <el-tag size="small" :type="logTypeTag(log.actionType)">
                    {{ log.actionType }}
                  </el-tag>
                </div>
                <div v-if="log.changes && log.changes.length" class="audit-changes">
                  <div v-for="(change, cIdx) in log.changes" :key="cIdx" class="change-row">
                    <span class="change-field">{{ change.field }}：</span>
                    <span class="change-before">{{ formatValue(change.before) }}</span>
                    <el-icon class="change-arrow"><ArrowRight /></el-icon>
                    <span class="change-after">{{ formatValue(change.after) }}</span>
                  </div>
                </div>
                <div v-if="log.reason" class="audit-reason">
                  变更说明：{{ log.reason }}
                </div>
              </div>
            </el-card>
          </el-timeline-item>
        </el-timeline>
        <el-empty v-else description="暂无变更记录" />
      </div>
      <template #footer>
        <el-button @click="auditVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ArrowRight } from '@element-plus/icons-vue'
import BaseListPage from '@/components/BaseListPage.vue'
import api from '@/utils/api'

const listRef = ref()

interface EntitySwitch {
  id: number
  entityCode: string
  entityName: string
  canCrossEntityPoints: boolean
  canCrossEntityCash: boolean
  effectTime: string
  auditTrail: string
  operator: string
  updatedAt: string
  _loadingPoints?: boolean
  _loadingCash?: boolean
}

interface AuditLog {
  opTime: string
  operator: string
  actionType: string
  reason: string
  changes?: { field: string; before: any; after: any }[]
}

const filters = [
  { prop: 'entityName', label: '主体名称', type: 'input' as const },
]

const columns = [
  { prop: 'entityCode', label: '主体编号', width: 120 },
  { prop: 'entityName', label: '主体名称', minWidth: 180 },
  {
    prop: 'canCrossEntityPoints',
    label: '积分跨主体清算',
    width: 160,
    align: 'center' as const,
    slot: 'crossPoints',
  },
  {
    prop: 'canCrossEntityCash',
    label: '现金跨主体结算',
    width: 160,
    align: 'center' as const,
    slot: 'crossCash',
  },
  { prop: 'effectTime', label: '生效时间', width: 180 },
  { prop: 'auditTrail', label: '变更说明', minWidth: 200 },
  { prop: 'operator', label: '操作人', width: 110 },
  { prop: 'updatedAt', label: '更新时间', width: 180 },
]

async function fetchData(params: any): Promise<{ list: EntitySwitch[]; total: number }> {
  const query: Record<string, string> = {
    page: String(params.page || 1),
    pageSize: String(params.pageSize || 20),
  }
  if (params.entityName) query.entityName = params.entityName
  const qs = new URLSearchParams(query).toString()
  const data = await api.get<{ list: any[]; total: number }>(`/v1/settlement/entity-switches?${qs}`)
  return {
    list: (data.list || []).map((item: any): EntitySwitch => ({
      id: item.id,
      entityCode: item.entityCode || '',
      entityName: item.entityName || '',
      canCrossEntityPoints: Boolean(item.canCrossEntityPoints),
      canCrossEntityCash: Boolean(item.canCrossEntityCash),
      effectTime: item.effectTime || '',
      auditTrail: item.auditTrail || '',
      operator: item.operator || '',
      updatedAt: item.updatedAt || '',
    })),
    total: data.total || 0,
  }
}

const auditVisible = ref(false)
const currentItem = ref<EntitySwitch | null>(null)
const auditLogs = ref<AuditLog[]>([])

function logTypeTag(type: string): 'primary' | 'success' | 'warning' | 'danger' | 'info' {
  if (type.includes('启用') || type.includes('新增')) return 'success'
  if (type.includes('停用')) return 'danger'
  if (type.includes('修改')) return 'warning'
  return 'info'
}

function formatValue(val: any): string {
  if (val === true || val === 'true') return '开启/允许'
  if (val === false || val === 'false') return '关闭/禁止'
  if (val === null || val === undefined || val === '') return '—'
  return String(val)
}

async function handleSwitchChange(
  row: EntitySwitch,
  field: 'canCrossEntityPoints' | 'canCrossEntityCash',
  newVal: boolean,
) {
  const loadingKey = field === 'canCrossEntityPoints' ? '_loadingPoints' : '_loadingCash'
  const fieldLabel = field === 'canCrossEntityPoints' ? '积分跨主体清算' : '现金跨主体结算'
  const actionText = newVal ? '开启' : '关闭'

  const { value: reason } = await ElMessageBox.prompt(
    `请输入${actionText}【${fieldLabel}】的变更说明`,
    '变更确认',
    {
      confirmButtonText: '确认变更',
      cancelButtonText: '取消',
      inputPlaceholder: '请输入变更原因（必填）',
      inputValidator: (v: string) => !!v?.trim() || '变更说明不能为空',
    },
  ).catch(() => ({ value: null }))

  if (!reason) {
    listRef.value?.loadData()
    return
  }

  ;(row as any)[loadingKey] = true
  try {
    await api.put(`/v1/settlement/entity-switches/${row.id}`, {
      [field]: newVal,
      reason,
    })
    ElMessage.success(`${fieldLabel}已${actionText}`)
    listRef.value?.loadData()
  } catch (err: any) {
    ElMessage.error(err.message || '操作失败')
    listRef.value?.loadData()
  } finally {
    ;(row as any)[loadingKey] = false
  }
}

async function handleViewAudit(row: EntitySwitch) {
  currentItem.value = row
  auditLogs.value = []
  auditVisible.value = true
  try {
    const data = await api.get<any>(`/v1/settlement/entity-switches/${row.id}/audit-logs`)
    auditLogs.value = (data.list || data || []) as AuditLog[]
  } catch (err: any) {
    ElMessage.error(err.message || '获取变更记录失败')
  }
}
</script>

<style scoped lang="scss">
.audit-log-item {
  .audit-log-title {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 10px;

    .log-operator {
      font-weight: 600;
      color: #303133;
    }
  }

  .audit-changes {
    background: #f5f7fa;
    padding: 10px 14px;
    border-radius: 4px;
    margin-bottom: 8px;

    .change-row {
      display: flex;
      align-items: center;
      padding: 3px 0;
      font-size: 13px;
      line-height: 1.6;

      .change-field {
        color: #606266;
        min-width: 110px;
      }

      .change-before {
        color: #909399;
        text-decoration: line-through;
      }

      .change-arrow {
        color: #409eff;
        margin: 0 8px;
      }

      .change-after {
        color: #67c23a;
        font-weight: 500;
      }
    }
  }

  .audit-reason {
    color: #606266;
    font-size: 13px;
    margin-top: 6px;
  }
}
</style>
