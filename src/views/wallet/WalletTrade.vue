<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :data="tableData"
    show-index
    show-action
    :action-width="120"
  >
    <template #action-bar>
      <el-button type="success" @click="handleExport">
        <el-icon><component :is="'Download'" /></el-icon>导出
      </el-button>
    </template>
    <template #tradeType="{ row }">
      <el-tag :type="tradeTypeColor(row.tradeType)" size="small">{{ row.tradeType }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="交易详情" width="640px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="交易流水号">{{ currentItem.tradeNo }}</el-descriptions-item>
      <el-descriptions-item label="交易类型">{{ currentItem.tradeType }}</el-descriptions-item>
      <el-descriptions-item label="会员">{{ currentItem.member }}</el-descriptions-item>
      <el-descriptions-item label="收入">{{ currentItem.income }}</el-descriptions-item>
      <el-descriptions-item label="支出">{{ currentItem.expense }}</el-descriptions-item>
      <el-descriptions-item label="余额">{{ currentItem.balance }}</el-descriptions-item>
      <el-descriptions-item label="交易时间">{{ currentItem.tradeTime }}</el-descriptions-item>
      <el-descriptions-item label="备注" :span="2">{{ currentItem.remark }}</el-descriptions-item>
    </el-descriptions>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = [
  { prop: 'tradeTime', label: '交易时间', type: 'daterange' as const },
  { prop: 'tradeType', label: '交易类型', type: 'select' as const, options: [
    { label: '充值', value: '充值' },
    { label: '消费', value: '消费' },
    { label: '退款', value: '退款' },
    { label: '赠送', value: '赠送' },
  ] },
  { prop: 'member', label: '会员', type: 'input' as const },
  { prop: 'account', label: '账户', type: 'input' as const },
]

const columns = [
  { prop: 'tradeNo', label: '交易流水号', width: 180 },
  { prop: 'member', label: '会员', width: 120 },
  { prop: 'tradeType', label: '交易类型', width: 100, align: 'center' as const, slot: 'tradeType' },
  { prop: 'income', label: '收入', width: 120, align: 'right' as const },
  { prop: 'expense', label: '支出', width: 120, align: 'right' as const },
  { prop: 'balance', label: '余额', width: 120, align: 'right' as const },
  { prop: 'tradeTime', label: '交易时间', width: 170 },
  { prop: 'remark', label: '备注', minWidth: 180 },
]

interface TradeItem {
  tradeNo: string
  member: string
  tradeType: string
  income: string
  expense: string
  balance: string
  tradeTime: string
  remark: string
}

const tableData = ref<TradeItem[]>([
  { tradeNo: 'WT202607230001', member: '林小红', tradeType: '充值', income: '¥500.00', expense: '—', balance: '¥2,580.00', tradeTime: '2026-07-23 10:25:30', remark: '线上充值' },
  { tradeNo: 'WT202607230002', member: '陈志强', tradeType: '消费', income: '—', expense: '¥128.00', balance: '¥1,200.00', tradeTime: '2026-07-23 09:18:45', remark: '瑞幸咖啡消费' },
  { tradeNo: 'WT202607220003', member: '黄丽萍', tradeType: '退款', income: '¥99.00', expense: '—', balance: '¥560.00', tradeTime: '2026-07-22 16:30:22', remark: '订单退款' },
  { tradeNo: 'WT202607220004', member: '王晓明', tradeType: '消费', income: '—', expense: '¥256.00', balance: '¥3,890.00', tradeTime: '2026-07-22 14:25:18', remark: '麦当劳消费' },
  { tradeNo: 'WT202607210005', member: '赵敏', tradeType: '赠送', income: '¥50.00', expense: '—', balance: '¥780.00', tradeTime: '2026-07-21 11:30:12', remark: '活动赠送' },
  { tradeNo: 'WT202607210006', member: '周建华', tradeType: '充值', income: '¥1,000.00', expense: '—', balance: '¥2,450.00', tradeTime: '2026-07-21 10:20:33', remark: '购卡充值' },
  { tradeNo: 'WT202607200007', member: '吴美玲', tradeType: '消费', income: '—', expense: '¥88.00', balance: '¥1,560.00', tradeTime: '2026-07-20 13:45:08', remark: '超市消费' },
  { tradeNo: 'WT202607200008', member: '郑文斌', tradeType: '充值', income: '¥200.00', expense: '—', balance: '¥650.00', tradeTime: '2026-07-20 11:15:22', remark: '线上充值' },
  { tradeNo: 'WT202607190009', member: '孙丽', tradeType: '消费', income: '—', expense: '¥399.00', balance: '¥2,100.00', tradeTime: '2026-07-19 15:50:45', remark: '罗森消费' },
  { tradeNo: 'WT202607190010', member: '冯刚', tradeType: '退款', income: '¥199.00', expense: '—', balance: '¥1,800.00', tradeTime: '2026-07-19 09:10:18', remark: '退货退款' },
  { tradeNo: 'WT202607180011', member: '林小红', tradeType: '消费', income: '—', expense: '¥68.00', balance: '¥2,080.00', tradeTime: '2026-07-18 17:25:30', remark: '停车缴费' },
  { tradeNo: 'WT202607180012', member: '陈志强', tradeType: '赠送', income: '¥20.00', expense: '—', balance: '¥1,220.00', tradeTime: '2026-07-18 12:18:45', remark: '签到赠送' },
])

function tradeTypeColor(type: string) {
  if (type === '充值') return 'success'
  if (type === '消费') return 'primary'
  if (type === '退款') return 'warning'
  return 'info'
}

const detailVisible = ref(false)
const currentItem = ref<TradeItem | null>(null)

function handleView(row: TradeItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleExport() {
  ElMessage.success('导出成功')
}
</script>