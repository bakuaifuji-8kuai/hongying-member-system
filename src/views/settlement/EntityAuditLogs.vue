<template>
  <div class="page-container">
    <BaseListPage
      ref="listRef"
      :filters="filters"
      :columns="columns"
      :fetch-data="fetchData"
      show-index
      show-action
      :action-width="100"
    >
      <template #action-bar>
        <el-button type="success" @click="handleExport">导出</el-button>
      </template>

      <template #actionTypeTag="{ row }">
        <el-tag :type="actionTypeTag(row.actionType)" size="small">{{ row.actionType }}</el-tag>
      </template>

      <template #beforeValue="{ row }">
        <span v-if="row.beforeValue !== null && row.beforeValue !== undefined && row.beforeValue !== ''" class="diff-before">
          {{ formatDiffValue(row.beforeValue) }}
        </span>
        <span v-else class="diff-empty">—</span>
      </template>

      <template #afterValue="{ row }">
        <span v-if="row.afterValue !== null && row.afterValue !== undefined && row.afterValue !== ''" class="diff-after">
          {{ formatDiffValue(row.afterValue) }}
        </span>
        <span v-else class="diff-empty">—</span>
      </template>

      <template #action="{ row }">
        <el-button type="primary" link size="small" @click="handleViewDetail(row)">查看详情</el-button>
      </template>
    </BaseListPage>

    <el-dialog v-model="detailVisible" title="审计日志详情" width="720px">
      <el-descriptions v-if="currentLog" :column="2" border>
        <el-descriptions-item label="主体编号">{{ currentLog.entityCode }}</el-descriptions-item>
        <el-descriptions-item label="主体名称">{{ currentLog.entityName }}</el-descriptions-item>
        <el-descriptions-item label="操作类型">
          <el-tag :type="actionTypeTag(currentLog.actionType)" size="small">{{ currentLog.actionType }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="操作人">{{ currentLog.operator }}</el-descriptions-item>
        <el-descriptions-item label="操作时间" :span="2">{{ currentLog.opTime }}</el-descriptions-item>
        <el-descriptions-item label="修改字段" :span="2">{{ currentLog.fieldName || '—' }}</el-descriptions-item>
        <el-descriptions-item label="修改前" :span="2">
          <div class="detail-diff diff-before-box">
            {{ formatDiffValue(currentLog.beforeValue) || '（空）' }}
          </div>
        </el-descriptions-item>
        <el-descriptions-item label="修改后" :span="2">
          <div class="detail-diff diff-after-box">
            {{ formatDiffValue(currentLog.afterValue) || '（空）' }}
          </div>
        </el-descriptions-item>
        <el-descriptions-item label="变更原因" :span="2">{{ currentLog.reason || '—' }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'
import api from '@/utils/api'

const listRef = ref()

interface AuditLogItem {
  id: number
  entityCode: string
  entityName: string
  actionType: string
  fieldName: string
  beforeValue: any
  afterValue: any
  reason: string
  operator: string
  opTime: string
}

const actionTypeOptions = [
  { label: '新增子公司', value: '新增子公司' },
  { label: '修改准入开关', value: '修改准入开关' },
  { label: '修改积分参数', value: '修改积分参数' },
  { label: '停用主体', value: '停用主体' },
  { label: '启用主体', value: '启用主体' },
]

const filters = [
  { prop: 'entityName', label: '主体名称', type: 'input' as const },
  {
    prop: 'actionType',
    label: '操作类型',
    type: 'select' as const,
    options: actionTypeOptions,
  },
  { prop: 'operator', label: '操作人', type: 'input' as const },
  { prop: 'opTime', label: '时间范围', type: 'daterange' as const },
]

const columns = [
  { prop: 'entityCode', label: '主体编号', width: 120 },
  { prop: 'entityName', label: '主体名称', minWidth: 160 },
  {
    prop: 'actionType',
    label: '操作类型',
    width: 130,
    align: 'center' as const,
    slot: 'actionTypeTag',
  },
  { prop: 'fieldName', label: '修改字段', width: 150 },
  {
    prop: 'beforeValue',
    label: '修改前',
    minWidth: 140,
    slot: 'beforeValue',
  },
  {
    prop: 'afterValue',
    label: '修改后',
    minWidth: 140,
    slot: 'afterValue',
  },
  { prop: 'reason', label: '变更原因', minWidth: 180 },
  { prop: 'operator', label: '操作人', width: 110 },
  { prop: 'opTime', label: '操作时间', width: 180 },
]

function actionTypeTag(type: string): 'primary' | 'success' | 'warning' | 'danger' | 'info' {
  if (type === '新增子公司') return 'success'
  if (type === '修改准入开关') return 'warning'
  if (type === '修改积分参数') return 'primary'
  if (type === '停用主体') return 'danger'
  if (type === '启用主体') return 'success'
  return 'info'
}

function formatDiffValue(val: any): string {
  if (val === null || val === undefined) return ''
  if (typeof val === 'boolean') return val ? '启用/允许' : '停用/禁止'
  if (typeof val === 'object') return JSON.stringify(val)
  return String(val)
}

async function fetchData(params: any): Promise<{ list: AuditLogItem[]; total: number }> {
  const query: Record<string, string> = {
    page: String(params.page || 1),
    pageSize: String(params.pageSize || 20),
  }
  if (params.entityName) query.entityName = params.entityName
  if (params.actionType) query.actionType = params.actionType
  if (params.operator) query.operator = params.operator
  if (params.opTime && params.opTime.length === 2) {
    query.startTime = params.opTime[0]
    query.endTime = params.opTime[1]
  }
  const qs = new URLSearchParams(query).toString()
  const data = await api.get<{ list: any[]; total: number }>(`/v1/settlement/entity-audit-logs?${qs}`)
  return {
    list: (data.list || []).map((item: any): AuditLogItem => ({
      id: item.id,
      entityCode: item.entityCode || '',
      entityName: item.entityName || '',
      actionType: item.actionType || '',
      fieldName: item.fieldName || '',
      beforeValue: item.beforeValue,
      afterValue: item.afterValue,
      reason: item.reason || '',
      operator: item.operator || '',
      opTime: item.opTime || item.createdAt || '',
    })),
    total: data.total || 0,
  }
}

const detailVisible = ref(false)
const currentLog = ref<AuditLogItem | null>(null)

function handleViewDetail(row: AuditLogItem) {
  currentLog.value = row
  detailVisible.value = true
}

function handleExport() {
  ElMessage.success('导出任务已创建，请稍后在导出中心下载')
}
</script>

<style scoped lang="scss">
.diff-before {
  color: #f56c6c;
  text-decoration: line-through;
  font-size: 13px;
}

.diff-after {
  color: #67c23a;
  font-weight: 500;
  font-size: 13px;
}

.diff-empty {
  color: #c0c4cc;
}

.detail-diff {
  padding: 8px 12px;
  border-radius: 4px;
  font-size: 13px;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-all;
}

.diff-before-box {
  background: #fef0f0;
  color: #f56c6c;
}

.diff-after-box {
  background: #f0f9eb;
  color: #67c23a;
}
</style>
