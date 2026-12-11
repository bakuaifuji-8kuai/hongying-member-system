<template>
  <BaseListPage
    ref="listRef"
    :filters="filters"
    :columns="columns"
    :fetch-data="fetchData"
    show-index
    show-action
    :action-width="100"
  >
    <template #action-bar>
      <el-button type="primary" @click="handleAdd">
        <el-icon><component :is="'Edit'" /></el-icon>手动登记退款冲销
      </el-button>
      <el-button type="success" @click="handleExport">
        <el-icon><component :is="'Download'" /></el-icon>导出
      </el-button>
    </template>
    <template #status="{ row }">
      <el-tag
        :type="row.status === '已完成' ? 'success' : row.status === '处理中' ? 'primary' : 'warning'"
        size="small"
      >
        {{ row.status }}
      </el-tag>
    </template>
    <template #triggerRefundFlow="{ row }">
      <el-tag :type="row.triggerRefundFlow ? 'danger' : 'info'" size="small">
        {{ row.triggerRefundFlow ? '是' : '否' }}
      </el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleDetail(row)">详情</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="addVisible" title="手动登记退款冲销" width="500px">
    <el-form :model="addForm" label-width="100px">
      <el-form-item label="订单号">
        <el-input v-model="addForm.orderNo" placeholder="请输入订单号" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="addVisible = false">取消</el-button>
      <el-button type="primary" @click="handleAddSubmit">确定</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="detailVisible" title="冲销详情" width="800px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="冲销号">{{ currentItem.reverseNo }}</el-descriptions-item>
      <el-descriptions-item label="订单号">{{ currentItem.orderNo }}</el-descriptions-item>
      <el-descriptions-item label="业务类型">{{ currentItem.bizType }}</el-descriptions-item>
      <el-descriptions-item label="主体">{{ currentItem.entityName }}</el-descriptions-item>
      <el-descriptions-item label="会员姓名">{{ currentItem.memberName }}</el-descriptions-item>
      <el-descriptions-item label="会员手机">{{ currentItem.memberPhone }}</el-descriptions-item>
      <el-descriptions-item label="原金额">{{ currentItem.originalAmount }}</el-descriptions-item>
      <el-descriptions-item label="冲销金额">{{ currentItem.reverseAmount }}</el-descriptions-item>
      <el-descriptions-item label="退回积分">{{ currentItem.returnPoints }}</el-descriptions-item>
      <el-descriptions-item label="冲抵成本">{{ currentItem.reverseCost }}</el-descriptions-item>
      <el-descriptions-item label="状态">{{ currentItem.status }}</el-descriptions-item>
      <el-descriptions-item label="触发资金退回">{{ currentItem.triggerRefundFlow ? '是' : '否' }}</el-descriptions-item>
      <el-descriptions-item label="退回流水号">{{ currentItem.refundSettleNo || '—' }}</el-descriptions-item>
      <el-descriptions-item label="操作人">{{ currentItem.operator }}</el-descriptions-item>
      <el-descriptions-item label="创建时间" :span="2">{{ currentItem.createdAt }}</el-descriptions-item>
    </el-descriptions>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'
import api from '@/utils/api'

const listRef = ref()
const addVisible = ref(false)
const detailVisible = ref(false)
const currentItem = ref<any>(null)

const addForm = reactive({
  orderNo: '',
})

const filters = [
  { prop: 'reverseNo', label: '冲销号', type: 'input' as const },
  { prop: 'orderNo', label: '订单号', type: 'input' as const },
  { prop: 'bizType', label: '业务类型', type: 'select' as const, options: [] },
  { prop: 'entityName', label: '主体', type: 'input' as const },
  { prop: 'status', label: '状态', type: 'select' as const, options: [] },
  { prop: 'createdAt', label: '时间', type: 'daterange' as const },
]

const columns = [
  { prop: 'reverseNo', label: '冲销号', width: 200 },
  { prop: 'orderNo', label: '订单号', width: 200 },
  { prop: 'bizType', label: '业务类型', width: 130 },
  { prop: 'entityName', label: '主体', minWidth: 140 },
  { prop: 'memberName', label: '会员姓名', width: 100 },
  { prop: 'memberPhone', label: '会员手机', width: 130 },
  { prop: 'originalAmount', label: '原金额', width: 120, align: 'right' as const },
  { prop: 'reverseAmount', label: '冲销金额', width: 120, align: 'right' as const },
  { prop: 'returnPoints', label: '退回积分', width: 110, align: 'right' as const },
  { prop: 'reverseCost', label: '冲抵成本', width: 110, align: 'right' as const },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
  { prop: 'triggerRefundFlow', label: '触发资金退回', width: 120, align: 'center' as const, slot: 'triggerRefundFlow' },
  { prop: 'refundSettleNo', label: '退回流水', width: 180 },
  { prop: 'operator', label: '操作人', width: 100 },
  { prop: 'createdAt', label: '创建时间', width: 170 },
]

async function fetchData(params: any): Promise<{ list: any[]; total: number }> {
  const query: Record<string, string> = {
    page: String(params.page || 1),
    pageSize: String(params.pageSize || 20),
  }
  if (params.reverseNo) query.reverseNo = params.reverseNo
  if (params.orderNo) query.orderNo = params.orderNo
  if (params.bizType) query.bizType = params.bizType
  if (params.entityName) query.entityName = params.entityName
  if (params.status) query.status = params.status
  if (params.createdAt && params.createdAt.length === 2) {
    query.startDate = params.createdAt[0]
    query.endDate = params.createdAt[1]
  }
  const qs = new URLSearchParams(query).toString()
  const data = await api.get<{ list: any[]; total: number }>(`/v1/settlement/refund-reverse?${qs}`)
  return {
    list: (data.list || []).map((item: any) => ({
      reverseNo: item.reverseNo || '',
      orderNo: item.orderNo || '',
      bizType: item.bizType || '',
      entityName: item.entityName || '',
      memberName: item.memberName || '',
      memberPhone: item.memberPhone || '',
      originalAmount: item.originalAmount || '¥0.00',
      reverseAmount: item.reverseAmount || '¥0.00',
      returnPoints: item.returnPoints || 0,
      reverseCost: item.reverseCost || '¥0.00',
      status: item.status || '',
      triggerRefundFlow: item.triggerRefundFlow === true || item.triggerRefundFlow === 'true',
      refundSettleNo: item.refundSettleNo || '',
      operator: item.operator || '',
      createdAt: item.createdAt || '',
    })),
    total: data.total || 0,
  }
}

function handleAdd() {
  addForm.orderNo = ''
  addVisible.value = true
}

function handleAddSubmit() {
  ElMessage.success('登记成功')
  addVisible.value = false
  listRef.value?.loadData()
}

function handleDetail(row: any) {
  currentItem.value = row
  detailVisible.value = true
}

function handleExport() {
  ElMessage.success('导出成功')
}
</script>
