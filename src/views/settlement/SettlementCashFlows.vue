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
    <template #inOut="{ row }">
      <el-tag :type="row.inOut === '入' ? 'success' : 'danger'" size="small">{{ row.inOut }}</el-tag>
    </template>
    <template #amount="{ row }">
      <span :style="{ color: row.inOut === '入' ? '#67c23a' : '#f56c6c', fontWeight: 600 }">
        {{ row.inOut === '入' ? '+' : '-' }}{{ row.amount }}
      </span>
    </template>
    <template #settleChannelMark="{ row }">
      <el-tag :type="row.settleChannelMark === '线上自动结算' ? 'primary' : 'warning'" size="small">
        {{ row.settleChannelMark }}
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
  { prop: 'flowNo', label: '流水号', type: 'input' as const },
  { prop: 'accountNo', label: '账户', type: 'select' as const, options: [] },
  { prop: 'entityName', label: '主体', type: 'input' as const },
  { prop: 'inOut', label: '进出', type: 'select' as const, options: [
    { label: '入', value: '入' },
    { label: '出', value: '出' },
  ] },
  { prop: 'bizType', label: '业务类型', type: 'select' as const, options: [
    { label: '积分清算', value: '积分清算' },
    { label: '储值交易', value: '储值交易' },
    { label: '线上聚合支付', value: '线上聚合支付' },
    { label: '线下往来', value: '线下往来' },
  ] },
  { prop: 'settleChannel', label: '结算通道', type: 'select' as const, options: [
    { label: '线上聚合支付', value: '线上聚合支付' },
    { label: '线下银行转账', value: '线下银行转账' },
  ] },
  { prop: 'createdAt', label: '时间', type: 'daterange' as const },
]

const columns = [
  { prop: 'flowNo', label: '流水号', width: 200 },
  { prop: 'accountNo', label: '账户', width: 160 },
  { prop: 'entityName', label: '主体', minWidth: 140 },
  { prop: 'accountType', label: '账户类型', width: 140 },
  { prop: 'inOut', label: '进出', width: 80, align: 'center' as const, slot: 'inOut' },
  { prop: 'amount', label: '金额', width: 130, align: 'right' as const, slot: 'amount' },
  { prop: 'balance', label: '余额', width: 130, align: 'right' as const },
  { prop: 'bizType', label: '业务类型', width: 130 },
  { prop: 'bizNo', label: '业务单号', width: 180 },
  { prop: 'settleChannelMark', label: '结算方式', width: 140, align: 'center' as const, slot: 'settleChannelMark' },
  { prop: 'remark', label: '备注', minWidth: 150 },
  { prop: 'operator', label: '操作人', width: 100 },
  { prop: 'createdAt', label: '创建时间', width: 170 },
]

async function fetchData(params: any): Promise<{ list: any[]; total: number }> {
  const query: Record<string, string> = {
    page: String(params.page || 1),
    pageSize: String(params.pageSize || 20),
  }
  if (params.flowNo) query.flowNo = params.flowNo
  if (params.accountNo) query.accountNo = params.accountNo
  if (params.entityName) query.entityName = params.entityName
  if (params.inOut) query.inOut = params.inOut
  if (params.bizType) query.bizType = params.bizType
  if (params.settleChannel) query.settleChannel = params.settleChannel
  if (params.createdAt && params.createdAt.length === 2) {
    query.startDate = params.createdAt[0]
    query.endDate = params.createdAt[1]
  }
  const qs = new URLSearchParams(query).toString()
  const data = await api.get<{ list: any[]; total: number }>(`/v1/settlement/cash-flows?${qs}`)
  return {
    list: (data.list || []).map((item: any) => ({
      flowNo: item.flowNo || '',
      accountNo: item.accountNo || '',
      entityName: item.entityName || '',
      accountType: item.accountType || '',
      inOut: item.inOut || '',
      amount: item.amount || '¥0.00',
      balance: item.balance || '¥0.00',
      bizType: item.bizType || '',
      bizNo: item.bizNo || '',
      settleChannelMark: item.settleChannelMark || item.settleChannel || '',
      remark: item.remark || '',
      operator: item.operator || '',
      createdAt: item.createdAt || '',
    })),
    total: data.total || 0,
  }
}

function handleExport() {
  ElMessage.success('导出成功')
}
</script>
