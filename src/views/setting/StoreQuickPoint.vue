<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="门店">
          <el-select v-model="filterForm.store" placeholder="请选择门店" clearable style="width: 200px">
            <el-option v-for="s in storeOptions" :key="s.value" :label="s.label" :value="s.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filterForm.status" placeholder="请选择状态" clearable style="width: 160px">
            <el-option label="启用" value="启用" />
            <el-option label="停用" value="停用" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">
            <el-icon><component :is="'Search'" /></el-icon>筛选
          </el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="table-container">
      <div class="action-bar">
        <el-button type="primary" @click="handleBatch">
          <el-icon><component :is="'SetUp'" /></el-icon>批量配置
        </el-button>
      </div>
      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="store" label="门店" min-width="160" />
        <el-table-column prop="mchId" label="商户号" width="150" />
        <el-table-column prop="ratio" label="积分比例" width="120" align="center" />
        <el-table-column prop="minAmount" label="最低金额" width="110" align="right" />
        <el-table-column prop="status" label="状态" width="90" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === '启用' ? 'success' : 'danger'" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="configTime" label="配置时间" width="170" />
        <el-table-column label="操作" width="150" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleEdit(row as QuickPointItem)">编辑</el-button>
            <el-button type="danger" link size="small" @click="handleToggle(row as QuickPointItem)">{{ row.status === '启用' ? '停用' : '启用' }}</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="editVisible" title="编辑门店配置" width="480px">
      <el-form ref="editFormRef" :model="editData" :rules="editRules" label-width="100px">
        <el-form-item label="门店" prop="store">
          <el-select v-model="editData.store" disabled placeholder="请选择门店" style="width: 100%">
            <el-option v-for="s in storeOptions" :key="s.value" :label="s.label" :value="s.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="商户号" prop="mchId">
          <el-input v-model="editData.mchId" placeholder="请输入商户号" />
        </el-form-item>
        <el-form-item label="积分比例" prop="ratio">
          <el-input v-model="editData.ratio" placeholder="如：1:1" />
        </el-form-item>
        <el-form-item label="最低金额" prop="minAmount">
          <el-input v-model="editData.minAmount" placeholder="请输入最低金额" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="editData.status" placeholder="请选择状态" style="width: 100%">
            <el-option label="启用" value="启用" />
            <el-option label="停用" value="停用" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editVisible = false">取消</el-button>
        <el-button type="primary" @click="handleEditSubmit">保存</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="batchVisible" title="批量配置" width="520px">
      <el-form ref="batchFormRef" :model="batchData" :rules="batchRules" label-width="100px">
        <el-form-item label="选择门店" prop="stores">
          <el-select v-model="batchData.stores" multiple placeholder="请选择门店" style="width: 100%">
            <el-option v-for="s in storeOptions" :key="s.value" :label="s.label" :value="s.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="商户号" prop="mchId">
          <el-input v-model="batchData.mchId" placeholder="请输入商户号" />
        </el-form-item>
        <el-form-item label="积分比例" prop="ratio">
          <el-input v-model="batchData.ratio" placeholder="如：1:1" />
        </el-form-item>
        <el-form-item label="最低金额" prop="minAmount">
          <el-input v-model="batchData.minAmount" placeholder="请输入最低金额" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="batchData.status" placeholder="请选择状态" style="width: 100%">
            <el-option label="启用" value="启用" />
            <el-option label="停用" value="停用" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="batchVisible = false">取消</el-button>
        <el-button type="primary" @click="handleBatchSubmit">批量保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, FormInstance, FormRules } from 'element-plus'

interface QuickPointItem {
  id: number
  store: string
  mchId: string
  ratio: string
  minAmount: string
  status: string
  configTime: string
}

const filterForm = reactive({ store: '', status: '' })

const storeOptions = [
  { label: '天心阁古玩城-CoCo都可茶饮', value: '天心阁古玩城-CoCo都可茶饮' },
  { label: '洋湖水街-海底捞火锅', value: '洋湖水街-海底捞火锅' },
  { label: '洋湖水街-瑞幸咖啡', value: '洋湖水街-瑞幸咖啡' },
  { label: '洋湖水街-星巴克咖啡', value: '洋湖水街-星巴克咖啡' },
]

const tableData = ref<QuickPointItem[]>([
  { id: 1, store: '天心阁古玩城-CoCo都可茶饮', mchId: '1900000109', ratio: '1:1', minAmount: '1.00', status: '启用', configTime: '2026-05-10 10:20:00' },
  { id: 2, store: '洋湖水街-海底捞火锅', mchId: '1900000110', ratio: '1:2', minAmount: '1.00', status: '启用', configTime: '2026-05-12 11:30:00' },
  { id: 3, store: '洋湖水街-瑞幸咖啡', mchId: '1900000109', ratio: '1:1', minAmount: '10.00', status: '启用', configTime: '2026-05-15 14:00:00' },
  { id: 4, store: '洋湖水街-星巴克咖啡', mchId: '1900000111', ratio: '1:1', minAmount: '1.00', status: '停用', configTime: '2026-05-18 09:15:00' },
  { id: 5, store: '天心阁古玩城-永和大王', mchId: '1900000109', ratio: '1:1.5', minAmount: '5.00', status: '启用', configTime: '2026-05-20 16:45:00' },
  { id: 6, store: '天心阁古玩城-吉野家', mchId: '1900000110', ratio: '1:2', minAmount: '1.00', status: '启用', configTime: '2026-05-22 13:20:00' },
  { id: 7, store: '天心阁古玩城-库迪咖啡', mchId: '1900000109', ratio: '1:1', minAmount: '1.00', status: '启用', configTime: '2026-05-25 10:10:00' },
  { id: 8, store: '天心阁古玩城-罗森', mchId: '1900000112', ratio: '1:1', minAmount: '1.00', status: '停用', configTime: '2026-05-28 15:30:00' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (filterForm.store) list = list.filter(i => i.store === filterForm.store)
  if (filterForm.status) list = list.filter(i => i.status === filterForm.status)
  return list
})

const editVisible = ref(false)
const editFormRef = ref<FormInstance>()
const currentRow = ref<QuickPointItem>()
const editData = reactive({
  store: '',
  mchId: '',
  ratio: '',
  minAmount: '',
  status: '启用',
})

const editRules: FormRules = {
  store: [{ required: true, message: '请选择门店', trigger: 'change' }],
  mchId: [{ required: true, message: '请输入商户号', trigger: 'blur' }],
  ratio: [{ required: true, message: '请输入积分比例', trigger: 'blur' }],
  minAmount: [{ required: true, message: '请输入最低金额', trigger: 'blur' }],
}

const batchVisible = ref(false)
const batchFormRef = ref<FormInstance>()
const batchData = reactive({
  stores: [] as string[],
  mchId: '',
  ratio: '',
  minAmount: '',
  status: '启用',
})

const batchRules: FormRules = {
  stores: [{ required: true, message: '请选择门店', trigger: 'change' }],
  mchId: [{ required: true, message: '请输入商户号', trigger: 'blur' }],
  ratio: [{ required: true, message: '请输入积分比例', trigger: 'blur' }],
  minAmount: [{ required: true, message: '请输入最低金额', trigger: 'blur' }],
}

function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() { filterForm.store = ''; filterForm.status = '' }

function handleEdit(row: QuickPointItem) {
  currentRow.value = row
  editData.store = row.store
  editData.mchId = row.mchId
  editData.ratio = row.ratio
  editData.minAmount = row.minAmount
  editData.status = row.status
  editVisible.value = true
}

function handleEditSubmit() {
  editFormRef.value?.validate((valid) => {
    if (valid && currentRow.value) {
      currentRow.value.mchId = editData.mchId
      currentRow.value.ratio = editData.ratio
      currentRow.value.minAmount = editData.minAmount
      currentRow.value.status = editData.status
      ElMessage.success('编辑成功')
      editVisible.value = false
    }
  })
}

function handleToggle(row: QuickPointItem) {
  row.status = row.status === '启用' ? '停用' : '启用'
  ElMessage.success(`已${row.status}：${row.store}`)
}

function handleBatch() {
  batchData.stores = []
  batchData.mchId = ''
  batchData.ratio = ''
  batchData.minAmount = ''
  batchData.status = '启用'
  batchVisible.value = true
}

function handleBatchSubmit() {
  batchFormRef.value?.validate((valid) => {
    if (valid) {
      tableData.value.forEach(row => {
        if (batchData.stores.includes(row.store)) {
          row.mchId = batchData.mchId
          row.ratio = batchData.ratio
          row.minAmount = batchData.minAmount
          row.status = batchData.status
          row.configTime = new Date().toLocaleString('zh-CN')
        }
      })
      ElMessage.success(`已批量配置${batchData.stores.length}个门店`)
      batchVisible.value = false
    }
  })
}
</script>
