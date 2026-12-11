<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :data="tableData"
    show-index
    show-action
    :action-width="180"
  >
    <template #action-bar>
      <el-button type="success" @click="handleExport">
        <el-icon><component :is="'Download'" /></el-icon>导出
      </el-button>
    </template>
    <template #status="{ row }">
      <el-tag :type="orderStatusColor(row.status)" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button v-if="row.status === '已支付'" type="danger" link size="small" @click="handleRefund(row)">退款</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="订单详情" width="640px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="订单号">{{ currentItem.orderNo }}</el-descriptions-item>
      <el-descriptions-item label="状态">{{ currentItem.status }}</el-descriptions-item>
      <el-descriptions-item label="会员">{{ currentItem.member }}</el-descriptions-item>
      <el-descriptions-item label="支付方式">{{ currentItem.payMethod }}</el-descriptions-item>
      <el-descriptions-item label="充值面额">{{ currentItem.rechargeDenomination }}</el-descriptions-item>
      <el-descriptions-item label="支付金额">{{ currentItem.payAmount }}</el-descriptions-item>
      <el-descriptions-item label="赠送金额">{{ currentItem.giftAmount }}</el-descriptions-item>
      <el-descriptions-item label="下单时间">{{ currentItem.orderTime }}</el-descriptions-item>
    </el-descriptions>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = [
  { prop: 'orderNo', label: '订单编号', type: 'input' as const },
  { prop: 'cardNo', label: '购物卡卡号', type: 'input' as const },
  { prop: 'member', label: '会员', type: 'input' as const },
  { prop: 'memberPhone', label: '会员手机号', type: 'input' as const },
  { prop: 'memberCardNo', label: '会员卡号', type: 'input' as const },
  { prop: 'activityCode', label: '充值活动编码', type: 'input' as const },
  { prop: 'activityType', label: '充值活动类型', type: 'select' as const, options: [
    { label: '满额折扣', value: '满额折扣' },
    { label: '满额返赠', value: '满额返赠' },
    { label: '满额赠券', value: '满额赠券' },
  ] },
  { prop: 'salesStore', label: '售卡门店', type: 'input' as const },
  { prop: 'tradeNo', label: '交易流水号', type: 'input' as const },
  { prop: 'date', label: '充值时间', type: 'daterange' as const },
  { prop: 'status', label: '状态', type: 'select' as const, options: [
    { label: '购卡成功', value: '购卡成功' },
    { label: '购卡失败', value: '购卡失败' },
    { label: '已支付', value: '已支付' },
    { label: '待支付', value: '待支付' },
    { label: '已取消', value: '已取消' },
  ] },
]

const columns = [
  { prop: 'orderNo', label: '订单号', width: 170 },
  { prop: 'member', label: '会员', width: 120 },
  { prop: 'rechargeDenomination', label: '充值面额', width: 120, align: 'right' as const },
  { prop: 'payAmount', label: '支付金额', width: 120, align: 'right' as const },
  { prop: 'giftAmount', label: '赠送金额', width: 120, align: 'right' as const },
  { prop: 'payMethod', label: '支付方式', width: 120, align: 'center' as const },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
  { prop: 'orderTime', label: '下单时间', width: 170 },
]

interface OrderItem {
  orderNo: string
  member: string
  rechargeDenomination: string
  payAmount: string
  giftAmount: string
  payMethod: string
  status: string
  orderTime: string
}

const tableData = ref<OrderItem[]>([
  { orderNo: 'RO202607230001', member: '林小红', rechargeDenomination: '¥500.00', payAmount: '¥500.00', giftAmount: '¥40.00', payMethod: '微信支付', status: '已支付', orderTime: '2026-07-23 10:25:30' },
  { orderNo: 'RO202607230002', member: '陈志强', rechargeDenomination: '¥1,000.00', payAmount: '¥1,000.00', giftAmount: '¥100.00', payMethod: '支付宝', status: '已支付', orderTime: '2026-07-23 09:18:45' },
  { orderNo: 'RO202607220003', member: '黄丽萍', rechargeDenomination: '¥200.00', payAmount: '¥200.00', giftAmount: '¥12.00', payMethod: '微信支付', status: '待支付', orderTime: '2026-07-22 16:30:22' },
  { orderNo: 'RO202607220004', member: '王晓明', rechargeDenomination: '¥500.00', payAmount: '¥500.00', giftAmount: '¥40.00', payMethod: '银行卡', status: '已支付', orderTime: '2026-07-22 14:25:18' },
  { orderNo: 'RO202607210005', member: '赵敏', rechargeDenomination: '¥100.00', payAmount: '¥100.00', giftAmount: '¥10.00', payMethod: '微信支付', status: '已取消', orderTime: '2026-07-21 11:30:12' },
  { orderNo: 'RO202607210006', member: '周建华', rechargeDenomination: '¥2,000.00', payAmount: '¥2,000.00', giftAmount: '¥220.00', payMethod: '支付宝', status: '已支付', orderTime: '2026-07-21 10:20:33' },
  { orderNo: 'RO202607200007', member: '吴美玲', rechargeDenomination: '¥300.00', payAmount: '¥300.00', giftAmount: '¥20.00', payMethod: '微信支付', status: '已支付', orderTime: '2026-07-20 13:45:08' },
  { orderNo: 'RO202607200008', member: '郑文斌', rechargeDenomination: '¥100.00', payAmount: '¥100.00', giftAmount: '¥10.00', payMethod: '银行卡', status: '待支付', orderTime: '2026-07-20 11:15:22' },
  { orderNo: 'RO202607190009', member: '孙丽', rechargeDenomination: '¥500.00', payAmount: '¥500.00', giftAmount: '¥40.00', payMethod: '微信支付', status: '已支付', orderTime: '2026-07-19 15:50:45' },
  { orderNo: 'RO202607190010', member: '冯刚', rechargeDenomination: '¥5,000.00', payAmount: '¥5,000.00', giftAmount: '¥600.00', payMethod: '支付宝', status: '已支付', orderTime: '2026-07-19 09:10:18' },
])

function orderStatusColor(status: string) {
  if (status === '已支付') return 'success'
  if (status === '待支付') return 'warning'
  return 'info'
}

const detailVisible = ref(false)
const currentItem = ref<OrderItem | null>(null)

function handleView(row: OrderItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleRefund(row: OrderItem) {
  ElMessageBox.confirm(`确认对订单【${row.orderNo}】发起退款吗？`, '提示', { type: 'warning' })
    .then(() => {
      row.status = '已取消'
      ElMessage.success('退款申请已提交')
    })
    .catch(() => {})
}

function handleExport() {
  ElMessage.success('导出成功')
}
</script>