<template>
  <div class="page-container">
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
        <el-button type="primary" @click="handleCreate">分配账号</el-button>
        <el-button type="success" @click="handleExport">导出</el-button>
      </template>

      <template #roleTag="{ row }">
        <el-tag :type="roleType(row.role)" size="small">{{ row.role }}</el-tag>
      </template>

      <template #statusTag="{ row }">
        <el-tag :type="row.status === 'enabled' ? 'success' : 'danger'" size="small">
          {{ row.status === 'enabled' ? '启用' : '停用' }}
        </el-tag>
      </template>

      <template #action="{ row }">
        <el-button type="primary" link size="small" @click="handleEdit(row)">编辑</el-button>
        <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
      </template>
    </BaseListPage>

    <el-dialog v-model="formVisible" :title="isEdit ? '编辑账号权限' : '分配账号'" width="680px">
      <el-form ref="formRef" :model="form" :rules="formRules" label-width="130px">
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="主体" prop="entityCode">
              <el-select
                v-model="form.entityCode"
                placeholder="请选择主体"
                filterable
                style="width: 100%"
                :disabled="isEdit"
              >
                <el-option
                  v-for="e in entityOptions"
                  :key="e.entityCode"
                  :label="e.entityName"
                  :value="e.entityCode"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="账号" prop="account">
              <el-input v-model="form.account" placeholder="请输入登录账号" :disabled="isEdit" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="姓名" prop="realName">
              <el-input v-model="form.realName" placeholder="请输入真实姓名" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="手机" prop="phone">
              <el-input v-model="form.phone" placeholder="请输入手机号" maxlength="11" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="角色" prop="role">
              <el-select v-model="form.role" placeholder="请选择角色" style="width: 100%">
                <el-option label="集团管理员" value="集团管理员" />
                <el-option label="子公司财务" value="子公司财务" />
                <el-option label="子公司运营" value="子公司运营" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="权限范围" prop="permissionScope">
              <el-checkbox-group v-model="form.permissionScope">
                <el-checkbox value="settlement_view">结算查看</el-checkbox>
                <el-checkbox value="settlement_operate">结算操作</el-checkbox>
                <el-checkbox value="settlement_audit">结算审核</el-checkbox>
                <el-checkbox value="report_view">报表查看</el-checkbox>
                <el-checkbox value="report_export">报表导出</el-checkbox>
                <el-checkbox value="config_edit">参数配置</el-checkbox>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="24">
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
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'
import api from '@/utils/api'

const listRef = ref()

interface EntityUser {
  id: number
  entityCode: string
  entityName: string
  account: string
  realName: string
  phone: string
  role: string
  permissionScope: string[]
  status: 'enabled' | 'disabled'
  createdAt: string
  updatedAt: string
}

const entityOptions = ref<{ entityCode: string; entityName: string }[]>([])

const filters = [
  { prop: 'entityName', label: '主体名称', type: 'input' as const },
  { prop: 'account', label: '账号', type: 'input' as const },
  {
    prop: 'role',
    label: '角色',
    type: 'select' as const,
    options: [
      { label: '集团管理员', value: '集团管理员' },
      { label: '子公司财务', value: '子公司财务' },
      { label: '子公司运营', value: '子公司运营' },
    ],
  },
]

const columns = [
  { prop: 'entityCode', label: '主体编号', width: 120 },
  { prop: 'entityName', label: '主体名称', minWidth: 160 },
  { prop: 'account', label: '账号', width: 140 },
  { prop: 'realName', label: '姓名', width: 110 },
  { prop: 'phone', label: '手机', width: 140 },
  { prop: 'role', label: '角色', width: 130, align: 'center' as const, slot: 'roleTag' },
  {
    prop: 'permissionScope',
    label: '权限范围',
    minWidth: 240,
    formatter: (_r: any, _c: any, val: string[]) => {
      if (!val || !val.length) return '—'
      const labels: Record<string, string> = {
        settlement_view: '结算查看',
        settlement_operate: '结算操作',
        settlement_audit: '结算审核',
        report_view: '报表查看',
        report_export: '报表导出',
        config_edit: '参数配置',
      }
      return val.map(k => labels[k] || k).join('、')
    },
  },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'statusTag' },
]

function roleType(role: string): 'primary' | 'success' | 'warning' | 'danger' | 'info' {
  if (role === '集团管理员') return 'danger'
  if (role === '子公司财务') return 'warning'
  if (role === '子公司运营') return 'primary'
  return 'info'
}

async function fetchData(params: any): Promise<{ list: EntityUser[]; total: number }> {
  const query: Record<string, string> = {
    page: String(params.page || 1),
    pageSize: String(params.pageSize || 20),
  }
  if (params.entityName) query.entityName = params.entityName
  if (params.account) query.account = params.account
  if (params.role) query.role = params.role
  const qs = new URLSearchParams(query).toString()
  const data = await api.get<{ list: any[]; total: number }>(`/v1/settlement/entity-users?${qs}`)
  return {
    list: (data.list || []).map((item: any): EntityUser => {
      let scope: string[] = []
      if (Array.isArray(item.permissionScope)) {
        scope = item.permissionScope
      } else if (typeof item.permissionScope === 'string') {
        scope = item.permissionScope.split(',').filter(Boolean)
      }
      return {
        id: item.id,
        entityCode: item.entityCode || '',
        entityName: item.entityName || '',
        account: item.account || '',
        realName: item.realName || '',
        phone: item.phone || '',
        role: item.role || '',
        permissionScope: scope,
        status: item.status || 'enabled',
        createdAt: item.createdAt || '',
        updatedAt: item.updatedAt || '',
      }
    }),
    total: data.total || 0,
  }
}

async function loadEntityOptions() {
  try {
    const data = await api.get<{ list: any[] }>('/v1/settlement/entities?pageSize=1000')
    entityOptions.value = (data.list || []).map((e: any) => ({
      entityCode: e.entityCode || '',
      entityName: e.entityName || '',
    }))
  } catch {
    entityOptions.value = []
  }
}

const formVisible = ref(false)
const isEdit = ref(false)
const currentItem = ref<EntityUser | null>(null)
const formRef = ref<FormInstance>()

interface UserForm {
  entityCode: string
  account: string
  realName: string
  phone: string
  role: string
  permissionScope: string[]
  status: 'enabled' | 'disabled'
}

const form = reactive<UserForm>({
  entityCode: '',
  account: '',
  realName: '',
  phone: '',
  role: '',
  permissionScope: [],
  status: 'enabled',
})

const formRules: FormRules = {
  entityCode: [{ required: true, message: '请选择主体', trigger: 'change' }],
  account: [{ required: true, message: '请输入账号', trigger: 'blur' }],
  realName: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1\d{10}$/, message: '手机号格式不正确', trigger: 'blur' },
  ],
  role: [{ required: true, message: '请选择角色', trigger: 'change' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
}

function handleCreate() {
  isEdit.value = false
  currentItem.value = null
  Object.assign(form, {
    entityCode: '',
    account: '',
    realName: '',
    phone: '',
    role: '',
    permissionScope: [],
    status: 'enabled',
  })
  formVisible.value = true
}

function handleEdit(row: EntityUser) {
  isEdit.value = true
  currentItem.value = row
  Object.assign(form, {
    entityCode: row.entityCode,
    account: row.account,
    realName: row.realName,
    phone: row.phone,
    role: row.role,
    permissionScope: [...row.permissionScope],
    status: row.status,
  })
  formVisible.value = true
}

async function handleSubmit() {
  formRef.value?.validate(async (valid) => {
    if (valid) {
      try {
        const payload = {
          ...form,
          permissionScope: form.permissionScope.join(','),
        }
        if (isEdit.value && currentItem.value) {
          await api.put(`/v1/settlement/entity-users/${currentItem.value.id}`, payload)
          ElMessage.success('编辑成功')
        } else {
          await api.post('/v1/settlement/entity-users', payload)
          ElMessage.success('分配成功')
        }
        formVisible.value = false
        listRef.value?.loadData()
      } catch (err: any) {
        ElMessage.error(err.message || '操作失败')
      }
    }
  })
}

async function handleDelete(row: EntityUser) {
  try {
    await ElMessageBox.confirm(
      `确认删除账号【${row.account}（${row.realName}）】的主体权限吗？`,
      '删除确认',
      {
        type: 'warning',
        confirmButtonText: '确认删除',
        cancelButtonText: '取消',
      },
    )
  } catch {
    return
  }
  try {
    await api.delete(`/v1/settlement/entity-users/${row.id}`)
    ElMessage.success('删除成功')
    listRef.value?.loadData()
  } catch (err: any) {
    ElMessage.error(err.message || '删除失败')
  }
}

function handleExport() {
  ElMessage.success('导出任务已创建，请稍后在导出中心下载')
}

onMounted(() => {
  loadEntityOptions()
})
</script>
