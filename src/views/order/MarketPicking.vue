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
      <el-button type="primary" @click="handleAssign">
        <el-icon><component :is="'UserFilled'" /></el-icon>
        <span>分配拣货</span>
      </el-button>
      <el-button @click="handleExport">
        <el-icon><component :is="'Download'" /></el-icon>
        <span>导出</span>
      </el-button>
    </template>
    <template #status="{ row }">
      <el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button v-if="row.status === '待拣货'" type="success" link size="small" @click="handleAssignRow(row)">分配</el-button>
      <el-button v-if="row.status === '拣货中'" type="warning" link size="small" @click="handleCompleteRow(row)">完成</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="拣货单详情" width="720px">
    <el-descriptions :column="2" border>
      <el-descriptions-item label="订单号">{{ currentItem?.orderNo }}</el-descriptions-item>
      <el-descriptions-item label="门店" :span="2">{{ currentItem?.store }}</el-descriptions-item>
      <el-descriptions-item label="商品数">{{ currentItem?.goodsCount }}</el-descriptions-item>
      <el-descriptions-item label="拣货员">{{ currentItem?.picker }}</el-descriptions-item>
      <el-descriptions-item label="开始时间" :span="2">{{ currentItem?.startTime || '-' }}</el-descriptions-item>
      <el-descriptions-item label="完成时间" :span="2">{{ currentItem?.finishTime || '-' }}</el-descriptions-item>
      <el-descriptions-item label="拣货状态" :span="2">{{ currentItem?.status }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="handlePrintPickList">打印拣货清单</el-button>
      <el-button v-if="currentItem?.status === '待拣货'" type="success" @click="handleCompletePick(currentItem)">完成拣货</el-button>
      <el-button @click="handlePrintCustomer">打印顾客联</el-button>
      <el-button @click="handlePrintStore">打印留底联</el-button>
      <el-button @click="handlePrintBoxLabel">打印箱签</el-button>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

interface MarketPickingItem {
  orderNo: string
  saleOrderNo: string
  store: string
  goodsCount: number
  picker: string
  startTime: string
  finishTime: string
  status: string
  orderTime: string
  payTime: string
  reserveTime: string
  supplier: string
  buyerPhone: string
  receiverPhone: string
  printed: string
}

const tabs = [
  { name: 'all', label: '全部' },
  { name: '待拣货', label: '待拣货' },
  { name: '拣货中', label: '拣货中' },
  { name: '完成打包', label: '完成打包' },
  { name: '已完成', label: '已完成' },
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
  orderTime: [],
  payTime: [],
  reserveTime: [],
  orderNo: '',
  saleOrderNo: '',
  store: '',
  picker: '',
  supplier: '',
  buyerPhone: '',
  receiverPhone: '',
  printed: '',
})

const filters = [
  { prop: 'payTime', label: '支付时间', type: 'daterange' as const },
  { prop: 'reserveTime', label: '预约时间', type: 'daterange' as const },
  { prop: 'store', label: '所属门店', type: 'select' as const, options: [
    { label: '天心阁古玩城-永和大王', value: '天心阁古玩城-永和大王' },
    { label: '天心阁古玩城(CoCo都可茶饮)', value: '天心阁古玩城(CoCo都可茶饮)' },
    { label: '天心阁古玩城(福田店)', value: '天心阁古玩城(福田店)' },
  ] },
  { prop: 'saleOrderNo', label: '销售单号', type: 'input' as const },
  { prop: 'printed', label: '是否打印小票', type: 'select' as const, options: [
    { label: '已打印', value: '已打印' },
    { label: '未打印', value: '未打印' },
  ] },
  { prop: 'buyerPhone', label: '买家手机号', type: 'input' as const },
  { prop: 'receiverPhone', label: '收货人手机号', type: 'input' as const },
  { prop: 'picker', label: '拣货员', type: 'input' as const },
  { prop: 'supplier', label: '供应商', type: 'input' as const },
]

const columns = [
  { prop: 'orderNo', label: '订单号', width: 170 },
  { prop: 'store', label: '门店', minWidth: 160 },
  { prop: 'goodsCount', label: '商品数', width: 90, align: 'center' as const },
  { prop: 'picker', label: '拣货员', width: 110 },
  { prop: 'startTime', label: '开始时间', width: 170 },
  { prop: 'finishTime', label: '完成时间', width: 170 },
  { prop: 'status', label: '拣货状态', width: 100, align: 'center' as const, slot: 'status' },
]

const allTableData = ref<MarketPickingItem[]>([
  { orderNo: 'MKP20260724001', saleOrderNo: 'MK20260724001', store: '天心阁古玩城-永和大王', goodsCount: 12, picker: '张拣货', startTime: '2026-07-24 09:05:12', finishTime: '2026-07-24 09:25:30', status: '已完成', orderTime: '2026-07-24 09:05:12', payTime: '2026-07-24 09:00:00', reserveTime: '2026-07-24 10:00:00', supplier: '生鲜供应商', buyerPhone: '13900139001', receiverPhone: '13900139001', printed: '已打印' },
  { orderNo: 'MKP20260724002', saleOrderNo: 'MK20260724002', store: '天心阁古玩城(CoCo都可茶饮)', goodsCount: 8, picker: '李拣货', startTime: '', finishTime: '', status: '待拣货', orderTime: '2026-07-24 09:30:18', payTime: '2026-07-24 09:25:00', reserveTime: '2026-07-24 11:00:00', supplier: '食品供应商', buyerPhone: '13900139002', receiverPhone: '13900139002', printed: '未打印' },
  { orderNo: 'MKP20260724003', saleOrderNo: 'MK20260724003', store: '天心阁古玩城(福田店)', goodsCount: 15, picker: '王拣货', startTime: '2026-07-24 08:20:18', finishTime: '', status: '拣货中', orderTime: '2026-07-24 08:15:42', payTime: '2026-07-24 08:10:00', reserveTime: '2026-07-24 09:30:00', supplier: '日用品供应商', buyerPhone: '13900139003', receiverPhone: '13900139003', printed: '未打印' },
  { orderNo: 'MKP20260724004', saleOrderNo: 'MK20260724004', store: '天心阁古玩城-永和大王', goodsCount: 5, picker: '刘拣货', startTime: '2026-07-24 11:10:42', finishTime: '2026-07-24 11:22:55', status: '完成打包', orderTime: '2026-07-24 11:20:55', payTime: '2026-07-24 11:15:00', reserveTime: '2026-07-24 14:00:00', supplier: '生鲜供应商', buyerPhone: '13900139004', receiverPhone: '13900139004', printed: '已打印' },
  { orderNo: 'MKP20260723001', saleOrderNo: 'MK20260723001', store: '天心阁古玩城(CoCo都可茶饮)', goodsCount: 20, picker: '陈拣货', startTime: '2026-07-23 17:30:08', finishTime: '2026-07-23 17:55:42', status: '已完成', orderTime: '2026-07-23 18:20:08', payTime: '2026-07-23 18:15:00', reserveTime: '2026-07-23 19:00:00', supplier: '食品供应商', buyerPhone: '13900139005', receiverPhone: '13900139005', printed: '已打印' },
  { orderNo: 'MKP20260723002', saleOrderNo: 'MK20260723002', store: '天心阁古玩城(福田店)', goodsCount: 7, picker: '赵拣货', startTime: '', finishTime: '', status: '待拣货', orderTime: '2026-07-23 14:30:42', payTime: '2026-07-23 14:25:00', reserveTime: '2026-07-23 16:00:00', supplier: '生鲜供应商', buyerPhone: '13900139006', receiverPhone: '13900139006', printed: '未打印' },
  { orderNo: 'MKP20260722001', saleOrderNo: 'MK20260722001', store: '天心阁古玩城-永和大王', goodsCount: 10, picker: '周拣货', startTime: '2026-07-22 16:15:33', finishTime: '2026-07-22 16:40:33', status: '完成打包', orderTime: '2026-07-22 16:20:33', payTime: '2026-07-22 16:10:00', reserveTime: '2026-07-22 18:00:00', supplier: '日用品供应商', buyerPhone: '13900139007', receiverPhone: '13900139007', printed: '已打印' },
  { orderNo: 'MKP20260722002', saleOrderNo: 'MK20260722002', store: '天心阁古玩城(CoCo都可茶饮)', goodsCount: 6, picker: '吴拣货', startTime: '2026-07-22 11:05:55', finishTime: '', status: '拣货中', orderTime: '2026-07-22 11:30:55', payTime: '2026-07-22 11:25:00', reserveTime: '2026-07-22 13:00:00', supplier: '食品供应商', buyerPhone: '13900139008', receiverPhone: '13900139008', printed: '未打印' },
  { orderNo: 'MKP20260721001', saleOrderNo: 'MK20260721001', store: '天心阁古玩城(福田店)', goodsCount: 18, picker: '郑拣货', startTime: '2026-07-21 09:20:18', finishTime: '2026-07-21 09:48:18', status: '已完成', orderTime: '2026-07-21 09:25:18', payTime: '2026-07-21 09:20:00', reserveTime: '2026-07-21 11:00:00', supplier: '生鲜供应商', buyerPhone: '13900139009', receiverPhone: '13900139009', printed: '已打印' },
  { orderNo: 'MKP20260720001', saleOrderNo: 'MK20260720001', store: '天心阁古玩城-永和大王', goodsCount: 9, picker: '孙拣货', startTime: '', finishTime: '', status: '待拣货', orderTime: '2026-07-20 15:40:30', payTime: '2026-07-20 15:35:00', reserveTime: '2026-07-20 17:00:00', supplier: '日用品供应商', buyerPhone: '13900139010', receiverPhone: '13900139010', printed: '未打印' },
])

const filteredData = computed(() => {
  let data = [...allTableData.value]
  if (activeTab.value !== 'all') {
    data = data.filter(item => item.status === activeTab.value)
  }
  if (filterForm.store) {
    data = data.filter(item => item.store === filterForm.store)
  }
  if (filterForm.picker) {
    data = data.filter(item => item.picker.includes(filterForm.picker))
  }
  if (filterForm.orderNo) {
    data = data.filter(item => item.orderNo.includes(filterForm.orderNo))
  }
  if (filterForm.supplier) {
    data = data.filter(item => item.supplier.includes(filterForm.supplier))
  }
  if (filterForm.saleOrderNo) {
    data = data.filter(item => item.saleOrderNo.includes(filterForm.saleOrderNo))
  }
  if (filterForm.buyerPhone) {
    data = data.filter(item => item.buyerPhone.includes(filterForm.buyerPhone))
  }
  if (filterForm.receiverPhone) {
    data = data.filter(item => item.receiverPhone.includes(filterForm.receiverPhone))
  }
  if (filterForm.printed) {
    data = data.filter(item => item.printed === filterForm.printed)
  }
  if (filterForm.payTime && filterForm.payTime.length === 2) {
    const [start, end] = filterForm.payTime
    data = data.filter(item => {
      const t = item.payTime.substring(0, 10)
      return t >= start && t <= end
    })
  }
  if (filterForm.reserveTime && filterForm.reserveTime.length === 2) {
    const [start, end] = filterForm.reserveTime
    data = data.filter(item => {
      const t = item.reserveTime.substring(0, 10)
      return t >= start && t <= end
    })
  }
  if (filterForm.orderTime && filterForm.orderTime.length === 2) {
    const [start, end] = filterForm.orderTime
    data = data.filter(item => {
      const t = item.orderTime.substring(0, 10)
      return t >= start && t <= end
    })
  }
  return data
})

function handleTabChange(name: string) {
  activeTab.value = name
}

function handleQuickDate(type: string) {
  activeQuickDate.value = type
  if (type === '') {
    filterForm.orderTime = []
    return
  }
  const [start, end] = getDateRange(type)
  filterForm.orderTime = [start, end]
}

function statusType(status: string) {
  if (status === '已完成') return 'success'
  if (status === '完成打包') return 'primary'
  if (status === '拣货中') return 'primary'
  return 'warning'
}

const detailVisible = ref(false)
const currentItem = ref<MarketPickingItem>()

function handleView(row: any) {
  currentItem.value = row
  detailVisible.value = true
}
function handleAssignRow(row: any) {
  row.picker = '张拣货'
  row.status = '拣货中'
  row.startTime = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')
  ElMessage.success(`订单【${row.orderNo}】已分配拣货员`)
}
function handleCompleteRow(row: any) {
  row.status = '已完成'
  row.finishTime = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')
  ElMessage.success(`订单【${row.orderNo}】拣货完成`)
}
function handleAssign() {
  ElMessage.warning('请选择要分配的订单')
}
function handleExport() {
  ElMessage.success('正在导出拣货订单')
}
function handleCompletePick(row: any) {
  row.status = '完成打包'
  row.finishTime = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')
  ElMessage.success(`订单【${row.orderNo}】拣货完成，已打包`)
  detailVisible.value = false
}
function handlePrintPickList() {
  ElMessage.success('正在打印拣货清单')
}
function handlePrintCustomer() {
  ElMessage.success('正在打印顾客联')
}
function handlePrintStore() {
  ElMessage.success('正在打印留底联')
}
function handlePrintBoxLabel() {
  ElMessage.success('正在打印箱签')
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
