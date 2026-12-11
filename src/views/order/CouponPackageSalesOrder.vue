<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :data="filteredData"
    :tabs="tabs"
    show-index
    show-action
    :action-width="100"
    @tab-change="handleTabChange"
    @search="handleSearch"
  >
    <template #action-bar>
      <el-button @click="handleExport">
        <el-icon><Download /></el-icon>
        <span>导出</span>
      </el-button>
    </template>
    <template #orderStatus="{ row }">
      <el-tag :type="statusType(row.orderStatus)" size="small">{{ row.orderStatus }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="优惠券包销售订单详情" width="760px" destroy-on-close>
    <el-descriptions title="订单信息" :column="2" border>
      <el-descriptions-item label="销售单号">{{ currentItem?.orderNo }}</el-descriptions-item>
      <el-descriptions-item label="交易流水号">{{ currentItem?.transactionNo }}</el-descriptions-item>
      <el-descriptions-item label="订单状态">
        <el-tag :type="statusType(currentItem?.orderStatus || '')" size="small">{{ currentItem?.orderStatus }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="下单时间">{{ currentItem?.orderTime }}</el-descriptions-item>
      <el-descriptions-item label="完成时间">{{ currentItem?.completeTime || '—' }}</el-descriptions-item>
    </el-descriptions>

    <el-descriptions title="券包信息" :column="2" border class="mt-16">
      <el-descriptions-item label="券包名称">{{ currentItem?.packageName }}</el-descriptions-item>
      <el-descriptions-item label="券包编码">{{ currentItem?.packageCode }}</el-descriptions-item>
      <el-descriptions-item label="券码" :span="2">{{ currentItem?.couponCode }}</el-descriptions-item>
    </el-descriptions>

    <el-descriptions title="会员与支付" :column="2" border class="mt-16">
      <el-descriptions-item label="会员手机号">{{ currentItem?.memberPhone }}</el-descriptions-item>
      <el-descriptions-item label="订单金额">
        <span class="amount-text">¥{{ currentItem?.orderAmount.toFixed(2) }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="支付方式">{{ currentItem?.payType || '—' }}</el-descriptions-item>
    </el-descriptions>

    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { Download } from '@element-plus/icons-vue'
import BaseListPage from '@/components/BaseListPage.vue'
import type { FilterOption, TableColumn, TabItem } from '@/components/BaseListPage.vue'

interface CouponPackageSalesOrderItem {
  orderNo: string
  transactionNo: string
  memberPhone: string
  packageName: string
  packageCode: string
  couponCode: string
  orderAmount: number
  payType: string
  orderTime: string
  completeTime: string
  orderStatus: string
}

const tabs = [
  { name: 'all', label: '全部' },
  { name: '待支付', label: '待支付' },
  { name: '已支付', label: '已支付' },
  { name: '已完成', label: '已完成' },
  { name: '已取消', label: '已取消' },
]

const activeTab = ref('all')

const filters: FilterOption[] = [
  { prop: 'orderTime', label: '下单时间', type: 'daterange' },
  { prop: 'completeTime', label: '完成时间', type: 'daterange' },
  { prop: 'orderNo', label: '销售单号', type: 'input' },
  { prop: 'transactionNo', label: '交易流水号', type: 'input' },
  { prop: 'memberPhone', label: '会员手机号', type: 'input' },
  { prop: 'packageName', label: '券包名称', type: 'input' },
  { prop: 'packageCode', label: '券包编码', type: 'input' },
  { prop: 'couponCode', label: '券码', type: 'input' },
]

const columns: TableColumn[] = [
  { prop: 'orderNo', label: '销售单号', width: 170 },
  { prop: 'transactionNo', label: '交易流水号', width: 170 },
  { prop: 'memberPhone', label: '会员手机号', width: 130 },
  { prop: 'packageName', label: '券包名称', minWidth: 160 },
  { prop: 'packageCode', label: '券包编码', width: 150 },
  { prop: 'orderAmount', label: '订单金额', width: 120, align: 'right', formatter: (_r, _c, val: number) => `¥${val.toFixed(2)}` },
  { prop: 'payType', label: '支付方式', width: 110, align: 'center' },
  { prop: 'orderTime', label: '下单时间', width: 170 },
  { prop: 'completeTime', label: '完成时间', width: 170 },
  { prop: 'orderStatus', label: '订单状态', width: 100, align: 'center', slot: 'orderStatus' },
]

const filterState = reactive<Record<string, any>>({})

function handleSearch(form: Record<string, any>) {
  Object.assign(filterState, form)
}

function handleTabChange(name: string) {
  activeTab.value = name
}

const allTableData = ref<CouponPackageSalesOrderItem[]>([
  {
    orderNo: 'PP20260724001',
    transactionNo: 'TXN20260724P0001',
    memberPhone: '13900139001',
    packageName: '暑期欢享券包(含5张券)',
    packageCode: 'PKG-SU-001',
    couponCode: 'PPC20260724001A',
    orderAmount: 99.00,
    payType: '微信支付',
    orderTime: '2026-07-24 10:25:30',
    completeTime: '2026-07-24 10:25:35',
    orderStatus: '已完成',
  },
  {
    orderNo: 'PP20260724002',
    transactionNo: 'TXN20260724P0002',
    memberPhone: '13900139002',
    packageName: '周末美食券包(含3张券)',
    packageCode: 'PKG-FO-002',
    couponCode: 'PPC20260724002A',
    orderAmount: 59.00,
    payType: '支付宝',
    orderTime: '2026-07-24 09:30:18',
    completeTime: '',
    orderStatus: '待支付',
  },
  {
    orderNo: 'PP20260723001',
    transactionNo: 'TXN20260723P0001',
    memberPhone: '13900139003',
    packageName: '新人专享福利券包',
    packageCode: 'PKG-NB-003',
    couponCode: 'PPC20260723001A',
    orderAmount: 29.00,
    payType: '微信支付',
    orderTime: '2026-07-23 16:40:22',
    completeTime: '2026-07-23 16:40:30',
    orderStatus: '已支付',
  },
])

const filteredData = computed(() => {
  let data = [...allTableData.value]
  if (activeTab.value !== 'all') {
    data = data.filter(item => item.orderStatus === activeTab.value)
  }
  if (filterState.orderNo) {
    data = data.filter(item => item.orderNo.includes(filterState.orderNo))
  }
  if (filterState.transactionNo) {
    data = data.filter(item => item.transactionNo.includes(filterState.transactionNo))
  }
  if (filterState.memberPhone) {
    data = data.filter(item => item.memberPhone.includes(filterState.memberPhone))
  }
  if (filterState.packageName) {
    data = data.filter(item => item.packageName.includes(filterState.packageName))
  }
  if (filterState.packageCode) {
    data = data.filter(item => item.packageCode.includes(filterState.packageCode))
  }
  if (filterState.couponCode) {
    data = data.filter(item => item.couponCode.includes(filterState.couponCode))
  }
  if (filterState.orderTime && filterState.orderTime.length === 2) {
    const [start, end] = filterState.orderTime
    data = data.filter(item => {
      const t = item.orderTime.substring(0, 10)
      return t >= start && t <= end
    })
  }
  if (filterState.completeTime && filterState.completeTime.length === 2) {
    const [start, end] = filterState.completeTime
    data = data.filter(item => {
      if (!item.completeTime) return false
      const t = item.completeTime.substring(0, 10)
      return t >= start && t <= end
    })
  }
  return data
})

const detailVisible = ref(false)
const currentItem = ref<CouponPackageSalesOrderItem>()

function handleView(row: CouponPackageSalesOrderItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleExport() {
  ElMessage.success('正在导出优惠券包销售订单数据...')
}

function statusType(status: string) {
  if (status === '已完成') return 'success'
  if (status === '已支付') return 'primary'
  if (status === '待支付') return 'warning'
  if (status === '已取消') return 'danger'
  return 'info'
}
</script>

<style scoped lang="scss">
.mt-16 {
  margin-top: 16px;
}

.amount-text {
  color: #f56c6c;
  font-weight: 600;
  font-size: 15px;
}
</style>
