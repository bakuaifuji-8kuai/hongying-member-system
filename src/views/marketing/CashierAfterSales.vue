<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :actions="actions"
    :tabs="tabs"
    :data="filteredData"
    show-index
    show-action
    :action-width="240"
    @tab-change="onTabChange"
  >
    <template #type="{ row }">
      <el-tag :type="getTypeTag(row.type)" size="small">{{ row.type }}</el-tag>
    </template>
    <template #status="{ row }">
      <el-tag :type="getStatusType(row.status)" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
      <el-button v-if="row.status === '待审核'" type="warning" link size="small" @click="handleAudit(row as any)">审核</el-button>
      <el-button v-if="row.status === '已审核'" type="success" link size="small" @click="handleComplete(row as any)">完成</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="售后订单详情" width="720px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="售后单号">{{ currentItem.orderNo }}</el-descriptions-item>
      <el-descriptions-item label="销售单号">{{ currentItem.salesOrderNo }}</el-descriptions-item>
      <el-descriptions-item label="店铺名称">{{ currentItem.shopName }}</el-descriptions-item>
      <el-descriptions-item label="会员姓名">{{ currentItem.customerName }}</el-descriptions-item>
      <el-descriptions-item label="手机号">{{ currentItem.phone }}</el-descriptions-item>
      <el-descriptions-item label="商品名称">{{ currentItem.goodsName }}</el-descriptions-item>
      <el-descriptions-item label="数量">{{ currentItem.quantity }}件</el-descriptions-item>
      <el-descriptions-item label="退款金额">
        <el-tag type="danger" size="small">{{ currentItem.refundAmount }}元</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="售后类型" :span="2">
        <el-tag :type="getTypeTag(currentItem.type)" size="small">{{ currentItem.type }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="状态" :span="2">
        <el-tag :type="getStatusType(currentItem.status)" size="small">{{ currentItem.status }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="申请时间" :span="2">{{ currentItem.createTime }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
      <el-button v-if="currentItem?.status === '待审核'" type="warning" @click="handleAudit(currentItem)">审核通过</el-button>
      <el-button v-if="currentItem?.status === '已审核'" type="success" @click="handleComplete(currentItem)">完成</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const router = useRouter()

interface CashierAfterSalesItem {
  orderNo: string
  salesOrderNo: string
  shopName: string
  customerName: string
  phone: string
  goodsName: string
  quantity: number
  refundAmount: string
  type: string
  status: string
  createTime: string
}

const filters = [
  { prop: 'orderNo', label: '售后单号', type: 'input' as const },
  { prop: 'salesOrderNo', label: '销售单号', type: 'input' as const },
  { prop: 'shopName', label: '店铺名称', type: 'input' as const },
  { prop: 'customerName', label: '会员姓名', type: 'input' as const },
  { prop: 'status', label: '状态', type: 'select' as const, options: [
    { label: '待审核', value: '待审核' },
    { label: '已审核', value: '已审核' },
    { label: '已完成', value: '已完成' },
  ]},
  { prop: 'dateRange', label: '申请时间', type: 'daterange' as const },
]

const tabs = [
  { name: 'all', label: '全部' },
  { name: '待审核', label: '待审核' },
  { name: '已审核', label: '已审核' },
  { name: '已完成', label: '已完成' },
]

const columns = [
  { prop: 'orderNo', label: '售后单号', width: 160 },
  { prop: 'salesOrderNo', label: '销售单号', width: 160 },
  { prop: 'shopName', label: '店铺名称', minWidth: 160 },
  { prop: 'customerName', label: '会员姓名', width: 120 },
  { prop: 'goodsName', label: '商品名称', minWidth: 180 },
  { prop: 'quantity', label: '数量', width: 80, align: 'center' as const },
  { prop: 'refundAmount', label: '退款金额', width: 120, align: 'right' as const },
  { prop: 'type', label: '售后类型', width: 120, align: 'center' as const, slot: 'type' },
  { prop: 'status', label: '状态', width: 110, align: 'center' as const, slot: 'status' },
  { prop: 'createTime', label: '申请时间', width: 170 },
]

const actions = [
  { label: '新建售后订单', type: 'primary' as const, onClick: () => router.push('/marketing/cashier-after-sales-create') },
]

const tableData = ref<CashierAfterSalesItem[]>([
  { orderNo: 'SH20260724001', salesOrderNo: 'XS20260720001', shopName: '洋湖水街-瑞幸咖啡', customerName: '林小红', phone: '13900139001', goodsName: '夏季新款连衣裙', quantity: 1, refundAmount: '399.00', type: '退货退款', status: '待审核', createTime: '2026-07-24 10:30:15' },
  { orderNo: 'SH20260724002', salesOrderNo: 'XS20260719002', shopName: '洋湖水街-麦当劳', customerName: '陈志强', phone: '13900139002', goodsName: '男士休闲T恤', quantity: 1, refundAmount: '199.00', type: '仅退款', status: '已审核', createTime: '2026-07-24 09:25:30' },
  { orderNo: 'SH20260723003', salesOrderNo: 'XS20260718003', shopName: '洋湖水街-罗森', customerName: '黄丽萍', phone: '13900139003', goodsName: '夏季防晒衣', quantity: 1, refundAmount: '299.00', type: '换货', status: '已完成', createTime: '2026-07-23 14:45:22' },
  { orderNo: 'SH20260722004', salesOrderNo: 'XS20260717004', shopName: '天心阁古玩城-永和大王', customerName: '王晓明', phone: '13900139004', goodsName: '食品礼盒', quantity: 2, refundAmount: '258.00', type: '退货退款', status: '待审核', createTime: '2026-07-22 11:30:18' },
  { orderNo: 'SH20260721005', salesOrderNo: 'XS20260716005', shopName: '洋湖水街-瑞幸咖啡', customerName: '赵敏', phone: '13900139005', goodsName: '化妆品套装', quantity: 1, refundAmount: '599.00', type: '仅退款', status: '已完成', createTime: '2026-07-21 16:20:33' },
])

const activeTab = ref('all')
const filteredData = computed(() => {
  if (activeTab.value === 'all') return tableData.value
  return tableData.value.filter(i => i.status === activeTab.value)
})

function onTabChange(name: any) {
  activeTab.value = name
}

function getTypeTag(type: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (type === '退货退款') return 'danger'
  if (type === '仅退款') return 'warning'
  return 'primary'
}

function getStatusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (status === '已完成') return 'success'
  if (status === '已审核') return 'warning'
  return 'info'
}

const detailVisible = ref(false)
const currentItem = ref<CashierAfterSalesItem | null>(null)

function handleView(row: CashierAfterSalesItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleAudit(row: CashierAfterSalesItem) {
  ElMessageBox.confirm(`确认审核通过售后单【${row.orderNo}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      const index = tableData.value.findIndex(i => i.orderNo === row.orderNo)
      if (index !== -1) {
        tableData.value[index].status = '已审核'
        ElMessage.success('审核通过')
      }
      detailVisible.value = false
    })
    .catch(() => {})
}

function handleComplete(row: CashierAfterSalesItem) {
  ElMessageBox.confirm(`确认完成售后单【${row.orderNo}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      const index = tableData.value.findIndex(i => i.orderNo === row.orderNo)
      if (index !== -1) {
        tableData.value[index].status = '已完成'
        ElMessage.success('已完成')
      }
      detailVisible.value = false
    })
    .catch(() => {})
}
</script>
