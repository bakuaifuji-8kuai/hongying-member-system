<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :actions="actions"
    :data="tableData"
    show-index
    show-action
    :action-width="150"
  >
    <template #type="{ row }">
      <el-tag :type="typeTagType(row.type)" size="small">{{ row.type }}</el-tag>
    </template>
    <template #status="{ row }">
      <el-tag :type="row.status === '已处理' ? 'success' : row.status === '处理中' ? 'warning' : 'danger'" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
      <el-button v-if="row.status !== '已处理'" type="success" link size="small" @click="handleProcess(row as any)">处理</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="预警详情" width="640px">
    <el-descriptions :column="2" border>
      <el-descriptions-item label="预警类型">{{ currentRow?.type }}</el-descriptions-item>
      <el-descriptions-item label="预警时间">{{ currentRow?.warningTime }}</el-descriptions-item>
      <el-descriptions-item label="预警内容" :span="2">{{ currentRow?.content }}</el-descriptions-item>
      <el-descriptions-item label="处理状态">{{ currentRow?.status }}</el-descriptions-item>
      <el-descriptions-item label="处理人">{{ currentRow?.handler || '-' }}</el-descriptions-item>
      <el-descriptions-item label="处理时间">{{ currentRow?.processTime || '-' }}</el-descriptions-item>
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
  { prop: 'type', label: '预警类型', type: 'select' as const, options: [{ label: '积分预警', value: '积分预警' }, { label: '订单预警', value: '订单预警' }, { label: '优惠券预警', value: '优惠券预警' }, { label: '库存不足预警', value: '库存不足预警' }, { label: '积分即将过期预警', value: '积分即将过期预警' }, { label: '大额消费预警', value: '大额消费预警' }, { label: '会员流失预警', value: '会员流失预警' }] },
  { prop: 'status', label: '处理状态', type: 'select' as const, options: [{ label: '待处理', value: '待处理' }, { label: '已处理', value: '已处理' }] },
  { prop: 'date', label: '预警时间', type: 'daterange' as const },
]

const columns = [
  { prop: 'type', label: '预警类型', width: 140, align: 'center' as const, slot: 'type' },
  { prop: 'content', label: '预警内容', minWidth: 350, showOverflowTooltip: true },
  { prop: 'status', label: '处理状态', width: 110, align: 'center' as const, slot: 'status' },
  { prop: 'warningTime', label: '预警时间', width: 170 },
]

const actions = [
  { label: '导出', type: 'success' as const, onClick: () => ElMessage.success('正在导出预警记录') },
]

interface WarningRecordItem {
  type: string
  content: string
  status: string
  warningTime: string
  handler?: string
  processTime?: string
}

const tableData = ref<WarningRecordItem[]>([
  { type: '库存不足预警', content: '商品「星巴克咖啡兑换券」库存已低于预警阈值，当前库存：35，预警阈值：50', status: '待处理', warningTime: '2026-07-24 10:30:15' },
  { type: '大额消费预警', content: '会员「张女士」消费金额5888元，触发大额消费预警', status: '处理中', warningTime: '2026-07-24 09:25:30', handler: '林小红' },
  { type: '积分即将过期预警', content: '会员「李先生」有15800积分将在30天后过期', status: '已处理', warningTime: '2026-07-23 16:40:00', handler: '陈志强', processTime: '2026-07-23 17:30:00' },
  { type: '会员流失预警', content: '会员「王先生」已超过90天未消费', status: '待处理', warningTime: '2026-07-22 14:30:22' },
])

const detailVisible = ref(false)
const currentRow = ref<WarningRecordItem>()

function typeTagType(type: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (type.includes('库存')) return 'danger'
  if (type.includes('积分')) return 'warning'
  if (type.includes('消费')) return 'success'
  return 'info'
}

function handleView(row: WarningRecordItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleProcess(row: WarningRecordItem) {
  ElMessageBox.prompt('请输入处理备注', '处理预警', {
    inputPlaceholder: '请输入处理备注',
    confirmButtonText: '确认处理',
    cancelButtonText: '取消',
  })
    .then(() => {
      row.status = '已处理'
      row.handler = '当前用户'
      row.processTime = new Date().toLocaleString('zh-CN')
      ElMessage.success('处理成功')
    })
    .catch(() => {})
}
</script>