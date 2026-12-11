<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :data="tableData"
    show-index
    show-action
    :action-width="160"
  >
    <template #status="{ row }">
      <el-tag :type="statusTagType(row.status)">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button v-if="row.status === '待发货'" type="warning" link size="small" @click="handleShip(row)">发货</el-button>
      <el-button v-if="row.status === '已兑换'" type="info" link size="small" @click="handleRefund(row)">撤销</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="兑换详情" width="600px">
    <el-descriptions :column="2" border>
      <el-descriptions-item label="兑换单号">{{ currentRow?.orderNo }}</el-descriptions-item>
      <el-descriptions-item label="兑换时间">{{ currentRow?.exchangeTime }}</el-descriptions-item>
      <el-descriptions-item label="会员卡号">{{ currentRow?.cardNo }}</el-descriptions-item>
      <el-descriptions-item label="会员姓名">{{ currentRow?.name }}</el-descriptions-item>
      <el-descriptions-item label="兑换商品">{{ currentRow?.product }}</el-descriptions-item>
      <el-descriptions-item label="兑换数量">{{ currentRow?.count }}</el-descriptions-item>
      <el-descriptions-item label="消耗积分">{{ currentRow?.costIntegral }}</el-descriptions-item>
      <el-descriptions-item label="兑换状态">
        <el-tag :type="currentRow ? statusTagType(currentRow.status) : undefined">{{ currentRow?.status }}</el-tag>
      </el-descriptions-item>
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
  { prop: 'dateRange', label: '兑换时间', type: 'daterange' as const },
  { prop: 'cardNo', label: '会员卡号', type: 'input' as const },
  { prop: 'phone', label: '手机号', type: 'input' as const },
  { prop: 'status', label: '兑换状态', type: 'select' as const, options: [
    { label: '待发货', value: '待发货' },
    { label: '已兑换', value: '已兑换' },
    { label: '已撤销', value: '已撤销' },
    { label: '处理中', value: '处理中' },
  ] },
]

const columns = [
  { prop: 'orderNo', label: '兑换单号', width: 160 },
  { prop: 'cardNo', label: '会员卡号', width: 120 },
  { prop: 'name', label: '会员姓名', width: 100 },
  { prop: 'product', label: '兑换商品', minWidth: 180 },
  { prop: 'costIntegral', label: '消耗积分', width: 120, align: 'center' as const },
  { prop: 'count', label: '兑换数量', width: 100, align: 'center' as const },
  { prop: 'status', label: '兑换状态', width: 100, align: 'center' as const, slot: 'status' },
  { prop: 'exchangeTime', label: '兑换时间', width: 170 },
]

interface ExchangeItem {
  orderNo: string
  cardNo: string
  name: string
  product: string
  costIntegral: string
  count: number
  status: string
  exchangeTime: string
}

const tableData = ref<ExchangeItem[]>([
  { orderNo: 'EX20260723001', cardNo: 'TH00010', name: '冯刚', product: '泓盈定制雨伞', costIntegral: '800', count: 1, status: '已兑换', exchangeTime: '2026-07-23 14:25:30' },
  { orderNo: 'EX20260723002', cardNo: 'TH00001', name: '林小红', product: '20元百货券', costIntegral: '200', count: 2, status: '已兑换', exchangeTime: '2026-07-23 11:18:45' },
  { orderNo: 'EX20260722001', cardNo: 'TH00007', name: '吴美玲', product: '50元餐饮券', costIntegral: '500', count: 1, status: '已兑换', exchangeTime: '2026-07-22 16:30:22' },
  { orderNo: 'EX20260722002', cardNo: 'TH00005', name: '赵敏', product: '星巴克咖啡券', costIntegral: '350', count: 1, status: '待发货', exchangeTime: '2026-07-22 14:25:18' },
  { orderNo: 'EX20260721001', cardNo: 'TH00006', name: '周建华', product: '保温杯', costIntegral: '600', count: 1, status: '已兑换', exchangeTime: '2026-07-21 18:45:18' },
  { orderNo: 'EX20260721002', cardNo: 'TH00009', name: '孙丽', product: '30元超市券', costIntegral: '300', count: 1, status: '已兑换', exchangeTime: '2026-07-21 10:15:22' },
  { orderNo: 'EX20260720001', cardNo: 'TH00002', name: '陈志强', product: '电影票', costIntegral: '800', count: 2, status: '处理中', exchangeTime: '2026-07-20 15:50:45' },
  { orderNo: 'EX20260720002', cardNo: 'TH00003', name: '黄丽萍', product: '洗护套装', costIntegral: '1200', count: 1, status: '待发货', exchangeTime: '2026-07-20 09:30:12' },
  { orderNo: 'EX20260719001', cardNo: 'TH00004', name: '王晓明', product: '10元优惠券', costIntegral: '100', count: 1, status: '已撤销', exchangeTime: '2026-07-19 13:20:33' },
  { orderNo: 'EX20260719002', cardNo: 'TH00008', name: '郑文斌', product: '充电宝', costIntegral: '1500', count: 1, status: '已兑换', exchangeTime: '2026-07-19 11:30:22' },
])

const detailVisible = ref(false)
const currentRow = ref<ExchangeItem>()

function statusTagType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' | undefined {
  const map: Record<string, 'primary' | 'success' | 'info' | 'warning' | 'danger'> = { '已兑换': 'success', '待发货': 'warning', '处理中': 'primary', '已撤销': 'info' }
  return map[status]
}

function handleView(row: ExchangeItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleShip(row: ExchangeItem) {
  ElMessageBox.confirm(`确认发货【${row.orderNo}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = '已兑换'
      ElMessage.success('发货成功')
    })
    .catch(() => {})
}

function handleRefund(row: ExchangeItem) {
  ElMessageBox.confirm(`确认撤销兑换【${row.orderNo}】吗？积分将返还给会员`, '撤销确认', { type: 'warning' })
    .then(() => {
      row.status = '已撤销'
      ElMessage.success('已撤销，积分已返还')
    })
    .catch(() => {})
}
</script>
