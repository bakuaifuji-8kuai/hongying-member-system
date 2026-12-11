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

  <el-dialog v-model="detailVisible" title="优惠券售后订单详情" width="760px" destroy-on-close>
    <el-descriptions title="售后信息" :column="2" border>
      <el-descriptions-item label="售后单号">{{ currentItem?.afterNo }}</el-descriptions-item>
      <el-descriptions-item label="销售单号">{{ currentItem?.orderNo }}</el-descriptions-item>
      <el-descriptions-item label="售后状态">
        <el-tag :type="statusType(currentItem?.afterStatus || '')" size="small">{{ currentItem?.afterStatus }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="订单来源">
        <el-tag size="small" effect="plain">{{ currentItem?.orderSource }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="申请时间">{{ currentItem?.applyTime }}</el-descriptions-item>
      <el-descriptions-item label="完成时间">{{ currentItem?.completeTime || '—' }}</el-descriptions-item>
    </el-descriptions>

    <el-descriptions title="优惠券信息" :column="2" border class="mt-16">
      <el-descriptions-item label="优惠券名称">{{ currentItem?.couponName }}</el-descriptions-item>
      <el-descriptions-item label="优惠券编码">{{ currentItem?.couponCode }}</el-descriptions-item>
      <el-descriptions-item label="券码">{{ currentItem?.couponVerifyCode }}</el-descriptions-item>
      <el-descriptions-item label="适用门店">{{ currentItem?.store }}</el-descriptions-item>
    </el-descriptions>

    <el-descriptions title="会员与退款" :column="2" border class="mt-16">
      <el-descriptions-item label="会员手机号">{{ currentItem?.memberPhone }}</el-descriptions-item>
      <el-descriptions-item label="导购手机号">{{ currentItem?.guidePhone || '—' }}</el-descriptions-item>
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

interface CouponAfterSalesOrderItem {
  afterNo: string
  orderNo: string
  memberPhone: string
  guidePhone: string
  couponName: string
  couponCode: string
  couponVerifyCode: string
  store: string
  refundAmount: number
  refundType: string
  orderSource: string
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

const storeOptions = [
  { label: '洋湖水街-瑞幸咖啡', value: '洋湖水街-瑞幸咖啡' },
  { label: '洋湖水街-麦当劳', value: '洋湖水街-麦当劳' },
  { label: '洋湖水街-罗森', value: '洋湖水街-罗森' },
]

const sourceOptions = [
  { label: '小程序', value: '小程序' },
  { label: '抖音', value: '抖音' },
  { label: '线下', value: '线下' },
]

const filters: FilterOption[] = [
  { prop: 'applyTime', label: '申请时间', type: 'daterange' },
  { prop: 'completeTime', label: '完成时间', type: 'daterange' },
  { prop: 'store', label: '适用门店', type: 'select', options: storeOptions },
  { prop: 'orderNo', label: '销售单号', type: 'input' },
  { prop: 'afterNo', label: '售后单号', type: 'input' },
  { prop: 'memberPhone', label: '会员手机号', type: 'input' },
  { prop: 'guidePhone', label: '导购手机号', type: 'input' },
  { prop: 'couponName', label: '优惠券名称', type: 'input' },
  { prop: 'couponCode', label: '优惠券编码', type: 'input' },
  { prop: 'orderSource', label: '订单来源', type: 'select', options: sourceOptions },
  { prop: 'couponVerifyCode', label: '券码', type: 'input' },
]

const columns: TableColumn[] = [
  { prop: 'afterNo', label: '售后单号', width: 170 },
  { prop: 'orderNo', label: '销售单号', width: 170 },
  { prop: 'memberPhone', label: '会员手机号', width: 130 },
  { prop: 'couponName', label: '优惠券名称', minWidth: 160 },
  { prop: 'couponVerifyCode', label: '券码', width: 140 },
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

const allTableData = ref<CouponAfterSalesOrderItem[]>([
  {
    afterNo: 'AS20260724001',
    orderNo: 'CP20260724001',
    memberPhone: '13900139001',
    guidePhone: '13800138001',
    couponName: '满100减20元优惠券',
    couponCode: 'COUPON-MJ-001',
    couponVerifyCode: 'CPC20260724001A',
    store: '洋湖水街-瑞幸咖啡',
    refundAmount: 20.00,
    refundType: '原路退回',
    orderSource: '小程序',
    applyTime: '2026-07-24 15:20:30',
    completeTime: '2026-07-24 16:30:00',
    afterStatus: '已退款',
    refundReason: '优惠券无法使用，顾客申请退款。',
  },
  {
    afterNo: 'AS20260724002',
    orderNo: 'CP20260724002',
    memberPhone: '13900139002',
    guidePhone: '',
    couponName: '全场8.8折折扣券',
    couponCode: 'COUPON-ZK-002',
    couponVerifyCode: 'CPC20260724002A',
    store: '洋湖水街-麦当劳',
    refundAmount: 15.00,
    refundType: '',
    orderSource: '抖音',
    applyTime: '2026-07-24 11:10:18',
    completeTime: '',
    afterStatus: '待审核',
    refundReason: '重复购买，需要退款。',
  },
  {
    afterNo: 'AS20260723001',
    orderNo: 'CP20260723001',
    memberPhone: '13900139003',
    guidePhone: '13800138002',
    couponName: '免费停车2小时券',
    couponCode: 'COUPON-TC-003',
    couponVerifyCode: 'CPC20260723001A',
    store: '洋湖水街-罗森',
    refundAmount: 10.00,
    refundType: '原路退回',
    orderSource: '小程序',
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
  if (filterState.guidePhone) {
    data = data.filter(item => item.guidePhone.includes(filterState.guidePhone))
  }
  if (filterState.couponName) {
    data = data.filter(item => item.couponName.includes(filterState.couponName))
  }
  if (filterState.couponCode) {
    data = data.filter(item => item.couponCode.includes(filterState.couponCode))
  }
  if (filterState.couponVerifyCode) {
    data = data.filter(item => item.couponVerifyCode.includes(filterState.couponVerifyCode))
  }
  if (filterState.store) {
    data = data.filter(item => item.store === filterState.store)
  }
  if (filterState.orderSource) {
    data = data.filter(item => item.orderSource === filterState.orderSource)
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
const currentItem = ref<CouponAfterSalesOrderItem>()

function handleView(row: CouponAfterSalesOrderItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleExport() {
  ElMessage.success('正在导出优惠券售后订单数据...')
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
