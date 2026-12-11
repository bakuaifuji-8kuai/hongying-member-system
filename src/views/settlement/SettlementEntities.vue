<template>
  <div class="page-container">
    <BaseListPage
      ref="listRef"
      :filters="filters"
      :columns="columns"
      :fetch-data="fetchData"
      show-index
      show-action
      :action-width="260"
    >
      <template #action-bar>
        <el-button type="primary" @click="handleCreate">新增主体</el-button>
        <el-button type="success" @click="handleExport">导出</el-button>
      </template>

      <template #statusTag="{ row }">
        <el-tag :type="row.status === 'enabled' ? 'success' : 'info'" size="small">
          {{ row.status === 'enabled' ? '营业中' : '已关闭' }}
        </el-tag>
      </template>

      <template #contactInfo="{ row }">
        <div>
          <div>{{ row.contactName }}</div>
          <div style="color: #909399; font-size: 12px">{{ row.contactPhone }}</div>
        </div>
      </template>

      <template #action="{ row }">
        <el-button type="primary" link size="small" @click="handleEdit(row)">编辑</el-button>
        <el-button
          :type="row.status === 'enabled' ? 'warning' : 'success'"
          link
          size="small"
          @click="handleToggleStatus(row)"
        >
          {{ row.status === 'enabled' ? '停用' : '启用' }}
        </el-button>
        <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
      </template>
    </BaseListPage>

    <el-dialog v-model="formVisible" :title="isEdit ? '编辑主体' : '新增主体'" width="800px">
      <el-form ref="formRef" :model="form" :rules="formRules" label-width="140px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="主体编号" prop="entityCode">
              <el-input v-model="form.entityCode" placeholder="请输入主体编号" :disabled="isEdit" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="主体名称" prop="entityName">
              <el-input v-model="form.entityName" placeholder="请输入主体名称" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="统一社会信用代码" prop="creditCode">
              <el-input v-model="form.creditCode" placeholder="请输入统一社会信用代码" maxlength="18" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="对接编码" prop="connectCode">
              <el-input v-model="form.connectCode" placeholder="请输入对接编码" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-divider content-position="left">开票信息</el-divider>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="开票抬头" prop="invoiceTitle">
              <el-input v-model="form.invoiceTitle" placeholder="请输入开票抬头" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="税号" prop="invoiceTaxNo">
              <el-input v-model="form.invoiceTaxNo" placeholder="请输入纳税人识别号" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="开户银行" prop="invoiceBank">
              <el-input v-model="form.invoiceBank" placeholder="请输入开户银行" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="银行账号" prop="invoiceBankAccount">
              <el-input v-model="form.invoiceBankAccount" placeholder="请输入银行账号" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="开票地址" prop="invoiceAddress">
              <el-input v-model="form.invoiceAddress" placeholder="请输入开票地址" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="开票电话" prop="invoicePhone">
              <el-input v-model="form.invoicePhone" placeholder="请输入开票电话" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-divider content-position="left">API 凭证</el-divider>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="API Key" prop="apiKey">
              <el-input v-model="form.apiKey" placeholder="请输入 API Key" show-password />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="API Secret" prop="apiSecret">
              <el-input v-model="form.apiSecret" placeholder="请输入 API Secret" show-password />
            </el-form-item>
          </el-col>
        </el-row>
        <el-divider content-position="left">联系人信息</el-divider>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="联系人" prop="contactName">
              <el-input v-model="form.contactName" placeholder="请输入联系人姓名" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="联系电话" prop="contactPhone">
              <el-input v-model="form.contactPhone" placeholder="请输入联系电话" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="联系邮箱" prop="contactEmail">
              <el-input v-model="form.contactEmail" placeholder="请输入联系邮箱" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <el-radio-group v-model="form.status">
                <el-radio value="enabled">启用</el-radio>
                <el-radio value="disabled">停用</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'
import api from '@/utils/api'

const listRef = ref()

interface SettlementEntity {
  id: number
  entityCode: string
  entityName: string
  creditCode: string
  connectCode: string
  invoiceTitle: string
  invoiceTaxNo: string
  invoiceBank: string
  invoiceBankAccount: string
  invoiceAddress: string
  invoicePhone: string
  apiKey: string
  apiSecret: string
  contactName: string
  contactPhone: string
  contactEmail: string
  businessCategory: string
  status: 'enabled' | 'disabled'
  createdAt: string
  updatedAt: string
}

const filters = [
  { prop: 'entityName', label: '主体名称', type: 'input' as const },
  {
    prop: 'businessCategory',
    label: '经营分类',
    type: 'select' as const,
    options: [
      { label: '零售', value: 'retail' },
      { label: '餐饮', value: 'catering' },
      { label: '服务', value: 'service' },
      { label: '娱乐', value: 'entertainment' },
      { label: '其他', value: 'other' },
    ],
  },
  {
    prop: 'status',
    label: '状态',
    type: 'select' as const,
    options: [
      { label: '启用', value: 'enabled' },
      { label: '停用', value: 'disabled' },
    ],
  },
]

const columns = [
  { prop: 'entityCode', label: '主体编号', width: 120 },
  { prop: 'entityName', label: '主体名称', minWidth: 160 },
  { prop: 'creditCode', label: '统一社会信用代码', width: 200 },
  { prop: 'connectCode', label: '对接编码', width: 140 },
  { prop: 'invoiceTitle', label: '开票信息', minWidth: 200 },
  { prop: 'contactInfo', label: '联系人', width: 140, slot: 'contactInfo' },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'statusTag' },
]

async function fetchData(params: any): Promise<{ list: SettlementEntity[]; total: number }> {
  const query: Record<string, string> = {
    page: String(params.page || 1),
    pageSize: String(params.pageSize || 20),
  }
  if (params.entityName) query.entityName = params.entityName
  if (params.businessCategory) query.businessCategory = params.businessCategory
  if (params.status) query.status = params.status
  const qs = new URLSearchParams(query).toString()
  const data = await api.get<{ list: any[]; total: number }>(`/v1/settlement/entities?${qs}`)
  return {
    list: (data.list || []).map((item: any): SettlementEntity => ({
      id: item.id,
      entityCode: item.entityCode || '',
      entityName: item.entityName || '',
      creditCode: item.creditCode || '',
      connectCode: item.connectCode || '',
      invoiceTitle: item.invoiceTitle || '',
      invoiceTaxNo: item.invoiceTaxNo || '',
      invoiceBank: item.invoiceBank || '',
      invoiceBankAccount: item.invoiceBankAccount || '',
      invoiceAddress: item.invoiceAddress || '',
      invoicePhone: item.invoicePhone || '',
      apiKey: item.apiKey || '',
      apiSecret: item.apiSecret || '',
      contactName: item.contactName || '',
      contactPhone: item.contactPhone || '',
      contactEmail: item.contactEmail || '',
      businessCategory: item.businessCategory || '',
      status: item.status || 'enabled',
      createdAt: item.createdAt || '',
      updatedAt: item.updatedAt || '',
    })),
    total: data.total || 0,
  }
}

const formVisible = ref(false)
const isEdit = ref(false)
const currentItem = ref<SettlementEntity | null>(null)
const formRef = ref<FormInstance>()

interface EntityForm {
  entityCode: string
  entityName: string
  creditCode: string
  connectCode: string
  invoiceTitle: string
  invoiceTaxNo: string
  invoiceBank: string
  invoiceBankAccount: string
  invoiceAddress: string
  invoicePhone: string
  apiKey: string
  apiSecret: string
  contactName: string
  contactPhone: string
  contactEmail: string
  status: 'enabled' | 'disabled'
}

const form = reactive<EntityForm>({
  entityCode: '',
  entityName: '',
  creditCode: '',
  connectCode: '',
  invoiceTitle: '',
  invoiceTaxNo: '',
  invoiceBank: '',
  invoiceBankAccount: '',
  invoiceAddress: '',
  invoicePhone: '',
  apiKey: '',
  apiSecret: '',
  contactName: '',
  contactPhone: '',
  contactEmail: '',
  status: 'enabled',
})

const formRules: FormRules = {
  entityCode: [{ required: true, message: '请输入主体编号', trigger: 'blur' }],
  entityName: [{ required: true, message: '请输入主体名称', trigger: 'blur' }],
  creditCode: [{ required: true, message: '请输入统一社会信用代码', trigger: 'blur' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
}

function handleCreate() {
  isEdit.value = false
  currentItem.value = null
  Object.assign(form, {
    entityCode: '',
    entityName: '',
    creditCode: '',
    connectCode: '',
    invoiceTitle: '',
    invoiceTaxNo: '',
    invoiceBank: '',
    invoiceBankAccount: '',
    invoiceAddress: '',
    invoicePhone: '',
    apiKey: '',
    apiSecret: '',
    contactName: '',
    contactPhone: '',
    contactEmail: '',
    status: 'enabled',
  })
  formVisible.value = true
}

function handleEdit(row: SettlementEntity) {
  isEdit.value = true
  currentItem.value = row
  Object.assign(form, {
    entityCode: row.entityCode,
    entityName: row.entityName,
    creditCode: row.creditCode,
    connectCode: row.connectCode,
    invoiceTitle: row.invoiceTitle,
    invoiceTaxNo: row.invoiceTaxNo,
    invoiceBank: row.invoiceBank,
    invoiceBankAccount: row.invoiceBankAccount,
    invoiceAddress: row.invoiceAddress,
    invoicePhone: row.invoicePhone,
    apiKey: row.apiKey,
    apiSecret: row.apiSecret,
    contactName: row.contactName,
    contactPhone: row.contactPhone,
    contactEmail: row.contactEmail,
    status: row.status,
  })
  formVisible.value = true
}

async function handleSubmit() {
  formRef.value?.validate(async (valid) => {
    if (valid) {
      try {
        const payload = { ...form }
        if (isEdit.value && currentItem.value) {
          await api.put(`/v1/settlement/entities/${currentItem.value.id}`, payload)
          ElMessage.success('编辑成功')
        } else {
          await api.post('/v1/settlement/entities', payload)
          ElMessage.success('新增成功')
        }
        formVisible.value = false
        listRef.value?.loadData()
      } catch (err: any) {
        ElMessage.error(err.message || '操作失败')
      }
    }
  })
}

async function handleToggleStatus(row: SettlementEntity) {
  const action = row.status === 'enabled' ? '停用' : '启用'
  try {
    await ElMessageBox.confirm(`确认${action}主体【${row.entityName}】吗？`, '提示', { type: 'warning' })
  } catch {
    return
  }
  try {
    await api.put(`/v1/settlement/entities/${row.id}`, {
      status: row.status === 'enabled' ? 'disabled' : 'enabled',
    })
    ElMessage.success(`${action}成功`)
    listRef.value?.loadData()
  } catch (err: any) {
    ElMessage.error(err.message || `${action}失败`)
  }
}

async function handleDelete(row: SettlementEntity) {
  try {
    await ElMessageBox.confirm(`确认删除主体【${row.entityName}】吗？删除后不可恢复。`, '删除确认', {
      type: 'warning',
      confirmButtonText: '确认删除',
      cancelButtonText: '取消',
    })
  } catch {
    return
  }
  try {
    await api.delete(`/v1/settlement/entities/${row.id}`)
    ElMessage.success('删除成功')
    listRef.value?.loadData()
  } catch (err: any) {
    ElMessage.error(err.message || '删除失败')
  }
}

function handleExport() {
  ElMessage.success('导出任务已创建，请稍后在导出中心下载')
}
</script>
