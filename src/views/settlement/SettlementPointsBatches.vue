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
        积分发放时快照主体准入状态固化标签，不受后续开关调整影响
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
      <template #action-bar>
        <el-button type="success" @click="handleExport">导出明细</el-button>
      </template>
      <template #settleTag="{ row }">
        <el-tag :type="row.settleTag === 'CLEARABLE' ? 'success' : 'info'" size="small">
          {{ settleTagText(row.settleTag) }}
        </el-tag>
      </template>
      <template #action="{ row }">
        <el-button type="primary" link size="small" @click="handleViewDetail(row as PointsBatchItem)">
          查看溯源明细
        </el-button>
      </template>
    </BaseListPage>

    <el-dialog v-model="detailVisible" title="积分消耗溯源明细" width="960px">
      <el-alert
        v-if="currentBatch"
        :title="`批次号：${currentBatch.batchNo} | 发放主体：${currentBatch.entityName}`"
        type="info"
        :closable="false"
        show-icon
        class="batch-tip"
      />
      <el-table :data="consumeList" border stripe style="width: 100%; margin-top: 12px" v-loading="detailLoading">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="consumeNo" label="消耗流水号" width="180" />
        <el-table-column prop="memberName" label="会员姓名" width="110" />
        <el-table-column prop="memberPhone" label="会员手机号" width="130" />
        <el-table-column prop="consumeTime" label="消耗时间" width="170" />
        <el-table-column prop="consumeShop" label="消费门店" min-width="150" />
        <el-table-column prop="consumeType" label="消耗类型" width="110" align="center" />
        <el-table-column prop="consumePoints" label="消耗积分" width="110" align="right" />
        <el-table-column prop="fifoOrder" label="FIFO顺序" width="90" align="center" />
        <el-table-column prop="orderNo" label="关联订单号" width="180" />
      </el-table>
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
import type { FilterOption, TableColumn } from '@/components/BaseListPage.vue'
import { api } from '@/utils/api'

const listRef = ref()

const filters = [
  { prop: 'batchNo', label: '批次号', type: 'input' as const },
  { prop: 'entityName', label: '主体名称', type: 'input' as const },
  { prop: 'issueTime', label: '发放时间', type: 'daterange' as const },
  {
    prop: 'settleTag',
    label: '积分标签',
    type: 'select' as const,
    options: [
      { label: '全域通兑积分(可清算)', value: 'CLEARABLE' },
      { label: '仅限门店使用(不可清算)', value: 'NON_CLEARABLE' },
    ],
  },
]

const columns = [
  { prop: 'batchNo', label: '批次号', width: 160 },
  { prop: 'entityName', label: '发放主体', minWidth: 160 },
  { prop: 'issueTime', label: '发放时间', width: 170 },
  { prop: 'totalPoints', label: '积分总量', width: 120, align: 'right' as const },
  { prop: 'validEndTime', label: '有效期', width: 120 },
  { prop: 'consumedPoints', label: '已消耗', width: 110, align: 'right' as const },
  { prop: 'remainingPoints', label: '剩余', width: 110, align: 'right' as const },
  { prop: 'expiredPoints', label: '已过期', width: 110, align: 'right' as const },
  { prop: 'settleTag', label: '结算标签', width: 160, align: 'center' as const, slot: 'settleTag' },
  { prop: 'settleTagReason', label: '标签固化说明', minWidth: 200 },
]

function handleExport() {
  ElMessage.success('正在导出积分批次台账明细')
}

interface PointsBatchItem {
  batchNo: string
  entityName: string
  issueTime: string
  totalPoints: number
  validEndTime: string
  consumedPoints: number
  remainingPoints: number
  expiredPoints: number
  settleTag: string
  settleTagReason: string
}

interface ConsumeDetailItem {
  consumeNo: string
  memberName: string
  memberPhone: string
  consumeTime: string
  consumeShop: string
  consumeType: string
  consumePoints: number
  fifoOrder: number
  orderNo: string
}

function settleTagText(tag: string) {
  if (tag === 'CLEARABLE') return '全域通兑积分(可清算)'
  if (tag === 'NON_CLEARABLE') return '仅限门店使用(不可清算)'
  return tag
}

interface ListResponse {
  list: PointsBatchItem[]
  total: number
}

async function fetchData(params: any): Promise<ListResponse> {
  const { issueTime, ...rest } = params
  const query = { ...rest }
  if (issueTime && issueTime.length === 2) {
    query.issueStartTime = issueTime[0]
    query.issueEndTime = issueTime[1]
  }
  const qs = new URLSearchParams(query as any).toString()
  return api.get<ListResponse>(`/v1/settlement/points-batches?${qs}`)
}

const detailVisible = ref(false)
const detailLoading = ref(false)
const currentBatch = ref<PointsBatchItem | null>(null)
const consumeList = ref<ConsumeDetailItem[]>([])

async function handleViewDetail(row: PointsBatchItem) {
  currentBatch.value = row
  detailVisible.value = true
  detailLoading.value = true
  try {
    const data = await api.get<ConsumeDetailItem[]>(
      `/v1/settlement/points-batches/${row.batchNo}/consume-details`
    )
    consumeList.value = data || []
  } finally {
    detailLoading.value = false
  }
}
</script>

<style scoped lang="scss">
.tip-alert {
  margin-bottom: 12px;
}
.batch-tip {
  margin-bottom: 8px;
}
</style>
