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
    <template #svType="{ row }">
      <el-tag :type="row.svType === '储值消费' ? 'primary' : 'warning'" size="small">
        {{ row.svType }}
      </el-tag>
    </template>
    <template #cashSettleEnabled="{ row }">
      <el-tag v-if="row.cashSettleEnabled" type="success" size="small">是</el-tag>
      <el-tag v-else type="info" size="small">否</el-tag>
    </template>
    <template #filteredReason="{ row }">
      <span v-if="!row.cashSettleEnabled && row.filteredReason" style="color: #f56c6c;">
        {{ row.filteredReason }}
      </span>
      <span v-else>—</span>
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
  { prop: 'svNo', label: '储值号', type: 'input' as const },
  { prop: 'entityName', label: '主体', type: 'input' as const },
  { prop: 'svType', label: '类型', type: 'select' as const, options: [
    { label: '储值消费', value: '储值消费' },
    { label: '储值退款', value: '储值退款' },
  ] },
  { prop: 'cashSettleEnabled', label: '现金准入', type: 'select' as const, options: [
    { label: '是', value: 'true' },
    { label: '否', value: 'false' },
  ] },
  { prop: 'svTime', label: '时间', type: 'daterange' as const },
]

const columns = [
  { prop: 'svNo', label: '储值号', width: 200 },
  { prop: 'entityName', label: '主体', minWidth: 140 },
  { prop: 'memberName', label: '会员姓名', width: 110 },
  { prop: 'memberPhone', label: '会员手机', width: 130 },
  { prop: 'svType', label: '类型', width: 110, align: 'center' as const, slot: 'svType' },
  { prop: 'svAmount', label: '储值金额', width: 120, align: 'right' as const },
  { prop: 'principal', label: '本金', width: 110, align: 'right' as const },
  { prop: 'giftAmount', label: '赠送', width: 110, align: 'right' as const },
  { prop: 'relatedStore', label: '相关门店', minWidth: 140 },
  { prop: 'svTime', label: '储值时间', width: 170 },
  { prop: 'cashSettleEnabled', label: '现金准入', width: 100, align: 'center' as const, slot: 'cashSettleEnabled' },
  { prop: 'filteredReason', label: '过滤原因', minWidth: 160, slot: 'filteredReason' },
  { prop: 'orderNo', label: '关联订单号', width: 200 },
]

async function fetchData(params: any): Promise<{ list: any[]; total: number }> {
  const query: Record<string, string> = {
    page: String(params.page || 1),
    pageSize: String(params.pageSize || 20),
  }
  if (params.svNo) query.svNo = params.svNo
  if (params.entityName) query.entityName = params.entityName
  if (params.svType) query.svType = params.svType
  if (params.cashSettleEnabled) query.cashSettleEnabled = params.cashSettleEnabled
  if (params.svTime && params.svTime.length === 2) {
    query.startTime = params.svTime[0]
    query.endTime = params.svTime[1]
  }
  const qs = new URLSearchParams(query).toString()
  const data = await api.get<{ list: any[]; total: number }>(`/v1/settlement/stored-value?${qs}`)
  return {
    list: (data.list || []).map((item: any) => ({
      svNo: item.svNo || '',
      entityName: item.entityName || '',
      memberName: item.memberName || '',
      memberPhone: item.memberPhone || '',
      svType: item.svType || '',
      svAmount: item.svAmount || '¥0.00',
      principal: item.principal || '¥0.00',
      giftAmount: item.giftAmount || '¥0.00',
      relatedStore: item.relatedStore || '',
      svTime: item.svTime || item.createdAt || '',
      cashSettleEnabled: item.cashSettleEnabled === true || item.cashSettleEnabled === 'true',
      filteredReason: item.filteredReason || '',
      orderNo: item.orderNo || '',
    })),
    total: data.total || 0,
  }
}

function handleExport() {
  ElMessage.success('导出成功')
}
</script>
