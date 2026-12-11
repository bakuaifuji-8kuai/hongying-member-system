<template>
  <div class="page-container">
    <BaseListPage
      ref="listRef"
      :filters="filters"
      :columns="columns"
      :fetch-data="fetchData"
      show-index
      show-action
      :action-width="140"
    >
      <template #action-bar>
        <el-button type="success" @click="handleExport">导出</el-button>
      </template>

      <template #baseRate="{ row }">
        <span style="color: #909399">{{ row.baseRate }}</span>
        <el-tooltip content="集团基准，锁定不可修改" placement="top">
          <el-icon style="margin-left: 4px; color: #c0c4cc"><Lock /></el-icon>
        </el-tooltip>
      </template>

      <template #pointsMultiplier="{ row }">
        <template v-if="row._editing">
          <el-input-number
            v-model="row._tempMultiplier"
            :min="0"
            :max="10"
            :step="0.1"
            :precision="2"
            controls-position="right"
            size="small"
            style="width: 120px"
          />
        </template>
        <template v-else>
          <span>{{ row.pointsMultiplier }}</span>
        </template>
      </template>

      <template #validDays="{ row }">
        <template v-if="row._editing">
          <el-input-number
            v-model="row._tempValidDays"
            :min="0"
            :max="36500"
            :step="1"
            controls-position="right"
            size="small"
            style="width: 120px"
          />
          <span style="margin-left: 6px; color: #909399">天</span>
        </template>
        <template v-else>
          <span>{{ row.validDays }} 天</span>
        </template>
      </template>

      <template #action="{ row }">
        <template v-if="row._editing">
          <el-button type="success" link size="small" @click="handleSave(row)">保存</el-button>
          <el-button type="info" link size="small" @click="handleCancel(row)">取消</el-button>
        </template>
        <template v-else>
          <el-button type="primary" link size="small" @click="handleEdit(row)">编辑</el-button>
        </template>
      </template>
    </BaseListPage>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { Lock } from '@element-plus/icons-vue'
import BaseListPage from '@/components/BaseListPage.vue'
import api from '@/utils/api'

const listRef = ref()

interface PointsConfig {
  id: number
  entityCode: string
  entityName: string
  baseRate: string
  pointsMultiplier: number
  validDays: number
  operator: string
  updatedAt: string
  _editing?: boolean
  _tempMultiplier?: number
  _tempValidDays?: number
  _saving?: boolean
}

const filters = [
  { prop: 'entityName', label: '主体名称', type: 'input' as const },
]

const columns = [
  { prop: 'entityCode', label: '主体编号', width: 120 },
  { prop: 'entityName', label: '主体名称', minWidth: 180 },
  {
    prop: 'baseRate',
    label: '集团基准',
    width: 160,
    align: 'center' as const,
    slot: 'baseRate',
  },
  {
    prop: 'pointsMultiplier',
    label: '积分倍率',
    width: 180,
    align: 'center' as const,
    slot: 'pointsMultiplier',
  },
  {
    prop: 'validDays',
    label: '积分有效期',
    width: 200,
    align: 'center' as const,
    slot: 'validDays',
  },
  { prop: 'operator', label: '操作人', width: 110 },
  { prop: 'updatedAt', label: '更新时间', width: 180 },
]

async function fetchData(params: any): Promise<{ list: PointsConfig[]; total: number }> {
  const query: Record<string, string> = {
    page: String(params.page || 1),
    pageSize: String(params.pageSize || 20),
  }
  if (params.entityName) query.entityName = params.entityName
  const qs = new URLSearchParams(query).toString()
  const data = await api.get<{ list: any[]; total: number }>(`/v1/settlement/points-config?${qs}`)
  return {
    list: (data.list || []).map((item: any): PointsConfig => ({
      id: item.id,
      entityCode: item.entityCode || '',
      entityName: item.entityName || '',
      baseRate: item.baseRate ?? '1.00',
      pointsMultiplier: Number(item.pointsMultiplier) || 1,
      validDays: Number(item.validDays) || 365,
      operator: item.operator || '',
      updatedAt: item.updatedAt || '',
    })),
    total: data.total || 0,
  }
}

function handleEdit(row: PointsConfig) {
  row._editing = true
  row._tempMultiplier = row.pointsMultiplier
  row._tempValidDays = row.validDays
}

function handleCancel(row: PointsConfig) {
  row._editing = false
  row._tempMultiplier = undefined
  row._tempValidDays = undefined
}

async function handleSave(row: PointsConfig) {
  const multiplier = Number(row._tempMultiplier)
  const validDays = Number(row._tempValidDays)

  if (isNaN(multiplier) || multiplier < 0) {
    ElMessage.warning('积分倍率不能为负数')
    return
  }
  if (isNaN(validDays) || validDays < 0) {
    ElMessage.warning('积分有效期不能为负数')
    return
  }
  if (validDays > 36500) {
    ElMessage.warning('积分有效期最长100年（36500天）')
    return
  }

  row._saving = true
  try {
    await api.put(`/v1/settlement/points-config/${row.id}`, {
      pointsMultiplier: multiplier,
      validDays: validDays,
    })
    row.pointsMultiplier = multiplier
    row.validDays = validDays
    row._editing = false
    row._tempMultiplier = undefined
    row._tempValidDays = undefined
    ElMessage.success('保存成功')
    listRef.value?.loadData()
  } catch (err: any) {
    ElMessage.error(err.message || '保存失败')
  } finally {
    row._saving = false
  }
}

function handleExport() {
  ElMessage.success('导出任务已创建，请稍后在导出中心下载')
}
</script>
