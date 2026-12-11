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
        过期积分不参与集团清算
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
        <el-button type="success" @click="handleExport">导出</el-button>
      </template>
      <template #settleTag="{ row }">
        <el-tag :type="row.settleTag === 'CLEARABLE' ? 'success' : 'info'" size="small">
          {{ settleTagText(row.settleTag) }}
        </el-tag>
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
  { prop: 'batchNo', label: '批次号', type: 'input' as const },
  { prop: 'entityName', label: '主体', type: 'input' as const },
  { prop: 'expireTime', label: '过期时间', type: 'daterange' as const },
  {
    prop: 'settleTag',
    label: '结算标签',
    type: 'select' as const,
    options: [
      { label: '全域通兑积分(可清算)', value: 'CLEARABLE' },
      { label: '仅限门店使用(不可清算)', value: 'NON_CLEARABLE' },
    ],
  },
]

const columns = [
  { prop: 'batchNo', label: '批次号', width: 160 },
  { prop: 'entityName', label: '主体', minWidth: 160 },
  { prop: 'expireTime', label: '过期时间', width: 170 },
  { prop: 'expirePoints', label: '过期积分', width: 120, align: 'right' as const },
  { prop: 'costUnit', label: '单位成本', width: 110, align: 'right' as const },
  { prop: 'totalCost', label: '对应成本', width: 130, align: 'right' as const },
  { prop: 'settleTag', label: '结算标签', width: 180, align: 'center' as const, slot: 'settleTag' },
]

function handleExport() {
  ElMessage.success('正在导出积分过期台账')
}

interface PointsExpireItem {
  batchNo: string
  entityName: string
  expireTime: string
  expirePoints: number
  costUnit: number
  totalCost: number
  settleTag: string
}

function settleTagText(tag: string) {
  if (tag === 'CLEARABLE') return '全域通兑积分(可清算)'
  if (tag === 'NON_CLEARABLE') return '仅限门店使用(不可清算)'
  return tag
}

interface ListResponse {
  list: PointsExpireItem[]
  total: number
}

async function fetchData(params: any): Promise<ListResponse> {
  const { expireTime, ...rest } = params
  const query = { ...rest }
  if (expireTime && expireTime.length === 2) {
    query.expireStartTime = expireTime[0]
    query.expireEndTime = expireTime[1]
  }
  const qs = new URLSearchParams(query as any).toString()
  return api.get<ListResponse>(`/v1/settlement/points-expire?${qs}`)
}
</script>

<style scoped lang="scss">
.tip-alert {
  margin-bottom: 12px;
}
</style>
