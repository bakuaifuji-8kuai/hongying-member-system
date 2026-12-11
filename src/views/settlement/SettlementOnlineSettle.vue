<template>
  <BaseListPage
    ref="listRef"
    :filters="filters"
    :columns="columns"
    :fetch-data="fetchData"
    show-index
    show-action
    :action-width="180"
  >
    <template #action-bar>
      <el-button type="primary" @click="handleTrigger">
        <el-icon><component :is="'Money'" /></el-icon>发起线上自动收付款
      </el-button>
      <el-button type="success" @click="handleExport">
        <el-icon><component :is="'Download'" /></el-icon>导出
      </el-button>
    </template>
    <template #accountTransfer="{ row }">
      <div style="display: flex; align-items: center; gap: 8px; font-size: 12px;">
        <span>{{ row.fromAccount }}</span>
        <el-icon color="#409eff"><component :is="'ArrowRight'" /></el-icon>
        <span>{{ row.toAccount }}</span>
      </div>
    </template>
    <template #status="{ row }">
      <el-tag
        :type="row.status === '成功' ? 'success' : row.status === '失败' ? 'danger' : 'warning'"
        size="small"
      >
        {{ row.status }}
      </el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleDetail(row)">查看结算订单</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="triggerVisible" title="发起线上自动收付款" width="600px">
    <el-form :model="triggerForm" label-width="140px">
      <el-form-item label="关联清算单">
        <el-select v-model="triggerForm.relatedLedgerNo" placeholder="请选择已确认清算单" style="width: 100%">
          <el-option label="LG20250101001" value="LG20250101001" />
          <el-option label="LG20250101002" value="LG20250101002" />
        </el-select>
      </el-form-item>
      <el-form-item label="关联单据号">
        <el-input v-model="triggerForm.relatedBillNo" placeholder="请输入关联单据号" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="triggerVisible = false">取消</el-button>
      <el-button type="primary" @click="handleTriggerSubmit">确定发起</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="detailVisible" title="线上结算订单详情" width="800px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="结算单号">{{ currentItem.paySettleNo }}</el-descriptions-item>
      <el-descriptions-item label="支付通道">{{ currentItem.payChannel }}</el-descriptions-item>
      <el-descriptions-item label="关联单据">{{ currentItem.relatedBillNo }}</el-descriptions-item>
      <el-descriptions-item label="关联台账">{{ currentItem.relatedLedgerNo }}</el-descriptions-item>
      <el-descriptions-item label="金额">{{ currentItem.amount }}</el-descriptions-item>
      <el-descriptions-item label="状态">{{ currentItem.status }}</el-descriptions-item>
      <el-descriptions-item label="通道订单号" :span="2">{{ currentItem.channelOrderNo }}</el-descriptions-item>
      <el-descriptions-item label="通道凭证" :span="2">
        <a v-if="currentItem.channelVoucher" :href="currentItem.channelVoucher" target="_blank">查看凭证</a>
        <span v-else>—</span>
      </el-descriptions-item>
      <el-descriptions-item label="通道返回时间">{{ currentItem.channelReturnTime }}</el-descriptions-item>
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
const triggerVisible = ref(false)
const detailVisible = ref(false)
const currentItem = ref<any>(null)

const triggerForm = reactive({
  relatedLedgerNo: '',
  relatedBillNo: '',
})

const filters = [
  { prop: 'paySettleNo', label: '结算单号', type: 'input' as const },
  { prop: 'payChannel', label: '支付通道', type: 'select' as const, options: [] },
  { prop: 'relatedBillNo', label: '关联单据', type: 'input' as const },
  { prop: 'relatedLedgerNo', label: '关联台账', type: 'input' as const },
  { prop: 'status', label: '状态', type: 'select' as const, options: [
    { label: '待触发清算', value: '待触发清算' },
    { label: '成功', value: '成功' },
    { label: '失败', value: '失败' },
  ] },
]

const columns = [
  { prop: 'paySettleNo', label: '结算单号', width: 200 },
  { prop: 'payChannel', label: '支付通道', width: 140 },
  { prop: 'relatedBillNo', label: '关联单据', width: 180 },
  { prop: 'relatedLedgerNo', label: '关联台账', width: 180 },
  { prop: 'accountTransfer', label: '账户流转', minWidth: 260, slot: 'accountTransfer' },
  { prop: 'amount', label: '金额', width: 130, align: 'right' as const },
  { prop: 'status', label: '状态', width: 110, align: 'center' as const, slot: 'status' },
  { prop: 'channelOrderNo', label: '通道订单号', width: 200 },
  { prop: 'channelVoucher', label: '通道凭证', width: 120, align: 'center' as const },
  { prop: 'channelReturnTime', label: '通道返回', width: 170 },
  { prop: 'operator', label: '操作人', width: 100 },
  { prop: 'createdAt', label: '创建时间', width: 170 },
]

async function fetchData(params: any): Promise<{ list: any[]; total: number }> {
  const query: Record<string, string> = {
    page: String(params.page || 1),
    pageSize: String(params.pageSize || 20),
  }
  if (params.paySettleNo) query.paySettleNo = params.paySettleNo
  if (params.payChannel) query.payChannel = params.payChannel
  if (params.relatedBillNo) query.relatedBillNo = params.relatedBillNo
  if (params.relatedLedgerNo) query.relatedLedgerNo = params.relatedLedgerNo
  if (params.status) query.status = params.status
  const qs = new URLSearchParams(query).toString()
  const data = await api.get<{ list: any[]; total: number }>(`/v1/settlement/online-settle?${qs}`)
  return {
    list: (data.list || []).map((item: any) => ({
      paySettleNo: item.paySettleNo || '',
      payChannel: item.payChannel || '',
      relatedBillNo: item.relatedBillNo || '',
      relatedLedgerNo: item.relatedLedgerNo || '',
      fromAccount: item.fromAccount || '',
      toAccount: item.toAccount || '',
      amount: item.amount || '¥0.00',
      status: item.status || '',
      channelOrderNo: item.channelOrderNo || '',
      channelVoucher: item.channelVoucher || '',
      channelReturnTime: item.channelReturnTime || '',
      operator: item.operator || '',
      createdAt: item.createdAt || '',
    })),
    total: data.total || 0,
  }
}

function handleTrigger() {
  triggerForm.relatedLedgerNo = ''
  triggerForm.relatedBillNo = ''
  triggerVisible.value = true
}

function handleTriggerSubmit() {
  ElMessage.success('发起成功')
  triggerVisible.value = false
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
