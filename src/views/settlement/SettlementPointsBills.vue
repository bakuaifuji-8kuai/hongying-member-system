<template>
  <div class="page-container">
    <BaseListPage
      ref="listRef"
      :filters="filters"
      :columns="columns"
      :fetch-data="fetchData"
      show-index
      show-action
      :action-width="340"
    >
      <template #action-bar>
        <el-button type="primary" @click="handleManualGenerate">手动生成</el-button>
        <el-button type="success" @click="handleExport">导出</el-button>
      </template>
      <template #status="{ row }">
        <el-tag :type="statusTagType(row.status)" size="small">
          {{ statusText(row.status) }}
        </el-tag>
      </template>
      <template #action="{ row }">
        <el-button type="primary" link size="small" @click="handleViewDetail(row as PointsBillItem)">
          查看溯源明细
        </el-button>
        <el-button
          v-if="row.status === 'PENDING'"
          type="success"
          link
          size="small"
          @click="handlePushConfirm(row as PointsBillItem)"
        >
          推送子公司确认
        </el-button>
        <el-button
          v-if="row.status === 'PENDING'"
          type="danger"
          link
          size="small"
          @click="handleVoid(row as PointsBillItem)"
        >
          作废
        </el-button>
        <el-button
          v-if="row.status === 'SUBSIDIARY_CONFIRMED'"
          type="warning"
          link
          size="small"
          @click="handlePushCash(row as PointsBillItem)"
        >
          推送现金结算中心
        </el-button>
      </template>
    </BaseListPage>

    <el-dialog v-model="detailVisible" title="清算单据溯源明细" width="1000px">
      <el-alert
        v-if="currentBill"
        :title="`单据号：${currentBill.billNo} | 期间：${currentBill.period} | 状态：${statusText(currentBill.status)}`"
        type="info"
        :closable="false"
        show-icon
        class="bill-tip"
      />
      <el-tabs v-model="detailTab" style="margin-top: 12px">
        <el-tab-pane label="消耗明细" name="consume">
          <el-table :data="consumeDetails" border stripe style="width: 100%" v-loading="detailLoading" max-height="420">
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column prop="consumeNo" label="消耗流水号" width="180" />
            <el-table-column prop="memberName" label="会员" width="100" />
            <el-table-column prop="consumeTime" label="消耗时间" width="170" />
            <el-table-column prop="consumeShop" label="消费门店" min-width="140" />
            <el-table-column prop="consumePoints" label="消耗积分" width="110" align="right" />
            <el-table-column prop="sourceBatchNo" label="溯源批次" width="160" />
            <el-table-column prop="settleTag" label="标签" width="110" align="center">
              <template #default="{ row }">
                <el-tag :type="row.settleTag === 'CLEARABLE' ? 'success' : 'info'" size="small">
                  {{ row.settleTag === 'CLEARABLE' ? '可清算' : '不可清算' }}
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="过期明细" name="expire">
          <el-table :data="expireDetails" border stripe style="width: 100%" v-loading="detailLoading" max-height="420">
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column prop="batchNo" label="批次号" width="160" />
            <el-table-column prop="entityName" label="主体" min-width="150" />
            <el-table-column prop="expireTime" label="过期时间" width="170" />
            <el-table-column prop="expirePoints" label="过期积分" width="120" align="right" />
            <el-table-column prop="costUnit" label="单位成本" width="100" align="right" />
            <el-table-column prop="totalCost" label="对应成本" width="120" align="right" />
          </el-table>
        </el-tab-pane>
      </el-tabs>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'
import type { FilterOption, TableColumn } from '@/components/BaseListPage.vue'
import { api } from '@/utils/api'

const listRef = ref()

const filters = [
  { prop: 'billNo', label: '单据号', type: 'input' as const },
  { prop: 'period', label: '期间', type: 'input' as const, placeholder: '例：2026-07' },
  {
    prop: 'status',
    label: '状态',
    type: 'select' as const,
    options: [
      { label: '待对账', value: 'PENDING' },
      { label: '子公司已确认', value: 'SUBSIDIARY_CONFIRMED' },
      { label: '推送现金结算中心', value: 'PUSHED_CASH' },
      { label: '已作废', value: 'VOIDED' },
    ],
  },
  {
    prop: 'generateType',
    label: '生成方式',
    type: 'select' as const,
    options: [
      { label: '系统自动生成', value: 'AUTO' },
      { label: '手动生成', value: 'MANUAL' },
    ],
  },
]

const columns = [
  { prop: 'billNo', label: '单据号', width: 180 },
  { prop: 'period', label: '期间', width: 110, align: 'center' as const },
  { prop: 'entityCount', label: '参与主体数', width: 110, align: 'right' as const },
  { prop: 'settleablePoints', label: '可清算积分', width: 130, align: 'right' as const },
  { prop: 'settleableCost', label: '可清算成本', width: 130, align: 'right' as const },
  { prop: 'status', label: '状态', width: 150, align: 'center' as const, slot: 'status' },
  { prop: 'confirmTime', label: '确认时间', width: 170 },
  { prop: 'pushTime', label: '推送时间', width: 170 },
  { prop: 'generateType', label: '生成方式', width: 130, align: 'center' as const },
  { prop: 'generatedBy', label: '操作人', width: 110 },
  { prop: 'sourceDetailCount', label: '溯源明细数', width: 120, align: 'right' as const },
]

function handleExport() {
  ElMessage.success('正在导出积分清算单据')
}

interface PointsBillItem {
  billNo: string
  period: string
  entityCount: number
  settleablePoints: number
  settleableCost: number
  status: string
  confirmTime: string
  pushTime: string
  generateType: string
  generatedBy: string
  sourceDetailCount: number
}

interface ConsumeDetail {
  consumeNo: string
  memberName: string
  consumeTime: string
  consumeShop: string
  consumePoints: number
  sourceBatchNo: string
  settleTag: string
}

interface ExpireDetail {
  batchNo: string
  entityName: string
  expireTime: string
  expirePoints: number
  costUnit: number
  totalCost: number
}

function statusText(status: string) {
  const map: Record<string, string> = {
    PENDING: '待对账',
    SUBSIDIARY_CONFIRMED: '子公司已确认',
    PUSHED_CASH: '推送现金结算中心',
    VOIDED: '已作废',
  }
  return map[status] || status
}

function statusTagType(status: string) {
  const map: Record<string, string> = {
    PENDING: 'warning',
    SUBSIDIARY_CONFIRMED: 'success',
    PUSHED_CASH: 'primary',
    VOIDED: 'info',
  }
  return map[status] as any || 'info'
}

interface ListResponse {
  list: PointsBillItem[]
  total: number
}

async function fetchData(params: any): Promise<ListResponse> {
  const qs = new URLSearchParams(params as any).toString()
  return api.get<ListResponse>(`/v1/settlement/points-bills?${qs}`)
}

async function handleManualGenerate() {
  try {
    await ElMessageBox.prompt('请输入要生成单据的期间（格式：YYYY-MM）', '手动生成清算单据', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      inputPattern: /^\d{4}-\d{2}$/,
      inputErrorMessage: '期间格式不正确，应为 YYYY-MM',
    })
    await api.post('/v1/settlement/points-bills/manual-generate')
    ElMessage.success('已发起手动生成，请稍后刷新查看')
    listRef.value?.loadData?.()
  } catch {
  }
}

const detailVisible = ref(false)
const detailLoading = ref(false)
const detailTab = ref('consume')
const currentBill = ref<PointsBillItem | null>(null)
const consumeDetails = ref<ConsumeDetail[]>([])
const expireDetails = ref<ExpireDetail[]>([])

async function handleViewDetail(row: PointsBillItem) {
  currentBill.value = row
  detailVisible.value = true
  detailLoading.value = true
  try {
    const data = await api.get<{ consumeDetails: ConsumeDetail[]; expireDetails: ExpireDetail[] }>(
      `/v1/settlement/points-bills/${row.billNo}/details`
    )
    consumeDetails.value = data?.consumeDetails || []
    expireDetails.value = data?.expireDetails || []
  } finally {
    detailLoading.value = false
  }
}

function handlePushConfirm(row: PointsBillItem) {
  ElMessageBox.confirm(`确认推送单据【${row.billNo}】给子公司确认吗？`, '提示', {
    type: 'warning',
  })
    .then(async () => {
      await api.post(`/v1/settlement/points-bills/${row.billNo}/push-subsidiary`)
      ElMessage.success('已推送子公司确认')
      listRef.value?.loadData?.()
    })
    .catch(() => {})
}

function handleVoid(row: PointsBillItem) {
  ElMessageBox.confirm(`确认作废单据【${row.billNo}】吗？作废后不可恢复`, '提示', {
    type: 'warning',
  })
    .then(async () => {
      await api.post(`/v1/settlement/points-bills/${row.billNo}/void`)
      ElMessage.success('单据已作废')
      listRef.value?.loadData?.()
    })
    .catch(() => {})
}

function handlePushCash(row: PointsBillItem) {
  ElMessageBox.confirm(`确认将单据【${row.billNo}】推送至现金结算中心吗？`, '提示', {
    type: 'warning',
  })
    .then(async () => {
      await api.post(`/v1/settlement/points-bills/${row.billNo}/push-cash-center`)
      ElMessage.success('已推送至现金结算中心')
      listRef.value?.loadData?.()
    })
    .catch(() => {})
}
</script>

<style scoped lang="scss">
.bill-tip {
  margin-bottom: 8px;
}
</style>
