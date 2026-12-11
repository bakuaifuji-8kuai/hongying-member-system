<template>
  <div class="page-container">
    <BaseListPage
      ref="listRef"
      :filters="filters"
      :columns="columns"
      :fetch-data="fetchData"
      show-index
    >
      <template #action-bar>
        <el-button type="success" @click="handleExport">导出明细</el-button>
      </template>
      <template #sourceSettleTag="{ row }">
        <el-tag :type="row.sourceSettleTag === 'CLEARABLE' ? 'success' : 'info'" size="small">
          {{ settleTagText(row.sourceSettleTag) }}
        </el-tag>
      </template>
      <template #interceptInfo="{ row }">
        <el-tag v-if="row.intercepted" type="danger" size="small" effect="dark">
          已拦截
        </el-tag>
        <span v-else style="color: #67C23A">通过</span>
        <span v-if="row.intercepted && row.interceptReason" style="color: #F56C6C; margin-left: 6px">
          ({{ row.interceptReason }})
        </span>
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

const filters = [
  { prop: 'consumeNo', label: '消耗流水号', type: 'input' as const },
  { prop: 'memberKeyword', label: '会员(姓名/手机号)', type: 'input' as const },
  { prop: 'consumeTime', label: '消耗时间', type: 'daterange' as const },
  { prop: 'consumeShop', label: '消费门店', type: 'input' as const },
  {
    prop: 'sourceSettleTag',
    label: '结算标签',
    type: 'select' as const,
    options: [
      { label: '全域通兑积分(可清算)', value: 'CLEARABLE' },
      { label: '仅限门店使用(不可清算)', value: 'NON_CLEARABLE' },
    ],
  },
  {
    prop: 'interceptStatus',
    label: '拦截状态',
    type: 'select' as const,
    options: [
      { label: '通过', value: 'PASS' },
      { label: '已拦截', value: 'INTERCEPTED' },
    ],
  },
]

const columns = [
  { prop: 'consumeNo', label: '消耗流水号', width: 180 },
  { prop: 'memberName', label: '会员姓名', width: 110 },
  { prop: 'memberPhone', label: '会员手机号', width: 130 },
  { prop: 'consumeTime', label: '消耗时间', width: 170 },
  { prop: 'consumeShop', label: '消费门店', minWidth: 150 },
  { prop: 'consumeType', label: '消耗类型', width: 110, align: 'center' as const },
  { prop: 'consumeAmount', label: '消耗积分', width: 110, align: 'right' as const },
  { prop: 'sourceBatchNo', label: '溯源批次', width: 160 },
  { prop: 'sourceEntityName', label: '溯源主体', minWidth: 160 },
  { prop: 'sourceSettleTag', label: '溯源标签', width: 160, align: 'center' as const, slot: 'sourceSettleTag' },
  { prop: 'fifoOrder', label: 'FIFO顺序', width: 100, align: 'center' as const },
  { prop: 'interceptInfo', label: '拦截结果', width: 180, align: 'center' as const, slot: 'interceptInfo' },
  { prop: 'orderNo', label: '订单号', width: 180 },
]

function handleExport() {
  ElMessage.success('正在导出积分消耗流水明细')
}

interface PointsConsumeItem {
  consumeNo: string
  memberName: string
  memberPhone: string
  consumeTime: string
  consumeShop: string
  consumeType: string
  consumeAmount: number
  sourceBatchNo: string
  sourceEntityName: string
  sourceSettleTag: string
  fifoOrder: number
  intercepted: boolean
  interceptReason?: string
  orderNo: string
}

function settleTagText(tag: string) {
  if (tag === 'CLEARABLE') return '全域通兑积分(可清算)'
  if (tag === 'NON_CLEARABLE') return '仅限门店使用(不可清算)'
  return tag
}

interface ListResponse {
  list: PointsConsumeItem[]
  total: number
}

async function fetchData(params: any): Promise<ListResponse> {
  const { consumeTime, memberKeyword, interceptStatus, ...rest } = params
  const query: Record<string, any> = { ...rest }
  if (memberKeyword) {
    query.memberName = memberKeyword
    query.memberPhone = memberKeyword
  }
  if (consumeTime && consumeTime.length === 2) {
    query.consumeStartTime = consumeTime[0]
    query.consumeEndTime = consumeTime[1]
  }
  if (interceptStatus === 'PASS') {
    query.intercepted = false
  } else if (interceptStatus === 'INTERCEPTED') {
    query.intercepted = true
  }
  const qs = new URLSearchParams(query).toString()
  return api.get<ListResponse>(`/v1/settlement/points-consume?${qs}`)
}
</script>

<style scoped lang="scss">
</style>
