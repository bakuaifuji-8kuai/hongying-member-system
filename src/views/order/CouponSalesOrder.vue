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
    <template #couponType="{ row }">
      <el-tag size="small" :type="couponTypeTag(row.couponType)">{{ row.couponType }}</el-tag>
    </template>
    <template #orderSource="{ row }">
      <el-tag size="small" :type="orderSourceTag(row.orderSource)" effect="plain">{{ row.orderSource }}</el-tag>
    </template>
    <template #orderChannel="{ row }">
      <el-tag size="small" :type="row.orderChannel === '自助下单' ? 'info' : 'warning'" effect="plain">{{ row.orderChannel }}</el-tag>
    </template>
    <template #orderStatus="{ row }">
      <el-tag :type="statusType(row.orderStatus)" size="small">{{ row.orderStatus }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="优惠券销售订单详情" width="780px" destroy-on-close>
    <el-descriptions title="订单信息" :column="2" border>
      <el-descriptions-item label="销售单号">{{ currentItem?.orderNo }}</el-descriptions-item>
      <el-descriptions-item label="交易流水号">{{ currentItem?.transactionNo }}</el-descriptions-item>
      <el-descriptions-item label="订单状态">
        <el-tag :type="statusType(currentItem?.orderStatus || '')" size="small">{{ currentItem?.orderStatus }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="订单来源">
        <el-tag size="small" effect="plain">{{ currentItem?.orderSource }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="下单渠道">
        <el-tag size="small" effect="plain">{{ currentItem?.orderChannel }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="下单时间">{{ currentItem?.orderTime }}</el-descriptions-item>
      <el-descriptions-item label="完成时间">{{ currentItem?.completeTime || '—' }}</el-descriptions-item>
    </el-descriptions>

    <el-descriptions title="优惠券信息" :column="2" border class="mt-16">
      <el-descriptions-item label="优惠券名称">{{ currentItem?.couponName }}</el-descriptions-item>
      <el-descriptions-item label="券类型">
        <el-tag size="small" :type="couponTypeTag(currentItem?.couponType || '')">{{ currentItem?.couponType }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="券码">{{ currentItem?.couponCode }}</el-descriptions-item>
      <el-descriptions-item label="券/团购编码">{{ currentItem?.couponGroupCode }}</el-descriptions-item>
    </el-descriptions>

    <el-descriptions title="会员与支付" :column="2" border class="mt-16">
      <el-descriptions-item label="会员手机号">{{ currentItem?.memberPhone }}</el-descriptions-item>
      <el-descriptions-item label="导购手机号">{{ currentItem?.guidePhone || '—' }}</el-descriptions-item>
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

interface CouponSalesOrderItem {
  orderNo: string
  transactionNo: string
  memberPhone: string
  guidePhone: string
  couponName: string
  couponType: string
  couponCode: string
  couponGroupCode: string
  orderAmount: number
  payType: string
  orderSource: string
  orderChannel: string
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
  { prop: 'guidePhone', label: '导购手机号', type: 'input' },
  { prop: 'couponName', label: '优惠券名称', type: 'input' },
  { prop: 'couponGroupCode', label: '券/团购编码', type: 'input' },
  {
    prop: 'orderSource',
    label: '订单来源',
    type: 'select',
    options: [
      { label: '小程序', value: '小程序' },
      { label: '抖音', value: '抖音' },
      { label: '线下', value: '线下' },
    ],
  },
  { prop: 'couponCode', label: '券码', type: 'input' },
  {
    prop: 'couponType',
    label: '券类型',
    type: 'select',
    options: [
      { label: '满减券', value: '满减券' },
      { label: '折扣券', value: '折扣券' },
      { label: '运费券', value: '运费券' },
      { label: '兑换券', value: '兑换券' },
      { label: '停车券', value: '停车券' },
    ],
  },
  {
    prop: 'orderChannel',
    label: '下单渠道',
    type: 'select',
    options: [
      { label: '自助下单', value: '自助下单' },
      { label: '导购代下', value: '导购代下' },
    ],
  },
]

const columns: TableColumn[] = [
  { prop: 'orderNo', label: '销售单号', width: 170 },
  { prop: 'transactionNo', label: '交易流水号', width: 170 },
  { prop: 'memberPhone', label: '会员手机号', width: 130 },
  { prop: 'couponName', label: '优惠券名称', minWidth: 160 },
  { prop: 'couponType', label: '券类型', width: 100, align: 'center', slot: 'couponType' },
  { prop: 'couponCode', label: '券码', width: 140 },
  { prop: 'orderAmount', label: '订单金额', width: 110, align: 'right', formatter: (_r, _c, val: number) => `¥${val.toFixed(2)}` },
  { prop: 'payType', label: '支付方式', width: 110, align: 'center' },
  { prop: 'orderSource', label: '订单来源', width: 100, align: 'center', slot: 'orderSource' },
  { prop: 'orderChannel', label: '下单渠道', width: 110, align: 'center', slot: 'orderChannel' },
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

const allTableData = ref<CouponSalesOrderItem[]>([
  {
    orderNo: 'CP20260724001',
    transactionNo: 'TXN20260724C0001',
    memberPhone: '13900139001',
    guidePhone: '13800138001',
    couponName: '满100减20元优惠券',
    couponType: '满减券',
    couponCode: 'CPC20260724001A',
    couponGroupCode: 'GRP-MJ-001',
    orderAmount: 20.00,
    payType: '微信支付',
    orderSource: '小程序',
    orderChannel: '自助下单',
    orderTime: '2026-07-24 10:25:30',
    completeTime: '2026-07-24 10:25:35',
    orderStatus: '已完成',
  },
  {
    orderNo: 'CP20260724002',
    transactionNo: 'TXN20260724C0002',
    memberPhone: '13900139002',
    guidePhone: '',
    couponName: '全场8.8折折扣券',
    couponType: '折扣券',
    couponCode: 'CPC20260724002A',
    couponGroupCode: 'GRP-ZK-002',
    orderAmount: 15.00,
    payType: '支付宝',
    orderSource: '抖音',
    orderChannel: '导购代下',
    orderTime: '2026-07-24 09:30:18',
    completeTime: '',
    orderStatus: '待支付',
  },
  {
    orderNo: 'CP20260723001',
    transactionNo: 'TXN20260723C0001',
    memberPhone: '13900139003',
    guidePhone: '13800138002',
    couponName: '免费停车2小时券',
    couponType: '停车券',
    couponCode: 'CPC20260723001A',
    couponGroupCode: 'GRP-TC-003',
    orderAmount: 10.00,
    payType: '微信支付',
    orderSource: '小程序',
    orderChannel: '自助下单',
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
  if (filterState.guidePhone) {
    data = data.filter(item => item.guidePhone.includes(filterState.guidePhone))
  }
  if (filterState.couponName) {
    data = data.filter(item => item.couponName.includes(filterState.couponName))
  }
  if (filterState.couponGroupCode) {
    data = data.filter(item => item.couponGroupCode.includes(filterState.couponGroupCode))
  }
  if (filterState.orderSource) {
    data = data.filter(item => item.orderSource === filterState.orderSource)
  }
  if (filterState.couponCode) {
    data = data.filter(item => item.couponCode.includes(filterState.couponCode))
  }
  if (filterState.couponType) {
    data = data.filter(item => item.couponType === filterState.couponType)
  }
  if (filterState.orderChannel) {
    data = data.filter(item => item.orderChannel === filterState.orderChannel)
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
const currentItem = ref<CouponSalesOrderItem>()

function handleView(row: CouponSalesOrderItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleExport() {
  ElMessage.success('正在导出优惠券销售订单数据...')
}

function statusType(status: string) {
  if (status === '已完成') return 'success'
  if (status === '已支付') return 'primary'
  if (status === '待支付') return 'warning'
  if (status === '已取消') return 'danger'
  return 'info'
}

function couponTypeTag(type: string) {
  const map: Record<string, string> = {
    满减券: 'danger',
    折扣券: 'warning',
    运费券: 'info',
    兑换券: 'success',
    停车券: 'primary',
  }
  return map[type] || 'info'
}

function orderSourceTag(source: string) {
  const map: Record<string, string> = {
    小程序: 'primary',
    抖音: 'warning',
    线下: 'info',
  }
  return map[source] || 'info'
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
