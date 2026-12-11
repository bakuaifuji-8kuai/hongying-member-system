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
    <template #afterStatus="{ row }">
      <el-tag :type="statusType(row.afterStatus)" size="small">{{ row.afterStatus }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="优惠券包售后订单详情" width="760px" destroy-on-close>
    <el-descriptions title="售后信息" :column="2" border>
      <el-descriptions-item label="售后单号">{{ currentItem?.afterNo }}</el-descriptions-item>
      <el-descriptions-item label="销售单号">{{ currentItem?.orderNo }}</el-descriptions-item>
      <el-descriptions-item label="售后状态">
        <el-tag :type="statusType(currentItem?.afterStatus || '')" size="small">{{ currentItem?.afterStatus }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="申请时间">{{ currentItem?.applyTime }}</el-descriptions-item>
      <el-descriptions-item label="完成时间" :span="2">{{ currentItem?.completeTime || '—' }}</el-descriptions-item>
    </el-descriptions>

    <el-descriptions title="券包信息" :column="2" border class="mt-16">
      <el-descriptions-item label="券包名称">{{ currentItem?.packageName }}</el-descriptions-item>
      <el-descriptions-item label="券包编码">{{ currentItem?.packageCode }}</el-descriptions-item>
      <el-descriptions-item label="券码" :span="2">{{ currentItem?.couponCode }}</el-descriptions-item>
    </el-descriptions>

    <el-descriptions title="会员与退款" :column="2" border class="mt-16">
      <el-descriptions-item label="会员手机号">{{ currentItem?.memberPhone }}</el-descriptions-item>
      <el-descriptions-item label="退款金额">
        <span class="amount-text">¥{{ currentItem?.refundAmount.toFixed(2) }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="退款方式">{{ currentItem?.refundType || '—' }}</el-descriptions-item>
      <el-descriptions-item label="退款原因" :span="2">{{ currentItem?.refundReason }}</el-descriptions-item>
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

interface CouponPackageAfterSalesOrderItem {
  afterNo: string
  orderNo: string
  memberPhone: string
  packageName: string
  packageCode: string
  couponCode: string
  refundAmount: number
  refundType: string
  applyTime: string
  completeTime: string
  afterStatus: string
  refundReason: string
}

const tabs = [
  { name: 'all', label: '全部' },
  { name: '待审核', label: '待审核' },
  { name: '审核通过', label: '审核通过' },
  { name: '已退款', label: '已退款' },
  { name: '已拒绝', label: '已拒绝' },
]

const activeTab = ref('all')

const filters: FilterOption[] = [
  { prop: 'applyTime', label: '申请时间', type: 'daterange' },
  { prop: 'completeTime', label: '完成时间', type: 'daterange' },
  { prop: 'orderNo', label: '销售单号', type: 'input' },
  { prop: 'afterNo', label: '售后单号', type: 'input' },
  { prop: 'memberPhone', label: '会员手机号', type: 'input' },
  { prop: 'packageName', label: '券包名称', type: 'input' },
  { prop: 'packageCode', label: '券包编码', type: 'input' },
  { prop: 'couponCode', label: '券码', type: 'input' },
]

const columns: TableColumn[] = [
  { prop: 'afterNo', label: '售后单号', width: 170 },
  { prop: 'orderNo', label: '销售单号', width: 170 },
  { prop: 'packageName', label: '券包名称', minWidth: 180 },
  { prop: 'packageCode', label: '券包编码', width: 150 },
  { prop: 'couponCode', label: '券码', width: 140 },
  { prop: 'refundAmount', label: '退款金额', width: 120, align: 'right', formatter: (_r, _c, val: number) => `¥${val.toFixed(2)}` },
  { prop: 'refundType', label: '退款方式', width: 110, align: 'center' },
  { prop: 'applyTime', label: '申请时间', width: 170 },
  { prop: 'completeTime', label: '完成时间', width: 170 },
  { prop: 'afterStatus', label: '售后状态', width: 110, align: 'center', slot: 'afterStatus' },
]

const filterState = reactive<Record<string, any>>({})

function handleSearch(form: Record<string, any>) {
  Object.assign(filterState, form)
}

function handleTabChange(name: string) {
  activeTab.value = name
}

const allTableData = ref<CouponPackageAfterSalesOrderItem[]>([
  {
    afterNo: 'PAS20260724001',
    orderNo: 'PP20260724001',
    memberPhone: '13900139001',
    packageName: '暑期欢享券包(含5张券)',
    packageCode: 'PKG-SU-001',
    couponCode: 'PPC20260724001A',
    refundAmount: 99.00,
    refundType: '原路退回',
    applyTime: '2026-07-24 15:20:30',
    completeTime: '2026-07-24 16:30:00',
    afterStatus: '已退款',
    refundReason: '券包中部分优惠券无法使用，顾客申请全额退款。',
  },
  {
    afterNo: 'PAS20260724002',
    orderNo: 'PP20260724002',
    memberPhone: '13900139002',
    packageName: '周末美食券包(含3张券)',
    packageCode: 'PKG-FO-002',
    couponCode: 'PPC20260724002A',
    refundAmount: 59.00,
    refundType: '',
    applyTime: '2026-07-24 11:10:18',
    completeTime: '',
    afterStatus: '待审核',
    refundReason: '重复购买，需要退款。',
  },
  {
    afterNo: 'PAS20260723001',
    orderNo: 'PP20260723001',
    memberPhone: '13900139003',
    packageName: '新人专享福利券包',
    packageCode: 'PKG-NB-003',
    couponCode: 'PPC20260723001A',
    refundAmount: 29.00,
    refundType: '原路退回',
    applyTime: '2026-07-23 18:05:42',
    completeTime: '',
    afterStatus: '审核通过',
    refundReason: '券码过期无法核销，申请退款。',
  },
])

const filteredData = computed(() => {
  let data = [...allTableData.value]
  if (activeTab.value !== 'all') {
    data = data.filter(item => item.afterStatus === activeTab.value)
  }
  if (filterState.orderNo) {
    data = data.filter(item => item.orderNo.includes(filterState.orderNo))
  }
  if (filterState.afterNo) {
    data = data.filter(item => item.afterNo.includes(filterState.afterNo))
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
  if (filterState.applyTime && filterState.applyTime.length === 2) {
    const [start, end] = filterState.applyTime
    data = data.filter(item => {
      const t = item.applyTime.substring(0, 10)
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
const currentItem = ref<CouponPackageAfterSalesOrderItem>()

function handleView(row: CouponPackageAfterSalesOrderItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleExport() {
  ElMessage.success('正在导出优惠券包售后订单数据...')
}

function statusType(status: string) {
  if (status === '已退款') return 'success'
  if (status === '审核通过') return 'primary'
  if (status === '待审核') return 'warning'
  if (status === '已拒绝') return 'danger'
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
