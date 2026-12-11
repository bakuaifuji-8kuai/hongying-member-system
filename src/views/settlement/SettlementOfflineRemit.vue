<template>
  <BaseListPage
    ref="listRef"
    :filters="filters"
    :columns="columns"
    :fetch-data="fetchData"
    show-index
  >
    <template #action-bar>
      <el-button type="primary" @click="handleAdd">
        <el-icon><component :is="'Plus'" /></el-icon>登记线下打款
      </el-button>
      <el-button type="success" @click="handleExport">
        <el-icon><component :is="'Download'" /></el-icon>导出
      </el-button>
    </template>
    <template #fromAccountInfo="{ row }">
      <div>
        <div>{{ row.fromBank }}</div>
        <div style="font-size: 12px; color: #909399;">{{ row.fromAccount }}</div>
      </div>
    </template>
    <template #toAccountInfo="{ row }">
      <div>
        <div>{{ row.toBank }}</div>
        <div style="font-size: 12px; color: #909399;">{{ row.toAccount }}</div>
      </div>
    </template>
    <template #voucherFile="{ row }">
      <a v-if="row.voucherFile" :href="row.voucherFile" target="_blank">查看回单</a>
      <span v-else>—</span>
    </template>
  </BaseListPage>

  <el-dialog v-model="addVisible" title="登记线下打款" width="720px">
    <el-form :model="addForm" label-width="120px">
      <el-row :gutter="16">
        <el-col :span="12">
          <el-form-item label="关联台账">
            <el-select v-model="addForm.relatedLedgerNo" placeholder="请选择台账" style="width: 100%">
              <el-option label="LG20250101001" value="LG20250101001" />
              <el-option label="LG20250101002" value="LG20250101002" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="关联单据">
            <el-input v-model="addForm.relatedBillNo" placeholder="请输入" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="打款金额">
            <el-input v-model="addForm.remitAmount" placeholder="请输入金额" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="打款日期">
            <el-date-picker v-model="addForm.remitDate" type="date" value-format="YYYY-MM-DD" style="width: 100%" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="银行流水号">
            <el-input v-model="addForm.bankFlowNo" placeholder="请输入银行流水号" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-divider content-position="left">付款方</el-divider>
        </el-col>
        <el-col :span="12">
          <el-form-item label="开户银行">
            <el-input v-model="addForm.fromBank" placeholder="请输入开户银行" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="银行账号">
            <el-input v-model="addForm.fromAccount" placeholder="请输入银行账号" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-divider content-position="left">收款方</el-divider>
        </el-col>
        <el-col :span="12">
          <el-form-item label="开户银行">
            <el-input v-model="addForm.toBank" placeholder="请输入开户银行" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="银行账号">
            <el-input v-model="addForm.toAccount" placeholder="请输入银行账号" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="回单附件">
            <el-upload action="#" :auto-upload="false" :on-change="handleFileChange">
              <el-button type="primary">上传回单</el-button>
            </el-upload>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <template #footer>
      <el-button @click="addVisible = false">取消</el-button>
      <el-button type="primary" @click="handleAddSubmit">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'
import api from '@/utils/api'

const listRef = ref()
const addVisible = ref(false)

const addForm = reactive({
  relatedLedgerNo: '',
  relatedBillNo: '',
  remitAmount: '',
  remitDate: '',
  bankFlowNo: '',
  fromBank: '',
  fromAccount: '',
  toBank: '',
  toAccount: '',
  voucherFile: '',
})

const filters = [
  { prop: 'remitNo', label: '登记号', type: 'input' as const },
  { prop: 'relatedBillNo', label: '关联单据', type: 'input' as const },
  { prop: 'relatedLedgerNo', label: '关联台账', type: 'input' as const },
  { prop: 'remitDate', label: '打款日期', type: 'daterange' as const },
  { prop: 'operator', label: '操作人', type: 'input' as const },
]

const columns = [
  { prop: 'remitNo', label: '登记号', width: 200 },
  { prop: 'relatedBillNo', label: '关联单据', width: 180 },
  { prop: 'relatedLedgerNo', label: '关联台账', width: 180 },
  { prop: 'remitAmount', label: '打款金额', width: 130, align: 'right' as const },
  { prop: 'remitDate', label: '打款日期', width: 120 },
  { prop: 'bankFlowNo', label: '银行流水', width: 200 },
  { prop: 'fromAccountInfo', label: '付款方', minWidth: 220, slot: 'fromAccountInfo' },
  { prop: 'toAccountInfo', label: '收款方', minWidth: 220, slot: 'toAccountInfo' },
  { prop: 'voucherFile', label: '回单', width: 100, align: 'center' as const, slot: 'voucherFile' },
  { prop: 'operator', label: '操作人', width: 100 },
  { prop: 'updatedAt', label: '更新时间', width: 170 },
]

function handleFileChange(file: any) {
  addForm.voucherFile = file.name
}

async function fetchData(params: any): Promise<{ list: any[]; total: number }> {
  const query: Record<string, string> = {
    page: String(params.page || 1),
    pageSize: String(params.pageSize || 20),
  }
  if (params.remitNo) query.remitNo = params.remitNo
  if (params.relatedBillNo) query.relatedBillNo = params.relatedBillNo
  if (params.relatedLedgerNo) query.relatedLedgerNo = params.relatedLedgerNo
  if (params.remitDate && params.remitDate.length === 2) {
    query.startDate = params.remitDate[0]
    query.endDate = params.remitDate[1]
  }
  if (params.operator) query.operator = params.operator
  const qs = new URLSearchParams(query).toString()
  const data = await api.get<{ list: any[]; total: number }>(`/v1/settlement/offline-remit?${qs}`)
  return {
    list: (data.list || []).map((item: any) => ({
      remitNo: item.remitNo || '',
      relatedBillNo: item.relatedBillNo || '',
      relatedLedgerNo: item.relatedLedgerNo || '',
      remitAmount: item.remitAmount || '¥0.00',
      remitDate: item.remitDate || '',
      bankFlowNo: item.bankFlowNo || '',
      fromBank: item.fromBank || '',
      fromAccount: item.fromAccount || '',
      toBank: item.toBank || '',
      toAccount: item.toAccount || '',
      voucherFile: item.voucherFile || '',
      operator: item.operator || '',
      updatedAt: item.updatedAt || item.createdAt || '',
    })),
    total: data.total || 0,
  }
}

function handleAdd() {
  Object.assign(addForm, {
    relatedLedgerNo: '',
    relatedBillNo: '',
    remitAmount: '',
    remitDate: '',
    bankFlowNo: '',
    fromBank: '',
    fromAccount: '',
    toBank: '',
    toAccount: '',
    voucherFile: '',
  })
  addVisible.value = true
}

function handleAddSubmit() {
  ElMessage.success('登记成功')
  addVisible.value = false
  listRef.value?.loadData()
}

function handleExport() {
  ElMessage.success('导出成功')
}
</script>
