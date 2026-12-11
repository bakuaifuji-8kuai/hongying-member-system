<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :data="tableData"
    show-index
    show-action
    :action-width="240"
  >
    <template #action-bar>
      <el-button type="primary" @click="handleAdd">
        <el-icon><component :is="'Plus'" /></el-icon>新增面额
      </el-button>
    </template>
    <template #status="{ row }">
      <el-tag :type="row.status === '启用' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
      <el-button :type="row.status === '启用' ? 'danger' : 'success'" link size="small" @click="handleToggleStatus(row)">
        {{ row.status === '启用' ? '停用' : '启用' }}
      </el-button>
      <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="dialogVisible" title="新增面额" width="560px">
    <el-form ref="formRef" :model="form" :rules="formRules" label-width="100px">
      <el-form-item label="面额名称" prop="name">
        <el-input v-model="form.name" placeholder="请输入面额名称" />
      </el-form-item>
      <el-form-item label="面值" prop="value">
        <el-input-number v-model="form.value" :min="0" :precision="2" controls-position="right" style="width: 100%" />
      </el-form-item>
      <el-form-item label="售价" prop="price">
        <el-input-number v-model="form.price" :min="0" :precision="2" controls-position="right" style="width: 100%" />
      </el-form-item>
      <el-form-item label="关联卡面" prop="cardFace">
        <el-select v-model="form.cardFace" placeholder="请选择关联卡面" clearable style="width: 100%">
          <el-option label="经典蓝卡面" value="经典蓝卡面" />
          <el-option label="春日绿卡面" value="春日绿卡面" />
          <el-option label="金秋黄卡面" value="金秋黄卡面" />
          <el-option label="新年红卡面" value="新年红卡面" />
          <el-option label="商务灰卡面" value="商务灰卡面" />
        </el-select>
      </el-form-item>
      <el-form-item label="有效期(天)" prop="validDays">
        <el-input-number v-model="form.validDays" :min="0" :precision="0" controls-position="right" style="width: 100%" />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-switch v-model="form.status" active-value="启用" inactive-value="停用" active-text="启用" inactive-text="禁用" />
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input v-model="form.remark" type="textarea" :rows="3" placeholder="请输入备注" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="detailVisible" title="面额详情" width="640px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="面额名称">{{ currentItem.name }}</el-descriptions-item>
      <el-descriptions-item label="状态">{{ currentItem.status }}</el-descriptions-item>
      <el-descriptions-item label="面额值">{{ currentItem.value }}</el-descriptions-item>
      <el-descriptions-item label="售价">{{ currentItem.price }}</el-descriptions-item>
      <el-descriptions-item label="赠送金额">{{ currentItem.giftAmount }}</el-descriptions-item>
      <el-descriptions-item label="积分">{{ currentItem.points }}</el-descriptions-item>
      <el-descriptions-item label="排序">{{ currentItem.sort }}</el-descriptions-item>
    </el-descriptions>
  </el-dialog>

  <el-dialog v-model="editVisible" title="编辑面额" width="560px">
    <el-form ref="editFormRef" :model="editForm" :rules="formRules" label-width="100px">
      <el-form-item label="面额名称" prop="name">
        <el-input v-model="editForm.name" placeholder="请输入面额名称" />
      </el-form-item>
      <el-form-item label="面值" prop="value">
        <el-input-number v-model="editForm.value" :min="0" :precision="2" controls-position="right" style="width: 100%" />
      </el-form-item>
      <el-form-item label="售价" prop="price">
        <el-input-number v-model="editForm.price" :min="0" :precision="2" controls-position="right" style="width: 100%" />
      </el-form-item>
      <el-form-item label="关联卡面" prop="cardFace">
        <el-select v-model="editForm.cardFace" placeholder="请选择关联卡面" clearable style="width: 100%">
          <el-option label="经典蓝卡面" value="经典蓝卡面" />
          <el-option label="春日绿卡面" value="春日绿卡面" />
          <el-option label="金秋黄卡面" value="金秋黄卡面" />
          <el-option label="新年红卡面" value="新年红卡面" />
          <el-option label="商务灰卡面" value="商务灰卡面" />
        </el-select>
      </el-form-item>
      <el-form-item label="有效期(天)" prop="validDays">
        <el-input-number v-model="editForm.validDays" :min="0" :precision="0" controls-position="right" style="width: 100%" />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-switch v-model="editForm.status" active-value="启用" inactive-value="停用" active-text="启用" inactive-text="禁用" />
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input v-model="editForm.remark" type="textarea" :rows="3" placeholder="请输入备注" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="editVisible = false">取消</el-button>
      <el-button type="primary" @click="handleEditSubmit">保存</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = [
  { prop: 'denomination', label: '面额', type: 'input' as const },
  { prop: 'status', label: '状态', type: 'select' as const, options: [
    { label: '启用', value: '启用' },
    { label: '停用', value: '停用' },
  ] },
]

const columns = [
  { prop: 'name', label: '面额名称', width: 150 },
  { prop: 'value', label: '面额值', width: 120, align: 'right' as const },
  { prop: 'price', label: '售价', width: 120, align: 'right' as const },
  { prop: 'giftAmount', label: '赠送金额', width: 120, align: 'right' as const },
  { prop: 'points', label: '积分', width: 100, align: 'center' as const },
  { prop: 'sort', label: '排序', width: 80, align: 'center' as const },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
]

interface DenominationItem {
  name: string
  value: string
  price: string
  giftAmount: string
  points: number
  sort: number
  status: string
}

const tableData = ref<DenominationItem[]>([
  { name: '100元面额', value: '¥100.00', price: '¥100.00', giftAmount: '¥5.00', points: 100, sort: 1, status: '启用' },
  { name: '200元面额', value: '¥200.00', price: '¥200.00', giftAmount: '¥12.00', points: 200, sort: 2, status: '启用' },
  { name: '300元面额', value: '¥300.00', price: '¥300.00', giftAmount: '¥20.00', points: 300, sort: 3, status: '启用' },
  { name: '500元面额', value: '¥500.00', price: '¥500.00', giftAmount: '¥40.00', points: 500, sort: 4, status: '启用' },
  { name: '800元面额', value: '¥800.00', price: '¥800.00', giftAmount: '¥70.00', points: 800, sort: 5, status: '停用' },
  { name: '1000元面额', value: '¥1,000.00', price: '¥1,000.00', giftAmount: '¥100.00', points: 1000, sort: 6, status: '启用' },
  { name: '2000元面额', value: '¥2,000.00', price: '¥2,000.00', giftAmount: '¥220.00', points: 2000, sort: 7, status: '启用' },
  { name: '5000元面额', value: '¥5,000.00', price: '¥5,000.00', giftAmount: '¥600.00', points: 5000, sort: 8, status: '启用' },
])

interface DenominationForm {
  name: string
  value: number
  price: number
  cardFace: string
  validDays: number
  status: string
  remark: string
}

const dialogVisible = ref(false)
const formRef = ref<FormInstance>()
const form = reactive<DenominationForm>({
  name: '',
  value: 0,
  price: 0,
  cardFace: '',
  validDays: 0,
  status: '启用',
  remark: '',
})

const formRules: FormRules = {
  name: [{ required: true, message: '请输入面额名称', trigger: 'blur' }],
  value: [{ required: true, message: '请输入面值', trigger: 'blur' }],
  price: [{ required: true, message: '请输入售价', trigger: 'blur' }],
}

function resetForm() {
  form.name = ''
  form.value = 0
  form.price = 0
  form.cardFace = ''
  form.validDays = 0
  form.status = '启用'
  form.remark = ''
}

function handleAdd() {
  resetForm()
  dialogVisible.value = true
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (valid) {
      ElMessage.success('新增面额成功')
      dialogVisible.value = false
    }
  })
}

const detailVisible = ref(false)
const editVisible = ref(false)
const currentItem = ref<DenominationItem | null>(null)
const editFormRef = ref<FormInstance>()
const editForm = reactive<DenominationForm>({
  name: '',
  value: 0,
  price: 0,
  cardFace: '',
  validDays: 0,
  status: '启用',
  remark: '',
})

function handleView(row: DenominationItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleEdit(row: DenominationItem) {
  currentItem.value = row
  editForm.name = row.name
  editForm.value = Number(String(row.value).replace(/[¥,]/g, '')) || 0
  editForm.price = Number(String(row.price).replace(/[¥,]/g, '')) || 0
  editForm.cardFace = ''
  editForm.validDays = 0
  editForm.status = row.status
  editForm.remark = ''
  editVisible.value = true
}

function handleEditSubmit() {
  editFormRef.value?.validate((valid) => {
    if (valid) {
      if (currentItem.value) {
        currentItem.value.name = editForm.name
        currentItem.value.status = editForm.status
      }
      ElMessage.success('编辑面额成功')
      editVisible.value = false
    }
  })
}

function handleToggleStatus(row: DenominationItem) {
  row.status = row.status === '启用' ? '停用' : '启用'
  ElMessage.success(`面额【${row.name}】已${row.status}`)
}

function handleDelete(row: DenominationItem) {
  ElMessageBox.confirm(`确认删除面额【${row.name}】吗？删除后不可恢复。`, '删除确认', { type: 'warning' })
    .then(() => {
      const idx = tableData.value.findIndex((item: any) => item === row)
      if (idx > -1) {
        tableData.value.splice(idx, 1)
      }
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}
</script>