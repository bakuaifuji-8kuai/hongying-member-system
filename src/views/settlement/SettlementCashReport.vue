<template>
  <BaseListPage
    ref="listRef"
    :filters="filters"
    :columns="columns"
    :fetch-data="fetchData"
    show-index
  >
    <template #action-bar>
      <el-button type="success" @click="handleExport">
        <el-icon><component :is="'Download'" /></el-icon>导出
      </el-button>
    </template>
  </BaseListPage>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'
import api from '@/utils/api'

const listRef = ref()

const filters = [
  { prop: 'period', label: '期间', type: 'input' as const },
  { prop: 'reportScope', label: '范围', type: 'select' as const, options: [
    { label: '全量主体', value: '全量主体' },
    { label: '自身往来', value: '自身往来' },
  ] },
  { prop: 'entityCode', label: '主体', type: 'select' as const, options: [] },
]

const columns = [
  { prop: 'reportNo', label: '报表编号', width: 200 },
  { prop: 'entityName', label: '主体名称', minWidth: 160 },
  { prop: 'period', label: '期间', width: 120 },
  { prop: 'totalAmount', label: '汇总金额', width: 140, align: 'right' as const },
  { prop: 'onlineAggregateAmount', label: '线上聚合结算', width: 150, align: 'right' as const },
  { prop: 'offlineRemitAmount', label: '线下往来', width: 140, align: 'right' as const },
  { prop: 'received', label: '已收', width: 120, align: 'right' as const },
  { prop: 'unreceived', label: '未收', width: 120, align: 'right' as const },
  { prop: 'reportScope', label: '范围', width: 110, align: 'center' as const },
]

async function fetchData(params: any): Promise<{ list: any[]; total: number }> {
  const query: Record<string, string> = {
    page: String(params.page || 1),
    pageSize: String(params.pageSize || 20),
  }
  if (params.period) query.period = params.period
  if (params.reportScope) query.reportScope = params.reportScope
  if (params.entityCode) query.entityCode = params.entityCode
  const qs = new URLSearchParams(query).toString()
  const data = await api.get<{ list: any[]; total: number }>(`/v1/settlement/cash-report?${qs}`)
  return {
    list: (data.list || []).map((item: any) => ({
      reportNo: item.reportNo || '',
      entityName: item.entityName || '',
      period: item.period || '',
      totalAmount: item.totalAmount || '¥0.00',
      onlineAggregateAmount: item.onlineAggregateAmount || '¥0.00',
      offlineRemitAmount: item.offlineRemitAmount || '¥0.00',
      received: item.received || '¥0.00',
      unreceived: item.unreceived || '¥0.00',
      reportScope: item.reportScope || '',
    })),
    total: data.total || 0,
  }
}

function handleExport() {
  ElMessage.success('导出成功')
}
</script>
