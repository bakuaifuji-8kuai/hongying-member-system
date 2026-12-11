<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :data="filteredData"
    :tabs="tabs"
    show-index
    show-action
    :action-width="200"
    @tab-change="handleTabChange"
  >
    <template #extra-filter>
      <div class="quick-date-bar">
        <span class="quick-date-label">快捷日期：</span>
        <el-button
          v-for="btn in quickDateButtons"
          :key="btn.value"
          :type="activeQuickDate === btn.value ? 'primary' : ''"
          size="small"
          @click="handleQuickDate(btn.value)"
        >{{ btn.label }}</el-button>
      </div>
    </template>
    <template #action-bar>
      <el-button @click="handleExportDay">
        <el-icon><component :is="'Download'" /></el-icon>
        <span>导出日报</span>
      </el-button>
      <el-button @click="handleExportMonth">
        <el-icon><component :is="'Download'" /></el-icon>
        <span>导出月报</span>
      </el-button>
    </template>
    <template #status="{ row }">
      <el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button type="success" link size="small" @click="handleExportRow(row)">导出</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="分账报表详情" width="720px">
    <el-descriptions :column="2" border>
      <el-descriptions-item label="分账日期">{{ currentItem?.splitDate }}</el-descriptions-item>
      <el-descriptions-item label="状态">{{ currentItem?.status }}</el-descriptions-item>
      <el-descriptions-item label="门店" :span="2">{{ currentItem?.store }}</el-descriptions-item>
      <el-descriptions-item label="订单数">{{ currentItem?.orderCount }}</el-descriptions-item>
      <el-descriptions-item label="订单金额">¥{{ Number(currentItem?.orderAmount || 0).toLocaleString() }}</el-descriptions-item>
      <el-descriptions-item label="分账金额">¥{{ Number(currentItem?.splitAmount || 0).toLocaleString() }}</el-descriptions-item>
      <el-descriptions-item label="平台抽成">¥{{ Number(currentItem?.platformFee || 0).toLocaleString() }}</el-descriptions-item>
      <el-descriptions-item label="门店分账" :span="2">¥{{ Number(currentItem?.storeAmount || 0).toLocaleString() }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

interface SplitReportItem {
  splitDate: string
  store: string
  orderCount: number
  orderAmount: number
  splitAmount: number
  platformFee: number
  storeAmount: number
  status: string
  supplier: string
}

const tabs = [
  { name: 'all', label: '全部' },
  { name: '已分账', label: '已分账' },
  { name: '待分账', label: '待分账' },
  { name: '分账中', label: '分账中' },
]

const activeTab = ref('all')

const quickDateButtons = [
  { label: '今天', value: 'today' },
  { label: '昨天', value: 'yesterday' },
  { label: '近7天', value: '7days' },
  { label: '近30天', value: '30days' },
]

const activeQuickDate = ref('')

function getDateRange(type: string): [string, string] {
  const now = new Date()
  const fmt = (d: Date) => d.toISOString().slice(0, 10)
  const start = new Date(now)
  const end = new Date(now)
  if (type === 'today') return [fmt(start), fmt(end)]
  if (type === 'yesterday') {
    start.setDate(start.getDate() - 1)
    end.setDate(end.getDate() - 1)
    return [fmt(start), fmt(end)]
  }
  if (type === '7days') { start.setDate(start.getDate() - 6); return [fmt(start), fmt(end)] }
  if (type === '30days') { start.setDate(start.getDate() - 29); return [fmt(start), fmt(end)] }
  return ['', '']
}

const filterForm = reactive<Record<string, any>>({
  splitDate: [],
  store: '',
  supplier: '',
})

const filters = [
  { prop: 'splitDate', label: '分账日期', type: 'daterange' as const },
  { prop: 'store', label: '门店', type: 'select' as const, options: [
    { label: '洋湖水街-瑞幸咖啡', value: '洋湖水街-瑞幸咖啡' },
    { label: '洋湖水街-麦当劳', value: '洋湖水街-麦当劳' },
    { label: '洋湖水街-罗森', value: '洋湖水街-罗森' },
    { label: '天心阁古玩城-永和大王', value: '天心阁古玩城-永和大王' },
  ] },
  { prop: 'supplier', label: '供应商', type: 'input' as const },
]

const columns = [
  { prop: 'splitDate', label: '分账日期', width: 120 },
  { prop: 'store', label: '门店', minWidth: 180 },
  { prop: 'orderCount', label: '订单数', width: 100, align: 'center' as const },
  { prop: 'orderAmount', label: '订单金额', width: 130, align: 'right' as const, formatter: (_r: any, _c: any, val: number) => `¥${val.toLocaleString()}` },
  { prop: 'splitAmount', label: '分账金额', width: 130, align: 'right' as const, formatter: (_r: any, _c: any, val: number) => `¥${val.toLocaleString()}` },
  { prop: 'platformFee', label: '平台抽成', width: 120, align: 'right' as const, formatter: (_r: any, _c: any, val: number) => `¥${val.toLocaleString()}` },
  { prop: 'storeAmount', label: '门店分账', width: 130, align: 'right' as const, formatter: (_r: any, _c: any, val: number) => `¥${val.toLocaleString()}` },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
]

const allTableData = ref<SplitReportItem[]>([
  { splitDate: '2026-07-23', store: '洋湖水街-瑞幸咖啡', orderCount: 423, orderAmount: 156800, splitAmount: 154400, platformFee: 2400, storeAmount: 152000, status: '已分账', supplier: '优选供应商' },
  { splitDate: '2026-07-23', store: '洋湖水街-麦当劳', orderCount: 567, orderAmount: 234500, splitAmount: 230700, platformFee: 3800, storeAmount: 226900, status: '已分账', supplier: '品质供应商' },
  { splitDate: '2026-07-23', store: '洋湖水街-罗森', orderCount: 789, orderAmount: 312000, splitAmount: 307200, platformFee: 4800, storeAmount: 302400, status: '已分账', supplier: '优选供应商' },
  { splitDate: '2026-07-23', store: '天心阁古玩城-永和大王', orderCount: 234, orderAmount: 89600, splitAmount: 88100, platformFee: 1500, storeAmount: 86600, status: '已分账', supplier: '生鲜供应商' },
  { splitDate: '2026-07-22', store: '洋湖水街-瑞幸咖啡', orderCount: 398, orderAmount: 142300, splitAmount: 140100, platformFee: 2200, storeAmount: 137900, status: '已分账', supplier: '优选供应商' },
  { splitDate: '2026-07-22', store: '洋湖水街-麦当劳', orderCount: 521, orderAmount: 218900, splitAmount: 215300, platformFee: 3600, storeAmount: 211700, status: '已分账', supplier: '品质供应商' },
  { splitDate: '2026-07-22', store: '洋湖水街-罗森', orderCount: 712, orderAmount: 287600, splitAmount: 282900, platformFee: 4700, storeAmount: 278200, status: '分账中', supplier: '优选供应商' },
  { splitDate: '2026-07-22', store: '天心阁古玩城-永和大王', orderCount: 201, orderAmount: 78500, splitAmount: 77150, platformFee: 1350, storeAmount: 75800, status: '待分账', supplier: '生鲜供应商' },
  { splitDate: '2026-07-21', store: '洋湖水街-瑞幸咖啡', orderCount: 445, orderAmount: 165200, splitAmount: 162500, platformFee: 2700, storeAmount: 159800, status: '已分账', supplier: '优选供应商' },
  { splitDate: '2026-07-21', store: '洋湖水街-麦当劳', orderCount: 489, orderAmount: 198600, splitAmount: 195300, platformFee: 3300, storeAmount: 192000, status: '待分账', supplier: '品质供应商' },
])

const filteredData = computed(() => {
  let data = [...allTableData.value]
  if (activeTab.value !== 'all') {
    data = data.filter(item => item.status === activeTab.value)
  }
  if (filterForm.store) {
    data = data.filter(item => item.store === filterForm.store)
  }
  if (filterForm.supplier) {
    data = data.filter(item => item.supplier.includes(filterForm.supplier))
  }
  if (filterForm.splitDate && filterForm.splitDate.length === 2) {
    const [start, end] = filterForm.splitDate
    data = data.filter(item => item.splitDate >= start && item.splitDate <= end)
  }
  return data
})

function handleTabChange(name: string) { activeTab.value = name }

function handleQuickDate(type: string) {
  activeQuickDate.value = type
  if (type === '') { filterForm.splitDate = []; return }
  const [start, end] = getDateRange(type)
  filterForm.splitDate = [start, end]
}

function statusType(status: string) {
  if (status === '已分账') return 'success'
  if (status === '分账中') return 'primary'
  return 'warning'
}

const detailVisible = ref(false)
const currentItem = ref<SplitReportItem>()

function handleView(row: any) {
  currentItem.value = row
  detailVisible.value = true
}
function handleExportRow(row: any) {
  ElMessage.success(`正在导出 ${row.store} ${row.splitDate} 分账数据`)
}
function handleExportDay() {
  ElMessage.success('正在导出分账日报')
}
function handleExportMonth() {
  ElMessage.success('正在导出分账月报')
}
</script>

<style scoped lang="scss">
.quick-date-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: 16px;
  padding-left: 16px;
  border-left: 1px solid #dcdfe6;
  .quick-date-label {
    color: #606266;
    font-size: 14px;
  }
}
</style>
