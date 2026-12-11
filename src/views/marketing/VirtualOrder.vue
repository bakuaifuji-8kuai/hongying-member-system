<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :actions="actions"
    :data="tableData"
    show-index
    show-action
    :action-width="180"
  >
    <template #payStatus="{ row }">
      <el-tag :type="payStatusType(row.payStatus)" size="small">{{ row.payStatus }}</el-tag>
    </template>
    <template #shipStatus="{ row }">
      <el-tag :type="shipStatusType(row.shipStatus)" size="small">{{ row.shipStatus }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
      <el-button v-if="row.shipStatus === '待发货'" type="success" link size="small" @click="handleShip(row as any)">发货</el-button>
      <el-button v-if="row.code" type="warning" link size="small" @click="handleCopyCode(row as any)">复制码</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="虚拟订单详情" width="640px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="订单号" :span="2">{{ currentItem.orderNo }}</el-descriptions-item>
      <el-descriptions-item label="商品名称">{{ currentItem.goodsName }}</el-descriptions-item>
      <el-descriptions-item label="数量">{{ currentItem.quantity }}</el-descriptions-item>
      <el-descriptions-item label="金额(元)">{{ currentItem.amount }}</el-descriptions-item>
      <el-descriptions-item label="支付状态">
        <el-tag :type="payStatusType(currentItem.payStatus)" size="small">{{ currentItem.payStatus }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="发货状态">
        <el-tag :type="shipStatusType(currentItem.shipStatus)" size="small">{{ currentItem.shipStatus }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item v-if="currentItem.code" label="兑换码" :span="2">{{ currentItem.code }}</el-descriptions-item>
      <el-descriptions-item label="下单时间" :span="2">{{ currentItem.orderTime }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = [
  { prop: 'orderNo', label: '虚拟商品销售单号', type: 'input' as const },
  { prop: 'goodsCode', label: '虚拟商品编码', type: 'input' as const },
  { prop: 'goodsName', label: '商品名称', type: 'input' as const },
  { prop: 'memberPhone', label: '会员手机号', type: 'input' as const },
  { prop: 'store', label: '门店', type: 'input' as const },
  { prop: 'orderSource', label: '订单来源', type: 'select' as const, options: [{ label: '积分商城', value: '积分商城' }, { label: '免费抽奖', value: '免费抽奖' }, { label: '积分抽奖', value: '积分抽奖' }, { label: '满额抽奖', value: '满额抽奖' }] },
  { prop: 'orderDate', label: '下单时间', type: 'daterange' as const },
  { prop: 'payStatus', label: '支付状态', type: 'select' as const, options: [{ label: '已支付', value: '已支付' }, { label: '未支付', value: '未支付' }] },
]

const columns = [
  { prop: 'orderNo', label: '订单号', width: 180 },
  { prop: 'goodsName', label: '商品名称', minWidth: 160 },
  { prop: 'quantity', label: '数量', width: 80, align: 'center' as const },
  { prop: 'amount', label: '金额(元)', width: 100, align: 'right' as const },
  { prop: 'payStatus', label: '支付状态', width: 100, align: 'center' as const, slot: 'payStatus' },
  { prop: 'shipStatus', label: '发货状态', width: 100, align: 'center' as const, slot: 'shipStatus' },
  { prop: 'orderTime', label: '下单时间', width: 170 },
]

const actions = [
  { label: '导出', type: 'success' as const, onClick: () => ElMessage.success('正在导出售卖订单数据') },
]

interface VirtualOrderItem {
  orderNo: string
  goodsName: string
  quantity: number
  amount: string
  payStatus: string
  shipStatus: string
  code: string
  orderTime: string
}

const tableData = ref<VirtualOrderItem[]>([
  { orderNo: 'VO20260724001', goodsName: '星巴克咖啡兑换券', quantity: 2, amount: '60.00', payStatus: '已支付', shipStatus: '已发货', code: 'SBUX-7K8M9N', orderTime: '2026-07-24 10:25:30' },
  { orderNo: 'VO20260724002', goodsName: '腾讯视频VIP月卡', quantity: 1, amount: '22.00', payStatus: '已支付', shipStatus: '已发货', code: 'TXV-3P5Q7R', orderTime: '2026-07-24 09:30:18' },
  { orderNo: 'VO20260724003', goodsName: '瑞幸咖啡25元代金券', quantity: 3, amount: '60.00', payStatus: '已支付', shipStatus: '已发货', code: 'LK-8T2V4W', orderTime: '2026-07-24 08:15:42' },
  { orderNo: 'VO20260724004', goodsName: '爱奇艺黄金会员季卡', quantity: 1, amount: '58.00', payStatus: '已支付', shipStatus: '待发货', code: '', orderTime: '2026-07-24 11:20:55' },
  { orderNo: 'VO20260723001', goodsName: '麦当劳30元早餐券', quantity: 2, amount: '50.00', payStatus: '已支付', shipStatus: '已发货', code: 'MCD-5X6Y7Z', orderTime: '2026-07-23 18:20:08' },
  { orderNo: 'VO20260722001', goodsName: '京东PLUS会员季卡', quantity: 1, amount: '75.00', payStatus: '已支付', shipStatus: '待发货', code: '', orderTime: '2026-07-22 11:30:55' },
])

function payStatusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  return status === '已支付' ? 'success' : 'warning'
}

function shipStatusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  return status === '已发货' ? 'success' : 'warning'
}

const detailVisible = ref(false)
const currentItem = ref<VirtualOrderItem | null>(null)
function handleView(row: VirtualOrderItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleShip(row: VirtualOrderItem) {
  ElMessageBox.confirm(`确认为订单【${row.orderNo}】生成兑换码并发货吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.code = 'NEW-' + Math.random().toString(36).substring(2, 8).toUpperCase()
      row.shipStatus = '已发货'
      ElMessage.success('发货成功')
    })
    .catch(() => {})
}

function handleCopyCode(row: VirtualOrderItem) {
  navigator.clipboard?.writeText(row.code)
  ElMessage.success(`兑换码已复制：${row.code}`)
}
</script>