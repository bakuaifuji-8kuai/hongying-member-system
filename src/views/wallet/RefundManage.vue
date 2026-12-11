<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :data="tableData"
    show-index
    show-action
    :action-width="200"
  >
    <template #status="{ row }">
      <el-tag :type="refundStatusColor(row.status)" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button v-if="row.status === '待审核'" type="success" link size="small" @click="handleAudit(row)">通过</el-button>
      <el-button v-if="row.status === '待审核'" type="danger" link size="small" @click="handleReject(row)">驳回</el-button>
      <el-button v-if="row.status === '已通过'" type="warning" link size="small" @click="handleRefund(row)">退款</el-button>
      <el-button type="info" link size="small" @click="handleViewLog(row)">操作记录</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="退卡单详情" width="640px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="退卡单号">{{ currentItem.refundNo }}</el-descriptions-item>
      <el-descriptions-item label="状态">{{ currentItem.status }}</el-descriptions-item>
      <el-descriptions-item label="会员">{{ currentItem.member }}</el-descriptions-item>
      <el-descriptions-item label="卡号">{{ currentItem.cardNo }}</el-descriptions-item>
      <el-descriptions-item label="退卡金额">{{ currentItem.refundAmount }}</el-descriptions-item>
      <el-descriptions-item label="退款方式">{{ currentItem.refundMethod }}</el-descriptions-item>
      <el-descriptions-item label="申请原因" :span="2">{{ currentItem.reason }}</el-descriptions-item>
      <el-descriptions-item label="申请时间" :span="2">{{ currentItem.applyTime }}</el-descriptions-item>
    </el-descriptions>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = [
  { prop: 'refundNo', label: '退卡单号', type: 'input' as const },
  { prop: 'member', label: '会员', type: 'input' as const },
  { prop: 'memberPhone', label: '会员手机号', type: 'input' as const },
  { prop: 'giftCardNo', label: '礼品卡卡号', type: 'input' as const },
  { prop: 'memberCardNo', label: '会员卡卡号', type: 'input' as const },
  { prop: 'refundStore', label: '退卡门店', type: 'input' as const },
  { prop: 'status', label: '状态', type: 'select' as const, options: [
    { label: '待审核', value: '待审核' },
    { label: '已审核', value: '已审核' },
    { label: '已驳回', value: '已驳回' },
    { label: '已通过', value: '已通过' },
    { label: '已拒绝', value: '已拒绝' },
    { label: '已退款', value: '已退款' },
  ] },
  { prop: 'date', label: '发起退卡时间', type: 'daterange' as const },
  { prop: 'auditDate', label: '审核通过时间', type: 'daterange' as const },
]

const columns = [
  { prop: 'refundNo', label: '退卡单号', width: 170 },
  { prop: 'giftCardNo', label: '礼品卡卡号', width: 180 },
  { prop: 'memberCardNo', label: '会员卡号', width: 150 },
  { prop: 'member', label: '会员', width: 120 },
  { prop: 'memberPhone', label: '会员手机号', width: 130 },
  { prop: 'rechargeNo', label: '充值流水号', width: 160 },
  { prop: 'rechargeChannel', label: '充值渠道', width: 120, align: 'center' as const },
  { prop: 'rechargeDenomination', label: '充值面额', width: 120, align: 'right' as const },
  { prop: 'rechargePrincipal', label: '充值本金', width: 120, align: 'right' as const },
  { prop: 'cardBalance', label: '卡余额', width: 120, align: 'right' as const },
  { prop: 'refundAmount', label: '退款金额', width: 120, align: 'right' as const },
  { prop: 'reason', label: '退款原因', minWidth: 160 },
  { prop: 'refundStore', label: '退卡门店', width: 120 },
  { prop: 'status', label: '退卡状态', width: 100, align: 'center' as const, slot: 'status' },
  { prop: 'applyTime', label: '发起退卡时间', width: 170 },
  { prop: 'auditTime', label: '审核通过时间', width: 170 },
]

interface RefundItem {
  refundNo: string
  member: string
  cardNo: string
  refundAmount: string
  refundMethod: string
  reason: string
  status: string
  applyTime: string
}

const tableData = ref<RefundItem[]>([
  { refundNo: 'RF202607230001', member: '林小红', cardNo: 'GC202607230001', refundAmount: '¥420.00', refundMethod: '原路退回', reason: '余额无法使用', status: '待审核', applyTime: '2026-07-23 10:25:30' },
  { refundNo: 'RF202607220002', member: '陈志强', cardNo: 'GC202607220002', refundAmount: '¥900.00', refundMethod: '原路退回', reason: '卡片遗失', status: '已通过', applyTime: '2026-07-22 15:18:45' },
  { refundNo: 'RF202607210003', member: '黄丽萍', cardNo: 'GC202607210003', refundAmount: '¥0.00', refundMethod: '余额清零', reason: '余额已用完', status: '已退款', applyTime: '2026-07-21 11:30:22' },
  { refundNo: 'RF202607200004', member: '王晓明', cardNo: 'GC202607190005', refundAmount: '¥380.00', refundMethod: '银行转账', reason: '不再使用', status: '已拒绝', applyTime: '2026-07-20 14:25:18' },
  { refundNo: 'RF202607190005', member: '赵敏', cardNo: 'GC202607180006', refundAmount: '¥300.00', refundMethod: '原路退回', reason: '卡片过期', status: '已退款', applyTime: '2026-07-19 16:45:18' },
  { refundNo: 'RF202607180006', member: '周建华', cardNo: 'GC202607170007', refundAmount: '¥1,850.00', refundMethod: '银行转账', reason: '买错面额', status: '待审核', applyTime: '2026-07-18 09:30:12' },
  { refundNo: 'RF202607170007', member: '吴美玲', cardNo: 'GC202607160008', refundAmount: '¥500.00', refundMethod: '原路退回', reason: '重复购买', status: '已通过', applyTime: '2026-07-17 13:20:33' },
  { refundNo: 'RF202607160008', member: '郑文斌', cardNo: 'GC202607140010', refundAmount: '¥60.00', refundMethod: '余额清零', reason: '余额不足消费', status: '待审核', applyTime: '2026-07-16 15:45:08' },
])

function refundStatusColor(status: string) {
  if (status === '已退款') return 'success'
  if (status === '已通过') return 'primary'
  if (status === '待审核') return 'warning'
  return 'danger'
}

const detailVisible = ref(false)
const currentItem = ref<RefundItem | null>(null)

function handleView(row: RefundItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleAudit(row: RefundItem) {
  ElMessageBox.confirm(`确认通过退卡单【${row.refundNo}】的审核吗？`, '提示', { type: 'warning' })
    .then(() => {
      row.status = '已通过'
      ElMessage.success('审核通过')
    })
    .catch(() => {})
}

function handleRefund(row: RefundItem) {
  ElMessageBox.confirm(`确认对退卡单【${row.refundNo}】执行退款吗？`, '提示', { type: 'warning' })
    .then(() => {
      row.status = '已退款'
      ElMessage.success('退款成功')
    })
    .catch(() => {})
}

function handleReject(row: RefundItem) {
  ElMessageBox.prompt('请输入驳回原因', '驳回退卡申请', { type: 'warning', inputPlaceholder: '请输入驳回原因' })
    .then(({ value }) => {
      row.status = '已驳回'
      ElMessage.success('已驳回退卡申请')
    })
    .catch(() => {})
}

function handleViewLog(row: RefundItem) {
  ElMessage.info(`查看退卡单【${row.refundNo}】的操作记录`)
}
</script>