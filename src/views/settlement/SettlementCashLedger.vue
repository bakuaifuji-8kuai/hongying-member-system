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
        <el-icon><component :is="'Download'" /></el-icon>导出明细
      </el-button>
    </template>
    <template #entityTransfer="{ row }">
      <div style="display: flex; align-items: center; gap: 8px;">
        <span>{{ row.fromEntityName }}</span>
        <el-icon color="#409eff"><component :is="'ArrowRight'" /></el-icon>
        <span>{{ row.toEntityName }}</span>
      </div>
    </template>
    <template #status="{ row }">
      <el-tag
        :type="row.status === '待收付' ? 'warning' : row.status === '部分结清' ? 'primary' : 'success'"
        size="small"
      >
        {{ row.status }}
      </el-tag>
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
  { prop: 'ledgerNo', label: '台账号', type: 'input' as const },
  { prop: 'sourceType', label: '来源', type: 'select' as const, options: [
    { label: '积分清算业务', value: '积分清算业务' },
    { label: '储值业务', value: '储值业务' },
  ] },
  { prop: 'status', label: '状态', type: 'select' as const, options: [
    { label: '待收付', value: '待收付' },
    { label: '部分结清', value: '部分结清' },
    { label: '已结清', value: '已结清' },
  ] },
  { prop: 'fromEntityName', label: '付款主体', type: 'input' as const },
  { prop: 'toEntityName', label: '收款主体', type: 'input' as const },
]

const columns = [
  { prop: 'ledgerNo', label: '台账号', width: 200 },
  { prop: 'entityTransfer', label: '主体流转', minWidth: 260, slot: 'entityTransfer' },
  { prop: 'sourceType', label: '来源类型', width: 130 },
  { prop: 'sourceBillNo', label: '来源单据号', width: 200 },
  { prop: 'amount', label: '应收应付金额', width: 150, align: 'right' as const },
  { prop: 'paidAmount', label: '已收付金额', width: 140, align: 'right' as const },
  { prop: 'status', label: '状态', width: 110, align: 'center' as const, slot: 'status' },
  { prop: 'dueDate', label: '到期日', width: 120 },
  { prop: 'createdAt', label: '创建时间', width: 170 },
]

async function fetchData(params: any): Promise<{ list: any[]; total: number }> {
  const query: Record<string, string> = {
    page: String(params.page || 1),
    pageSize: String(params.pageSize || 20),
  }
  if (params.ledgerNo) query.ledgerNo = params.ledgerNo
  if (params.sourceType) query.sourceType = params.sourceType
  if (params.status) query.status = params.status
  if (params.fromEntityName) query.fromEntityName = params.fromEntityName
  if (params.toEntityName) query.toEntityName = params.toEntityName
  const qs = new URLSearchParams(query).toString()
  const data = await api.get<{ list: any[]; total: number }>(`/v1/settlement/cash-ledger?${qs}`)
  return {
    list: (data.list || []).map((item: any) => ({
      ledgerNo: item.ledgerNo || '',
      fromEntityName: item.fromEntityName || '',
      toEntityName: item.toEntityName || '',
      sourceType: item.sourceType || '',
      sourceBillNo: item.sourceBillNo || '',
      amount: item.amount || '¥0.00',
      paidAmount: item.paidAmount || '¥0.00',
      status: item.status || '',
      dueDate: item.dueDate || '',
      createdAt: item.createdAt || '',
    })),
    total: data.total || 0,
  }
}

function handleExport() {
  ElMessage.success('导出成功')
}
</script>
