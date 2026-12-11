<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :data="tableData"
    show-index
    show-action
    :action-width="280"
  >
    <template #action-bar>
      <el-button type="primary" @click="handleAdd">
        <el-icon><component :is="'Plus'" /></el-icon>添加物流商
      </el-button>
    </template>
    <template #storeApplicable="{ row }">
      <el-switch
        v-model="row.storeApplicable"
        active-text="是"
        inactive-text="否"
        inline-prompt
        @change="handleSwitchChange(row, $event)"
      />
    </template>
    <template #status="{ row }">
      <el-tag :type="row.status === '启用' ? 'success' : 'danger'" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button type="primary" link size="small" @click="handleEdit(row)">编辑</el-button>
      <el-button type="primary" link size="small" @click="handleSetStores(row)">设置适用门店</el-button>
      <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="dialogVisible" :title="dialogTitle" width="560px">
    <el-form ref="formRef" :model="form" :rules="formRules" label-width="130px">
      <el-form-item label="类型" prop="type">
        <el-select v-model="form.type" placeholder="请选择类型" style="width: 100%">
          <el-option label="快递" value="快递" />
          <el-option label="自提" value="自提" />
          <el-option label="配送" value="配送" />
        </el-select>
      </el-form-item>
      <el-form-item label="物流商名称" prop="name">
        <el-input v-model="form.name" placeholder="请输入物流商名称" />
      </el-form-item>
      <el-form-item label="物流产品类型" prop="productType">
        <el-input v-model="form.productType" placeholder="如：次日达、经济快递等" />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-radio-group v-model="form.status">
          <el-radio value="启用">启用</el-radio>
          <el-radio value="禁用">禁用</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="storeDialogVisible" title="设置适用门店" width="640px">
    <div v-if="currentRow" style="margin-bottom: 16px; color: #606266; font-size: 14px;">
      物流商：<strong>{{ currentRow.name }}</strong>
    </div>
    <el-transfer
      v-model="selectedStoreKeys"
      :data="storeOptions"
      :titles="['待选门店', '已选门店']"
      :props="{ key: 'value', label: 'label' }"
    />
    <template #footer>
      <el-button @click="storeDialogVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSaveStores">保存</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = [
  { prop: 'type', label: '类型', type: 'select' as const, options: [
    { label: '快递', value: '快递' },
    { label: '自提', value: '自提' },
    { label: '配送', value: '配送' },
  ] },
  { prop: 'name', label: '物流商名称', type: 'input' as const },
  { prop: 'productType', label: '物流产品类型', type: 'input' as const },
  { prop: 'storeApplicable', label: '适用门店', type: 'select' as const, options: [
    { label: '是', value: '是' },
    { label: '否', value: '否' },
  ] },
  { prop: 'status', label: '状态', type: 'select' as const, options: [
    { label: '启用', value: '启用' },
    { label: '禁用', value: '禁用' },
  ] },
]

const columns = [
  { prop: 'name', label: '物流商名称', width: 160 },
  { prop: 'productType', label: '物流产品类型', width: 150 },
  { prop: 'storeApplicable', label: '适用门店', width: 110, align: 'center' as const, slot: 'storeApplicable' },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
]

interface LogisticsItem {
  id: number
  type: string
  name: string
  productType: string
  storeApplicable: boolean
  status: string
  storeCount: number
}

const tableData = ref<LogisticsItem[]>([
  { id: 1, type: '快递', name: '顺丰速运', productType: '次日达', storeApplicable: true, status: '启用', storeCount: 86 },
  { id: 2, type: '快递', name: '京东物流', productType: '211限时达', storeApplicable: true, status: '启用', storeCount: 72 },
  { id: 3, type: '快递', name: '圆通速递', productType: '经济快递', storeApplicable: false, status: '禁用', storeCount: 0 },
  { id: 4, type: '自提', name: '门店自提', productType: '门店自提', storeApplicable: true, status: '启用', storeCount: 120 },
  { id: 5, type: '配送', name: '同城配送', productType: '30分钟达', storeApplicable: true, status: '启用', storeCount: 45 },
  { id: 6, type: '快递', name: '中通快递', productType: '标准快递', storeApplicable: true, status: '启用', storeCount: 58 },
  { id: 7, type: '快递', name: '韵达快递', productType: '经济快递', storeApplicable: false, status: '禁用', storeCount: 0 },
  { id: 8, type: '配送', name: '达达配送', productType: '1小时达', storeApplicable: true, status: '启用', storeCount: 36 },
])

const dialogVisible = ref(false)
const storeDialogVisible = ref(false)
const isEdit = ref(false)
const currentRow = ref<LogisticsItem | null>(null)
const formRef = ref<FormInstance>()

const dialogTitle = computed(() => (isEdit.value ? '编辑物流商' : '添加物流商'))

interface LogisticsForm {
  type: string
  name: string
  productType: string
  status: string
}

const form = reactive<LogisticsForm>({
  type: '',
  name: '',
  productType: '',
  status: '启用',
})

const formRules: FormRules = {
  type: [{ required: true, message: '请选择类型', trigger: 'change' }],
  name: [{ required: true, message: '请输入物流商名称', trigger: 'blur' }],
  productType: [{ required: true, message: '请输入物流产品类型', trigger: 'blur' }],
}

const selectedStoreKeys = ref<number[]>([])

const storeOptions = ref([
  { value: 1, label: '洋湖水街·深南店' },
  { value: 2, label: '洋湖水街·华强店' },
  { value: 3, label: '洋湖水街·东门站' },
  { value: 4, label: '洋湖水街·喜茶' },
  { value: 5, label: '洋湖水街·肯德基' },
  { value: 6, label: '洋湖水街·奈雪的茶' },
  { value: 7, label: '天心阁古玩城·CoCo都可茶饮' },
  { value: 8, label: '洋湖水街·福田店' },
  { value: 9, label: '洋湖水街·盐田店' },
  { value: 10, label: '洋湖水街·光明店' },
])

function handleAdd() {
  isEdit.value = false
  form.type = ''
  form.name = ''
  form.productType = ''
  form.status = '启用'
  dialogVisible.value = true
}

function handleEdit(row: LogisticsItem) {
  isEdit.value = true
  currentRow.value = row
  form.type = row.type
  form.name = row.name
  form.productType = row.productType
  form.status = row.status
  dialogVisible.value = true
}

function handleView(row: LogisticsItem) {
  ElMessage.success(`查看物流商详情：${row.name}`)
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (valid) {
      ElMessage.success(isEdit.value ? '编辑成功' : '添加成功')
      dialogVisible.value = false
    }
  })
}

function handleSwitchChange(row: LogisticsItem, val: string | number | boolean) {
  row.storeApplicable = Boolean(val)
  if (!val) {
    row.storeCount = 0
  }
}

function handleSetStores(row: LogisticsItem) {
  currentRow.value = row
  selectedStoreKeys.value = row.storeApplicable
    ? storeOptions.value.map(s => s.value).slice(0, Math.min(row.storeCount, storeOptions.value.length))
    : []
  storeDialogVisible.value = true
}

function handleSaveStores() {
  if (currentRow.value) {
    currentRow.value.storeApplicable = selectedStoreKeys.value.length > 0
    currentRow.value.storeCount = selectedStoreKeys.value.length
    ElMessage.success('门店设置已保存')
  }
  storeDialogVisible.value = false
}

function handleDelete(row: LogisticsItem) {
  ElMessageBox.confirm(`确认删除物流商【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      const index = tableData.value.findIndex(i => i.id === row.id)
      if (index > -1) {
        tableData.value.splice(index, 1)
        ElMessage.success('删除成功')
      }
    })
    .catch(() => {})
}
</script>
