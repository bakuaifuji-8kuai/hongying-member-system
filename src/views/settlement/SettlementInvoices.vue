<template>
  <BaseListPage
    ref="listRef"
    :filters="filters"
    :columns="columns"
    :fetch-data="fetchData"
    show-index
    show-action
    :action-width="220"
  >
    <template #action-bar>
      <el-button type="primary" @click="handleMaintain">
        <el-icon><component :is="'Setting'" /></el-icon>维护主体开票信息
      </el-button>
      <el-button type="warning" @click="handleApply">
        <el-icon><component :is="'Edit'" /></el-icon>发起开票申请
      </el-button>
      <el-button type="success" @click="handleExport">
        <el-icon><component :is="'Download'" /></el-icon>导出
      </el-button>
    </template>
    <template #invoiceInfo="{ row }">
      <div style="font-size: 12px; line-height: 1.6;">
        <div><strong>抬头：</strong>{{ row.invoiceTitle }}</div>
        <div><strong>税号：</strong>{{ row.invoiceTaxNo }}</div>
        <div><strong>开户行：</strong>{{ row.invoiceBank }}</div>
        <div><strong>账号：</strong>{{ row.invoiceBankAccount }}</div>
        <div><strong>地址：</strong>{{ row.invoiceAddress }}</div>
      </div>
    </template>
    <template #invoiceFile="{ row }">
      <a v-if="row.invoiceFile" :href="row.invoiceFile" target="_blank">查看电子发票</a>
      <span v-else>—</span>
    </template>
    <template #status="{ row }">
      <el-tag
        :type="row.status === '已开票' ? 'success' : row.status === '开票申请中' ? 'warning' : 'info'"
        size="small"
      >
        {{ row.status }}
      </el-tag>
    </template>
    <template #action="{ row }">
      <el-button
        v-if="row.status === '已开票'"
        type="primary"
        link
        size="small"
        @click="handleRegister(row)"
      >
        登记发票
      </el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="maintainVisible" title="维护主体开票信息" width="640px">
    <el-form :model="maintainForm" label-width="120px">
      <el-form-item label="主体名称">
        <el-input v-model="maintainForm.entityName" placeholder="请输入主体名称" />
      </el-form-item>
      <el-form-item label="发票抬头">
        <el-input v-model="maintainForm.invoiceTitle" placeholder="请输入发票抬头" />
      </el-form-item>
      <el-form-item label="纳税人识别号">
        <el-input v-model="maintainForm.invoiceTaxNo" placeholder="请输入税号" />
      </el-form-item>
      <el-form-item label="开户银行">
        <el-input v-model="maintainForm.invoiceBank" placeholder="请输入开户银行" />
      </el-form-item>
      <el-form-item label="银行账号">
        <el-input v-model="maintainForm.invoiceBankAccount" placeholder="请输入银行账号" />
      </el-form-item>
      <el-form-item label="开票地址电话">
        <el-input v-model="maintainForm.invoiceAddress" placeholder="请输入地址和电话" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="maintainVisible = false">取消</el-button>
      <el-button type="primary" @click="handleMaintainSubmit">保存</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="applyVisible" title="基于已确认清算单发起开票申请" width="560px">
    <el-form :model="applyForm" label-width="120px">
      <el-form-item label="关联清算单">
        <el-select v-model="applyForm.relatedLedgerNo" placeholder="请选择已确认清算单" style="width: 100%">
          <el-option label="LG20250101001" value="LG20250101001" />
          <el-option label="LG20250101002" value="LG20250101002" />
        </el-select>
      </el-form-item>
      <el-form-item label="开票主体">
        <el-input v-model="applyForm.entityName" placeholder="请选择或输入" />
      </el-form-item>
      <el-form-item label="开票金额">
        <el-input v-model="applyForm.invoiceAmount" placeholder="请输入金额" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="applyVisible = false">取消</el-button>
      <el-button type="primary" @click="handleApplySubmit">提交申请</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="registerVisible" title="登记发票" width="560px">
    <el-form :model="registerForm" label-width="120px">
      <el-form-item label="发票号">
        <el-input v-model="registerForm.invoiceNo" placeholder="请输入发票号" />
      </el-form-item>
      <el-form-item label="开票日期">
        <el-date-picker v-model="registerForm.invoiceDate" type="date" value-format="YYYY-MM-DD" style="width: 100%" />
      </el-form-item>
      <el-form-item label="电子发票附件">
        <el-upload action="#" :auto-upload="false" :on-change="(f: any) => registerForm.invoiceFile = f.name">
          <el-button type="primary">上传电子发票</el-button>
        </el-upload>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="registerVisible = false">取消</el-button>
      <el-button type="primary" @click="handleRegisterSubmit">保存</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'
import api from '@/utils/api'

const listRef = ref()
const maintainVisible = ref(false)
const applyVisible = ref(false)
const registerVisible = ref(false)
const currentRow = ref<any>(null)

const maintainForm = reactive({
  entityName: '',
  invoiceTitle: '',
  invoiceTaxNo: '',
  invoiceBank: '',
  invoiceBankAccount: '',
  invoiceAddress: '',
})

const applyForm = reactive({
  relatedLedgerNo: '',
  entityName: '',
  invoiceAmount: '',
})

const registerForm = reactive({
  invoiceNo: '',
  invoiceDate: '',
  invoiceFile: '',
})

const filters = [
  { prop: 'invoiceApplyNo', label: '申请号', type: 'input' as const },
  { prop: 'entityName', label: '主体', type: 'input' as const },
  { prop: 'relatedBillNo', label: '关联单据', type: 'input' as const },
  { prop: 'status', label: '状态', type: 'select' as const, options: [
    { label: '待申请', value: '待申请' },
    { label: '开票申请中', value: '开票申请中' },
    { label: '已开票', value: '已开票' },
  ] },
]

const columns = [
  { prop: 'invoiceApplyNo', label: '申请号', width: 200 },
  { prop: 'entityName', label: '主体', width: 150 },
  { prop: 'relatedBillNo', label: '关联单据', width: 180 },
  { prop: 'relatedLedgerNo', label: '关联台账', width: 180 },
  { prop: 'invoiceInfo', label: '开票信息', minWidth: 300, slot: 'invoiceInfo' },
  { prop: 'invoiceNo', label: '发票号', width: 180 },
  { prop: 'invoiceAmount', label: '开票金额', width: 120, align: 'right' as const },
  { prop: 'invoiceDate', label: '开票日期', width: 120 },
  { prop: 'invoiceFile', label: '电子发票', width: 110, align: 'center' as const, slot: 'invoiceFile' },
  { prop: 'status', label: '状态', width: 110, align: 'center' as const, slot: 'status' },
]

async function fetchData(params: any): Promise<{ list: any[]; total: number }> {
  const query: Record<string, string> = {
    page: String(params.page || 1),
    pageSize: String(params.pageSize || 20),
  }
  if (params.invoiceApplyNo) query.invoiceApplyNo = params.invoiceApplyNo
  if (params.entityName) query.entityName = params.entityName
  if (params.relatedBillNo) query.relatedBillNo = params.relatedBillNo
  if (params.status) query.status = params.status
  const qs = new URLSearchParams(query).toString()
  const data = await api.get<{ list: any[]; total: number }>(`/v1/settlement/invoices?${qs}`)
  return {
    list: (data.list || []).map((item: any) => ({
      invoiceApplyNo: item.invoiceApplyNo || '',
      entityName: item.entityName || '',
      relatedBillNo: item.relatedBillNo || '',
      relatedLedgerNo: item.relatedLedgerNo || '',
      invoiceTitle: item.invoiceTitle || '',
      invoiceTaxNo: item.invoiceTaxNo || '',
      invoiceBank: item.invoiceBank || '',
      invoiceBankAccount: item.invoiceBankAccount || '',
      invoiceAddress: item.invoiceAddress || '',
      invoiceNo: item.invoiceNo || '',
      invoiceAmount: item.invoiceAmount || '¥0.00',
      invoiceDate: item.invoiceDate || '',
      invoiceFile: item.invoiceFile || '',
      status: item.status || '',
    })),
    total: data.total || 0,
  }
}

function handleMaintain() {
  Object.assign(maintainForm, {
    entityName: '', invoiceTitle: '', invoiceTaxNo: '', invoiceBank: '',
    invoiceBankAccount: '', invoiceAddress: '',
  })
  maintainVisible.value = true
}

function handleMaintainSubmit() {
  ElMessage.success('保存成功')
  maintainVisible.value = false
}

function handleApply() {
  Object.assign(applyForm, { relatedLedgerNo: '', entityName: '', invoiceAmount: '' })
  applyVisible.value = true
}

function handleApplySubmit() {
  ElMessage.success('开票申请已提交')
  applyVisible.value = false
  listRef.value?.loadData()
}

function handleRegister(row: any) {
  currentRow.value = row
  Object.assign(registerForm, { invoiceNo: row.invoiceNo || '', invoiceDate: row.invoiceDate || '', invoiceFile: '' })
  registerVisible.value = true
}

function handleRegisterSubmit() {
  ElMessage.success('发票登记成功')
  registerVisible.value = false
  listRef.value?.loadData()
}

function handleExport() {
  ElMessage.success('导出成功')
}
</script>
