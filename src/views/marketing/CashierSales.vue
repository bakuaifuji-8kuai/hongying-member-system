<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :actions="actions"
    :tabs="tabs"
    :data="filteredData"
    show-index
    show-action
    :action-width="180"
    @tab-change="onTabChange"
  >
    <template #payType="{ row }">
      <el-tag type="info" size="small">{{ row.payType }}</el-tag>
    </template>
    <template #status="{ row }">
      <el-tag :type="getStatusType(row.status)" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
      <el-button v-if="row.status === '已支付'" type="warning" link size="small" @click="handleRefund(row as any)">退款</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="订单详情" width="720px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="订单号">{{ currentItem.orderNo }}</el-descriptions-item>
      <el-descriptions-item label="状态">
        <el-tag :type="getStatusType(currentItem.status)" size="small">{{ currentItem.status }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="商品名称">{{ currentItem.goodsName }}</el-descriptions-item>
      <el-descriptions-item label="数量">{{ currentItem.quantity }}件</el-descriptions-item>
      <el-descriptions-item label="订单金额">{{ currentItem.amount }}元</el-descriptions-item>
      <el-descriptions-item label="支付方式">
        <el-tag type="info" size="small">{{ currentItem.payType }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="收银员">{{ currentItem.cashier }}</el-descriptions-item>
      <el-descriptions-item label="店铺">{{ currentItem.shop }}</el-descriptions-item>
      <el-descriptions-item label="支付时间" :span="2">{{ currentItem.payTime }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
      <el-button v-if="currentItem?.status === '已支付'" type="warning" @click="handleRefund(currentItem)">退款</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const router = useRouter()

interface CashierSalesItem {
  orderNo: string
  goodsName: string
  quantity: number
  amount: string
  payType: string
  status: string
  payTime: string
  cashier: string
  shop: string
}

const filters = [
  { prop: 'orderNo', label: '订单号', type: 'input' as const },
  { prop: 'goodsName', label: '商品名称', type: 'input' as const },
  { prop: 'cashier', label: '收银员', type: 'input' as const },
  { prop: 'shop', label: '店铺', type: 'select' as const, options: [
    { label: '瑞幸咖啡一楼收银台', value: '瑞幸咖啡一楼收银台' },
    { label: '瑞幸咖啡二楼收银台', value: '瑞幸咖啡二楼收银台' },
    { label: '麦当劳收银台', value: '麦当劳收银台' },
    { label: '罗森一楼收银台', value: '罗森一楼收银台' },
    { label: '龙城超市收银台', value: '龙城超市收银台' },
  ]},
  { prop: 'payType', label: '支付方式', type: 'select' as const, options: [
    { label: '微信支付', value: '微信支付' },
    { label: '支付宝', value: '支付宝' },
    { label: '银行卡', value: '银行卡' },
    { label: '现金', value: '现金' },
    { label: '会员卡', value: '会员卡' },
  ]},
  { prop: 'dateRange', label: '支付时间', type: 'daterange' as const },
]

const tabs = [
  { name: 'all', label: '全部' },
  { name: '已支付', label: '已支付' },
  { name: '已退款', label: '已退款' },
]

const columns = [
  { prop: 'orderNo', label: '订单号', width: 180 },
  { prop: 'goodsName', label: '商品名称', minWidth: 180 },
  { prop: 'quantity', label: '数量', width: 80, align: 'center' as const },
  { prop: 'amount', label: '金额(元)', width: 120, align: 'right' as const },
  { prop: 'payType', label: '支付方式', width: 110, align: 'center' as const, slot: 'payType' },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
  { prop: 'payTime', label: '支付时间', width: 170 },
]

const actions = [
  { label: '新建订单', type: 'primary' as const, onClick: () => router.push('/marketing/cashier-sales-create') },
  { label: '导出', type: 'success' as const, onClick: () => ElMessage.success('正在导出销售订单数据') },
]

const tableData = ref<CashierSalesItem[]>([
  { orderNo: 'CS20260724001', goodsName: '夏季新款连衣裙', quantity: 1, amount: '328.00', payType: '微信支付', status: '已支付', payTime: '2026-07-24 10:25:30', cashier: '林小红', shop: '瑞幸咖啡一楼收银台' },
  { orderNo: 'CS20260724002', goodsName: '男士休闲T恤', quantity: 2, amount: '599.00', payType: '支付宝', status: '已支付', payTime: '2026-07-24 09:30:15', cashier: '陈志强', shop: '瑞幸咖啡一楼收银台' },
  { orderNo: 'CS20260724003', goodsName: '运动休闲鞋', quantity: 1, amount: '159.00', payType: '微信支付', status: '已支付', payTime: '2026-07-24 11:20:22', cashier: '黄丽萍', shop: '瑞幸咖啡二楼收银台' },
  { orderNo: 'CS20260723001', goodsName: '品牌羽绒服', quantity: 1, amount: '899.00', payType: '银行卡', status: '已退款', payTime: '2026-07-23 18:45:22', cashier: '王晓明', shop: '麦当劳收银台' },
  { orderNo: 'CS20260723002', goodsName: '儿童玩具套装', quantity: 1, amount: '268.00', payType: '会员卡', status: '已支付', payTime: '2026-07-23 14:30:18', cashier: '赵敏', shop: '麦当劳收银台' },
  { orderNo: 'CS20260722001', goodsName: '家居日用品', quantity: 3, amount: '188.00', payType: '微信支付', status: '已支付', payTime: '2026-07-22 16:20:08', cashier: '周建华', shop: '罗森一楼收银台' },
  { orderNo: 'CS20260722002', goodsName: '数码配件', quantity: 2, amount: '459.00', payType: '支付宝', status: '已支付', payTime: '2026-07-22 11:25:18', cashier: '吴美玲', shop: '罗森一楼收银台' },
  { orderNo: 'CS20260721001', goodsName: '食品饮料', quantity: 5, amount: '129.00', payType: '现金', status: '已支付', payTime: '2026-07-21 09:30:42', cashier: '郑文斌', shop: '龙城超市收银台' },
  { orderNo: 'CS20260720001', goodsName: '美容护肤品', quantity: 1, amount: '199.00', payType: '微信支付', status: '已支付', payTime: '2026-07-20 15:40:30', cashier: '林小红', shop: '瑞幸咖啡一楼收银台' },
  { orderNo: 'CS20260720002', goodsName: '运动器材', quantity: 1, amount: '329.00', payType: '支付宝', status: '已退款', payTime: '2026-07-20 10:25:18', cashier: '陈志强', shop: '瑞幸咖啡一楼收银台' },
])

const activeTab = ref('all')
const filteredData = computed(() => {
  if (activeTab.value === 'all') return tableData.value
  return tableData.value.filter(i => i.status === activeTab.value)
})

function onTabChange(name: any) {
  activeTab.value = name
}

function getStatusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (status === '已支付') return 'success'
  if (status === '已退款') return 'info'
  return 'warning'
}

const detailVisible = ref(false)
const currentItem = ref<CashierSalesItem | null>(null)

function handleView(row: CashierSalesItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleRefund(row: CashierSalesItem) {
  ElMessageBox.confirm(`确认退款订单【${row.orderNo}】吗?金额 ${row.amount} 元`, '提示', { type: 'warning' })
    .then(() => {
      const index = tableData.value.findIndex(i => i.orderNo === row.orderNo)
      if (index !== -1) {
        tableData.value[index].status = '已退款'
        ElMessage.success('退款成功')
      }
      detailVisible.value = false
    })
    .catch(() => {})
}
</script>
