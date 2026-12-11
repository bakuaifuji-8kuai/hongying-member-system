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
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="维护记录详情" width="640px">
    <el-descriptions :column="2" border>
      <el-descriptions-item label="会员名称">{{ currentRow?.customerName }}</el-descriptions-item>
      <el-descriptions-item label="维护类型">{{ currentRow?.type }}</el-descriptions-item>
      <el-descriptions-item label="维护内容" :span="2">{{ currentRow?.content }}</el-descriptions-item>
      <el-descriptions-item label="维护人员">{{ currentRow?.maintainer }}</el-descriptions-item>
      <el-descriptions-item label="维护时间">{{ currentRow?.maintainTime }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = [
  { prop: 'customerName', label: '会员名称', type: 'input' as const },
  { prop: 'type', label: '维护类型', type: 'select' as const, options: [{ label: '电话回访', value: '电话回访' }, { label: '短信关怀', value: '短信关怀' }, { label: '生日祝福', value: '生日祝福' }, { label: '上门拜访', value: '上门拜访' }, { label: '节日关怀', value: '节日关怀' }] },
  { prop: 'date', label: '日期', type: 'date' as const },
]

const columns = [
  { prop: 'customerName', label: '会员名称', width: 140 },
  { prop: 'type', label: '维护类型', width: 120, align: 'center' as const, slot: 'type' },
  { prop: 'content', label: '维护内容', minWidth: 350, showOverflowTooltip: true },
  { prop: 'maintainer', label: '维护人员', width: 120 },
  { prop: 'maintainTime', label: '维护时间', width: 170 },
]

const actions = [
  { label: '新增维护记录', type: 'primary' as const, onClick: () => ElMessage.info('请在会员详情中添加维护记录') },
  { label: '导出', type: 'success' as const, onClick: () => ElMessage.success('正在导出维护记录') },
]

interface MaintainRecordItem {
  customerName: string
  type: string
  content: string
  maintainer: string
  maintainTime: string
}

const tableData = ref<MaintainRecordItem[]>([
  { customerName: '张女士', type: '生日祝福', content: '发送生日祝福短信，赠送生日专属优惠券', maintainer: '林小红', maintainTime: '2026-07-20 10:25:30' },
  { customerName: '李先生', type: '电话回访', content: '回访会员近期消费体验，了解需求', maintainer: '陈志强', maintainTime: '2026-07-19 14:30:45' },
  { customerName: '王女士', type: '节日关怀', content: '端午节关怀短信，赠送粽子礼盒', maintainer: '林小红', maintainTime: '2026-07-18 11:20:22' },
  { customerName: '赵先生', type: '上门拜访', content: '拜访会员，了解近期消费情况', maintainer: '黄丽萍', maintainTime: '2026-07-15 16:40:00' },
])

const detailVisible = ref(false)
const currentRow = ref<MaintainRecordItem>()

function typeTagType(type: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  const types: Record<string, 'primary' | 'success' | 'info' | 'warning' | 'danger'> = {
    '电话回访': 'success',
    '短信关怀': 'primary',
    '生日祝福': 'warning',
    '上门拜访': 'danger',
    '节日关怀': 'info',
  }
  return types[type] || 'info'
}

function handleView(row: MaintainRecordItem) {
  currentRow.value = row
  detailVisible.value = true
}
</script>