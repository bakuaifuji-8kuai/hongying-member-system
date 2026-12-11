<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :actions="actions"
    :data="tableData"
    show-index
    show-action
    :action-width="200"
  >
    <template #type="{ row }">
      <el-tag :type="typeTagType(row.type)" size="small">{{ row.type }}</el-tag>
    </template>
    <template #status="{ row }">
      <el-tag :type="statusTagType(row.status)" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
      <el-button v-if="row.status === '待处理'" type="success" link size="small" @click="handleProcess(row as any)">处理</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="售后单详情" width="640px">
    <el-descriptions :column="2" border>
      <el-descriptions-item label="订单号">{{ currentRow?.orderNo }}</el-descriptions-item>
      <el-descriptions-item label="商品名称">{{ currentRow?.goodsName }}</el-descriptions-item>
      <el-descriptions-item label="售后类型">{{ currentRow?.type }}</el-descriptions-item>
      <el-descriptions-item label="金额(元)">{{ currentRow?.amount }}</el-descriptions-item>
      <el-descriptions-item label="状态">{{ currentRow?.status }}</el-descriptions-item>
      <el-descriptions-item label="时间">{{ currentRow?.time }}</el-descriptions-item>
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
  { prop: 'orderNo', label: '订单号', type: 'input' as const },
  { prop: 'goodsName', label: '商品名称', type: 'input' as const },
  { prop: 'type', label: '售后类型', type: 'select' as const, options: [{ label: '退货', value: '退货' }, { label: '换货', value: '换货' }, { label: '退款', value: '退款' }, { label: '维修', value: '维修' }] },
  { prop: 'status', label: '状态', type: 'select' as const, options: [{ label: '待处理', value: '待处理' }, { label: '处理中', value: '处理中' }, { label: '已完成', value: '已完成' }, { label: '已取消', value: '已取消' }] },
]

const columns = [
  { prop: 'orderNo', label: '订单号', width: 180 },
  { prop: 'goodsName', label: '商品名称', minWidth: 200 },
  { prop: 'type', label: '售后类型', width: 120, align: 'center' as const, slot: 'type' },
  { prop: 'amount', label: '金额(元)', width: 130, align: 'right' as const },
  { prop: 'status', label: '状态', width: 110, align: 'center' as const, slot: 'status' },
  { prop: 'time', label: '时间', width: 170 },
]

const actions = [
  { label: '新增售后单', type: 'primary' as const, onClick: () => ElMessage.info('请从订单详情中发起售后') },
  { label: '导出', type: 'success' as const, onClick: () => ElMessage.success('正在导出售后单数据') },
]

interface AfterSalesOrderItem {
  orderNo: string
  goodsName: string
  type: string
  amount: number
  status: string
  time: string
}

const tableData = ref<AfterSalesOrderItem[]>([
  { orderNo: 'SH202607240001', goodsName: '雅诗兰黛小棕瓶精华50ml', type: '退货', amount: 699, status: '待处理', time: '2026-07-24 10:30:15' },
  { orderNo: 'SH202607240002', goodsName: 'SK-II神仙水230ml', type: '退款', amount: 1299, status: '处理中', time: '2026-07-24 09:25:30' },
  { orderNo: 'SH202607230001', goodsName: '兰蔻小黑瓶精华75ml', type: '换货', amount: 799, status: '已完成', time: '2026-07-23 16:40:00' },
  { orderNo: 'SH202607220001', goodsName: '迪奥口红999', type: '退货', amount: 288, status: '已取消', time: '2026-07-22 14:30:22' },
])

const detailVisible = ref(false)
const currentRow = ref<AfterSalesOrderItem>()

function typeTagType(type: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  const types: Record<string, 'primary' | 'success' | 'info' | 'warning' | 'danger'> = {
    '退货': 'danger',
    '换货': 'warning',
    '退款': 'primary',
    '维修': 'info',
  }
  return types[type] || 'info'
}

function statusTagType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (status === '待处理') return 'danger'
  if (status === '处理中') return 'warning'
  if (status === '已完成') return 'success'
  return 'info'
}

function handleView(row: AfterSalesOrderItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleProcess(row: AfterSalesOrderItem) {
  ElMessageBox.prompt('请输入处理备注', '处理售后单', {
    inputPlaceholder: '请输入处理备注',
    confirmButtonText: '确认处理',
    cancelButtonText: '取消',
  })
    .then(() => {
      row.status = '处理中'
      ElMessage.success('已开始处理')
    })
    .catch(() => {})
}
</script>