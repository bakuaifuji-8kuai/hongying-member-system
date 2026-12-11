<template>
  <div class="page-container">
    <el-alert
      title="说明"
      type="info"
      :closable="false"
      show-icon
      class="tip-alert"
    >
      <template #default>
        集团账号查看汇总数据，子公司仅查看自身往来
      </template>
    </el-alert>

    <BaseListPage
      ref="listRef"
      :filters="filters"
      :columns="columns"
      :fetch-data="fetchData"
      show-index
    >
      <template #action-bar>
        <el-button type="success" @click="handleExport">导出Excel（开票依据）</el-button>
      </template>
    </BaseListPage>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'
import type { FilterOption, TableColumn } from '@/components/BaseListPage.vue'
import { api } from '@/utils/api'

const listRef = ref()

const entityOptions = [
  { label: '泓盈集团总部', value: 'TH_GROUP' },
  { label: '泓盈华南区公司', value: 'TH_SOUTH_CHINA' },
  { label: '泓盈华东区公司', value: 'TH_EAST_CHINA' },
  { label: '泓盈华北区公司', value: 'TH_NORTH_CHINA' },
  { label: '泓盈西南区公司', value: 'TH_SOUTHWEST' },
]

const filters = [
  { prop: 'period', label: '期间', type: 'input' as const, placeholder: '例：2026-07' },
  {
    prop: 'reportScope',
    label: '范围',
    type: 'select' as const,
    options: [
      { label: '参与清算主体', value: 'SETTLEMENT_PARTICIPANTS' },
      { label: '全量主体', value: 'ALL_ENTITIES' },
    ],
  },
  { prop: 'entityCode', label: '主体', type: 'select' as const, options: entityOptions },
]

const columns = [
  { prop: 'reportNo', label: '报表编号', width: 180 },
  { prop: 'entityName', label: '主体名称', minWidth: 180 },
  { prop: 'period', label: '期间', width: 110, align: 'center' as const },
  { prop: 'issuedPoints', label: '积分发放', width: 130, align: 'right' as const },
  { prop: 'settleableConsumePoints', label: '可清算消耗', width: 130, align: 'right' as const },
  { prop: 'pendingCost', label: '待承担成本', width: 130, align: 'right' as const },
  { prop: 'settledCost', label: '已清算成本', width: 130, align: 'right' as const },
  { prop: 'reportScope', label: '范围', width: 140, align: 'center' as const },
]

function handleExport() {
  ElMessage.success('正在导出对账报表Excel，此文件可作为开票依据')
}

interface PointsReportItem {
  reportNo: string
  entityName: string
  period: string
  issuedPoints: number
  settleableConsumePoints: number
  pendingCost: number
  settledCost: number
  reportScope: string
}

interface ListResponse {
  list: PointsReportItem[]
  total: number
}

async function fetchData(params: any): Promise<ListResponse> {
  const qs = new URLSearchParams(params as any).toString()
  return api.get<ListResponse>(`/v1/settlement/points-report?${qs}`)
}
</script>

<style scoped lang="scss">
.tip-alert {
  margin-bottom: 12px;
}
</style>
