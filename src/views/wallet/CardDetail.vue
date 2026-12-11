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
      <el-tag :type="cardStatusColor(row.status)" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button v-if="row.status === '正常' || row.status === '已绑定'" type="warning" link size="small" @click="handleRefundCard(row)">退卡</el-button>
      <el-button v-if="row.status === '已绑定' || row.status === '正常'" type="danger" link size="small" @click="handleFreeze(row)">冻结</el-button>
      <el-button v-if="row.status === '已冻结'" type="success" link size="small" @click="handleUnfreeze(row)">解冻</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="卡片详情" width="640px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="购物卡号">{{ currentItem.cardNo }}</el-descriptions-item>
      <el-descriptions-item label="状态">{{ currentItem.status }}</el-descriptions-item>
      <el-descriptions-item label="会员">{{ currentItem.member }}</el-descriptions-item>
      <el-descriptions-item label="面额">{{ currentItem.denomination }}</el-descriptions-item>
      <el-descriptions-item label="余额">{{ currentItem.balance }}</el-descriptions-item>
      <el-descriptions-item label="有效期">{{ currentItem.validDate }}</el-descriptions-item>
      <el-descriptions-item label="绑定时间" :span="2">{{ currentItem.bindTime }}</el-descriptions-item>
    </el-descriptions>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = [
  { prop: 'cardNo', label: '购物卡卡号', type: 'input' as const },
  { prop: 'member', label: '会员', type: 'input' as const },
  { prop: 'memberPhone', label: '会员手机号', type: 'input' as const },
  { prop: 'memberCardNo', label: '会员卡号', type: 'input' as const },
  { prop: 'orderNo', label: '购物卡订单号', type: 'input' as const },
  { prop: 'bindType', label: '绑卡类型', type: 'select' as const, options: [
    { label: '小程序购卡', value: '小程序购卡' },
    { label: '绑定实体卡', value: '绑定实体卡' },
    { label: '领取转赠', value: '领取转赠' },
    { label: '后台充值', value: '后台充值' },
  ] },
  { prop: 'bindDate', label: '绑卡时间', type: 'daterange' as const },
  { prop: 'status', label: '卡状态', type: 'select' as const, options: [
    { label: '全部', value: '' },
    { label: '正常', value: '正常' },
    { label: '已失效', value: '已失效' },
    { label: '转赠中', value: '转赠中' },
    { label: '退卡中', value: '退卡中' },
    { label: '已退卡', value: '已退卡' },
    { label: '未绑定', value: '未绑定' },
    { label: '已冻结', value: '已冻结' },
  ] },
  { prop: 'denomination', label: '面额', type: 'select' as const, options: [
    { label: '100元', value: '100' },
    { label: '200元', value: '200' },
    { label: '500元', value: '500' },
    { label: '1000元', value: '1000' },
  ] },
]

const columns = [
  { prop: 'cardNo', label: '购物卡号', width: 180 },
  { prop: 'member', label: '会员', width: 120 },
  { prop: 'denomination', label: '面额', width: 120, align: 'right' as const },
  { prop: 'balance', label: '余额', width: 120, align: 'right' as const },
  { prop: 'validDate', label: '有效期', width: 180 },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
  { prop: 'bindTime', label: '绑定时间', width: 170 },
]

interface CardItem {
  cardNo: string
  member: string
  denomination: string
  balance: string
  validDate: string
  status: string
  bindTime: string
}

const tableData = ref<CardItem[]>([
  { cardNo: 'GC202607230001', member: '林小红', denomination: '¥500.00', balance: '¥420.00', validDate: '2026-07-23 ~ 2027-07-23', status: '已绑定', bindTime: '2026-07-23 10:25:30' },
  { cardNo: 'GC202607220002', member: '陈志强', denomination: '¥1,000.00', balance: '¥900.00', validDate: '2026-07-22 ~ 2027-07-22', status: '已绑定', bindTime: '2026-07-22 15:18:45' },
  { cardNo: 'GC202607210003', member: '黄丽萍', denomination: '¥200.00', balance: '¥0.00', validDate: '2026-07-21 ~ 2027-07-21', status: '已绑定', bindTime: '2026-07-21 11:30:22' },
  { cardNo: 'GC202607200004', member: '—', denomination: '¥100.00', balance: '¥100.00', validDate: '2026-07-20 ~ 2027-07-20', status: '未绑定', bindTime: '—' },
  { cardNo: 'GC202607190005', member: '王晓明', denomination: '¥500.00', balance: '¥380.00', validDate: '2026-07-19 ~ 2027-07-19', status: '已冻结', bindTime: '2026-07-19 16:45:18' },
  { cardNo: 'GC202607180006', member: '赵敏', denomination: '¥300.00', balance: '¥300.00', validDate: '2025-07-18 ~ 2026-07-18', status: '已过期', bindTime: '2025-07-18 09:30:12' },
  { cardNo: 'GC202607170007', member: '周建华', denomination: '¥2,000.00', balance: '¥1,850.00', validDate: '2026-07-17 ~ 2027-07-17', status: '已绑定', bindTime: '2026-07-17 13:20:33' },
  { cardNo: 'GC202607160008', member: '吴美玲', denomination: '¥500.00', balance: '¥500.00', validDate: '2026-07-16 ~ 2027-07-16', status: '已绑定', bindTime: '2026-07-16 15:45:08' },
  { cardNo: 'GC202607150009', member: '—', denomination: '¥1,000.00', balance: '¥1,000.00', validDate: '2026-07-15 ~ 2027-07-15', status: '未绑定', bindTime: '—' },
  { cardNo: 'GC202607140010', member: '郑文斌', denomination: '¥100.00', balance: '¥60.00', validDate: '2026-07-14 ~ 2027-07-14', status: '已绑定', bindTime: '2026-07-14 10:15:22' },
])

function cardStatusColor(status: string) {
  if (status === '已绑定') return 'success'
  if (status === '未绑定') return 'info'
  if (status === '已冻结') return 'warning'
  return 'info'
}

const detailVisible = ref(false)
const currentItem = ref<CardItem | null>(null)

function handleView(row: CardItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleRefundCard(row: CardItem) {
  ElMessageBox.confirm(`确认对购物卡【${row.cardNo}】发起退卡吗？款项不会原路退回，需线下处理。`, '退卡确认', { type: 'warning' })
    .then(() => {
      row.status = '退卡中'
      ElMessage.success('退卡申请已提交')
    })
    .catch(() => {})
}

function handleFreeze(row: CardItem) {
  row.status = '已冻结'
  ElMessage.success(`卡片 ${row.cardNo} 已冻结`)
}

function handleUnfreeze(row: CardItem) {
  row.status = '已绑定'
  ElMessage.success(`卡片 ${row.cardNo} 已解冻`)
}

function handleExport() {
  ElMessage.success('导出成功')
}
</script>