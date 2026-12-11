<template>
  <div class="settlement-vouchers">
    <el-alert type="info" :closable="false" class="top-alert">
      <template #title>
        凭证绑定原始业务明细、线上结算记录/线下打款凭证，用于财务归档
      </template>
    </el-alert>

    <BaseListPage
      ref="listRef"
      :filters="filters"
      :columns="columns"
      :fetch-data="fetchData"
      show-index
      show-action
      :action-width="200"
    >
      <template #action-bar>
        <el-button type="primary" @click="handleGenerate">
          <el-icon><component :is="'Document'" /></el-icon>生成凭证
        </el-button>
        <el-button type="warning" @click="handlePreviewBatch">
          <el-icon><component :is="'View'" /></el-icon>预览
        </el-button>
        <el-button type="success" @click="handleDownloadZip">
          <el-icon><component :is="'Download'" /></el-icon>下载zip
        </el-button>
        <el-button @click="handleBatchPrint">
          <el-icon><component :is="'Printer'" /></el-icon>批量打印
        </el-button>
      </template>
      <template #status="{ row }">
        <el-tag
          :type="row.status === '可下载' ? 'success' : row.status === '待生成' ? 'warning' : 'info'"
          size="small"
        >
          {{ row.status }}
        </el-tag>
      </template>
      <template #attach="{ row }">
        <a v-if="row" href="javascript:;" style="color: #409eff;">查看</a>
        <span v-else>—</span>
      </template>
      <template #action="{ row }">
        <el-button type="primary" link size="small" @click="handlePreview(row)">预览</el-button>
        <el-button type="success" link size="small" @click="handleDownload(row)">下载</el-button>
        <el-button type="warning" link size="small" @click="handlePrint(row)">打印</el-button>
      </template>
    </BaseListPage>

    <el-dialog v-model="previewVisible" title="凭证预览" width="900px">
      <div class="pdf-preview">
        <el-empty description="PDF凭证预览区域" />
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'
import api from '@/utils/api'

const listRef = ref()
const previewVisible = ref(false)

const filters = [
  { prop: 'voucherNo', label: '凭证号', type: 'input' as const },
  { prop: 'voucherType', label: '类型', type: 'select' as const, options: [] },
  { prop: 'status', label: '状态', type: 'select' as const, options: [
    { label: '可下载', value: '可下载' },
    { label: '待生成', value: '待生成' },
    { label: '已归档', value: '已归档' },
  ] },
]

const columns = [
  { prop: 'voucherNo', label: '凭证号', width: 200 },
  { prop: 'voucherType', label: '类型', width: 120 },
  { prop: 'relatedBillNo', label: '关联单据', width: 180 },
  { prop: 'relatedLedgerNo', label: '关联台账', width: 180 },
  { prop: 'amount', label: '金额', width: 130, align: 'right' as const },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
  { prop: 'bizDetailAttach', label: '业务明细附件', width: 130, align: 'center' as const, slot: 'attach' },
  { prop: 'onlineSettleAttach', label: '线上结算附件', width: 130, align: 'center' as const, slot: 'attach' },
  { prop: 'offlineRemitAttach', label: '线下凭证附件', width: 130, align: 'center' as const, slot: 'attach' },
  { prop: 'createdAt', label: '创建时间', width: 170 },
]

async function fetchData(params: any): Promise<{ list: any[]; total: number }> {
  const query: Record<string, string> = {
    page: String(params.page || 1),
    pageSize: String(params.pageSize || 20),
  }
  if (params.voucherNo) query.voucherNo = params.voucherNo
  if (params.voucherType) query.voucherType = params.voucherType
  if (params.status) query.status = params.status
  const qs = new URLSearchParams(query).toString()
  const data = await api.get<{ list: any[]; total: number }>(`/v1/settlement/vouchers?${qs}`)
  return {
    list: (data.list || []).map((item: any) => ({
      voucherNo: item.voucherNo || '',
      voucherType: item.voucherType || '',
      relatedBillNo: item.relatedBillNo || '',
      relatedLedgerNo: item.relatedLedgerNo || '',
      amount: item.amount || '¥0.00',
      status: item.status || '',
      bizDetailAttach: item.bizDetailAttach || '',
      onlineSettleAttach: item.onlineSettleAttach || '',
      offlineRemitAttach: item.offlineRemitAttach || '',
      createdAt: item.createdAt || '',
    })),
    total: data.total || 0,
  }
}

function handleGenerate() {
  ElMessage.success('凭证生成任务已提交')
}

function handlePreview(_row?: any) {
  previewVisible.value = true
}

function handleDownloadZip() {
  ElMessage.success('打包下载成功')
}

function handleBatchPrint() {
  ElMessage.success('批量打印任务已提交')
}

function handleDownload(_row: any) {
  ElMessage.success('下载成功')
}

function handlePrint(_row: any) {
  ElMessage.success('打印任务已提交')
}
</script>

<style scoped lang="scss">
.top-alert {
  margin-bottom: 16px;
}
.pdf-preview {
  min-height: 500px;
  background: #f5f7fa;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
