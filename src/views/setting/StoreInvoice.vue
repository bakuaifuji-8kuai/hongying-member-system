<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="门店">
          <el-select v-model="filterForm.store" placeholder="全部门店" clearable style="width: 220px">
            <el-option v-for="s in storeOptions" :key="s.value" :label="s.label" :value="s.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="企业税号">
          <el-select v-model="filterForm.taxNo" placeholder="全部税号" clearable style="width: 220px">
            <el-option v-for="t in taxNumberOptions" :key="t.value" :label="t.label" :value="t.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="顾客端开票">
          <el-select v-model="filterForm.customerInvoice" placeholder="全部" clearable style="width: 140px">
            <el-option label="已开启" value="已开启" />
            <el-option label="未开启" value="未开启" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filterForm.status" placeholder="请选择状态" clearable style="width: 140px">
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
          <el-icon><component :is="'SetUp'" /></el-icon>批量设置
        </el-button>
      </div>
      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="store" label="门店" min-width="170" />
        <el-table-column prop="taxNoName" label="企业税号" min-width="180" />
        <el-table-column prop="defaultTaxNo" label="默认税号" width="180" />
        <el-table-column prop="invoiceShops" label="可开票店铺" min-width="180">
          <template #default="{ row }">
            <span>{{ (row.invoiceShops as string[]).join('、') || '-' }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="invoiceType" label="开票类型" width="130" />
        <el-table-column prop="autoInvoice" label="自动开票" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.autoInvoice === '是' ? 'success' : 'info'" size="small">{{ row.autoInvoice }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="customerInvoice" label="顾客端开票" width="120" align="center">
          <template #default="{ row }">
            <el-tag :type="row.customerInvoice === '已开启' ? 'success' : 'info'" size="small">{{ row.customerInvoice }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="90" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === '启用' ? 'success' : 'danger'" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleEdit(row as StoreInvoiceItem)">编辑</el-button>
            <el-button type="danger" link size="small" @click="handleToggle(row as StoreInvoiceItem)">{{ row.status === '启用' ? '停用' : '启用' }}</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="editVisible" title="编辑门店开票设置" width="560px">
      <el-form ref="editFormRef" :model="editData" :rules="editRules" label-width="120px">
        <el-form-item label="门店" prop="store">
          <el-select v-model="editData.store" disabled placeholder="请选择门店" style="width: 100%">
            <el-option v-for="s in storeOptions" :key="s.value" :label="s.label" :value="s.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="企业税号" prop="taxNoName">
          <el-select v-model="editData.taxNoName" placeholder="请选择企业税号" style="width: 100%">
            <el-option v-for="t in taxNumberOptions" :key="t.value" :label="t.label" :value="t.value" />
          </el-select>
          <span class="form-tip">可选税号来源于【电子发票】-【税号管理】</span>
        </el-form-item>
        <el-form-item label="可开票店铺" prop="invoiceShops">
          <el-select v-model="editData.invoiceShops" multiple placeholder="请选择可开票店铺" style="width: 100%">
            <el-option v-for="s in shopOptions" :key="s" :label="s" :value="s" />
          </el-select>
          <span class="form-tip">当商城为关闭状态时，无店铺可选</span>
        </el-form-item>
        <el-form-item label="默认税号" prop="defaultTaxNo">
          <el-input v-model="editData.defaultTaxNo" placeholder="请输入默认税号" />
        </el-form-item>
        <el-form-item label="开票类型" prop="invoiceType">
          <el-select v-model="editData.invoiceType" placeholder="请选择开票类型" style="width: 100%">
            <el-option label="企业发票" value="企业发票" />
            <el-option label="增值税专票" value="增值税专票" />
            <el-option label="个人发票" value="个人发票" />
          </el-select>
        </el-form-item>
        <el-form-item label="自动开票">
          <el-radio-group v-model="editData.autoInvoice">
            <el-radio label="是">是</el-radio>
            <el-radio label="否">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="顾客端开票">
          <el-switch
            v-model="editData.customerInvoice"
            active-value="已开启"
            inactive-value="未开启"
            active-text="开启"
            inactive-text="关闭"
          />
          <span class="form-tip">开启后顾客端在线上商城满足开票条件的店铺可获取开票入口</span>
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

    <el-dialog v-model="batchVisible" title="批量设置" width="560px">
      <el-form ref="batchFormRef" :model="batchData" :rules="batchRules" label-width="120px">
        <el-form-item label="选择门店" prop="stores">
          <el-select v-model="batchData.stores" multiple placeholder="请选择门店" style="width: 100%">
            <el-option v-for="s in storeOptions" :key="s.value" :label="s.label" :value="s.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="企业税号" prop="taxNoName">
          <el-select v-model="batchData.taxNoName" placeholder="请选择企业税号" style="width: 100%">
            <el-option v-for="t in taxNumberOptions" :key="t.value" :label="t.label" :value="t.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="可开票店铺" prop="invoiceShops">
          <el-select v-model="batchData.invoiceShops" multiple placeholder="请选择可开票店铺" style="width: 100%">
            <el-option v-for="s in shopOptions" :key="s" :label="s" :value="s" />
          </el-select>
        </el-form-item>
        <el-form-item label="默认税号" prop="defaultTaxNo">
          <el-input v-model="batchData.defaultTaxNo" placeholder="请输入默认税号" />
        </el-form-item>
        <el-form-item label="开票类型" prop="invoiceType">
          <el-select v-model="batchData.invoiceType" placeholder="请选择开票类型" style="width: 100%">
            <el-option label="企业发票" value="企业发票" />
            <el-option label="增值税专票" value="增值税专票" />
            <el-option label="个人发票" value="个人发票" />
          </el-select>
        </el-form-item>
        <el-form-item label="自动开票">
          <el-radio-group v-model="batchData.autoInvoice">
            <el-radio label="是">是</el-radio>
            <el-radio label="否">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="顾客端开票">
          <el-switch
            v-model="batchData.customerInvoice"
            active-value="已开启"
            inactive-value="未开启"
            active-text="开启"
            inactive-text="关闭"
          />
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

interface StoreInvoiceItem {
  id: number
  store: string
  taxNoName: string
  defaultTaxNo: string
  invoiceShops: string[]
  invoiceType: string
  autoInvoice: string
  customerInvoice: string
  status: string
}

const filterForm = reactive({ store: '', taxNo: '', customerInvoice: '', status: '' })

const storeOptions = [
  { label: '天心阁古玩城-CoCo都可茶饮', value: '天心阁古玩城-CoCo都可茶饮' },
  { label: '洋湖水街-海底捞火锅', value: '洋湖水街-海底捞火锅' },
  { label: '洋湖水街-瑞幸咖啡', value: '洋湖水街-瑞幸咖啡' },
  { label: '洋湖水街-星巴克咖啡', value: '洋湖水街-星巴克咖啡' },
  { label: '天心阁古玩城-永和大王', value: '天心阁古玩城-永和大王' },
  { label: '天心阁古玩城-吉野家', value: '天心阁古玩城-吉野家' },
  { label: '天心阁古玩城-库迪咖啡', value: '天心阁古玩城-库迪咖啡' },
  { label: '天心阁古玩城-罗森', value: '天心阁古玩城-罗森' },
]

const taxNumberOptions = [
  { label: '泓盈商管商业管理有限公司（914403001923560123）', value: '泓盈商管商业管理有限公司' },
  { label: '泓盈商管华南分公司（91440300MA5G8ABC01）', value: '泓盈商管华南分公司' },
  { label: '泓盈商管华东分公司（91310000MA1FLDEF02）', value: '泓盈商管华东分公司' },
  { label: '泓盈商管华北分公司（91110105MA00GHIJ03）', value: '泓盈商管华北分公司' },
]

const shopOptions = ['商城旗舰店', '超市线上店', '积分商城店', '外卖专营店']

const tableData = ref<StoreInvoiceItem[]>([
  { id: 1, store: '天心阁古玩城-CoCo都可茶饮', taxNoName: '泓盈商管商业管理有限公司', defaultTaxNo: '914403001923560123', invoiceShops: ['商城旗舰店', '超市线上店'], invoiceType: '企业发票', autoInvoice: '是', customerInvoice: '已开启', status: '启用' },
  { id: 2, store: '洋湖水街-海底捞火锅', taxNoName: '泓盈商管华南分公司', defaultTaxNo: '91440300MA5G8ABC01', invoiceShops: ['商城旗舰店'], invoiceType: '增值税专票', autoInvoice: '否', customerInvoice: '未开启', status: '启用' },
  { id: 3, store: '洋湖水街-瑞幸咖啡', taxNoName: '泓盈商管商业管理有限公司', defaultTaxNo: '914403001923560123', invoiceShops: ['商城旗舰店', '积分商城店'], invoiceType: '企业发票', autoInvoice: '是', customerInvoice: '已开启', status: '启用' },
  { id: 4, store: '洋湖水街-星巴克咖啡', taxNoName: '泓盈商管华南分公司', defaultTaxNo: '91440300MA5G8ABC01', invoiceShops: [], invoiceType: '个人发票', autoInvoice: '否', customerInvoice: '未开启', status: '停用' },
  { id: 5, store: '天心阁古玩城-永和大王', taxNoName: '泓盈商管商业管理有限公司', defaultTaxNo: '914403001923560123', invoiceShops: ['商城旗舰店', '超市线上店', '外卖专营店'], invoiceType: '企业发票', autoInvoice: '是', customerInvoice: '已开启', status: '启用' },
  { id: 6, store: '天心阁古玩城-吉野家', taxNoName: '泓盈商管华南分公司', defaultTaxNo: '91440300MA5G8ABC01', invoiceShops: ['商城旗舰店'], invoiceType: '增值税专票', autoInvoice: '否', customerInvoice: '未开启', status: '启用' },
  { id: 7, store: '天心阁古玩城-库迪咖啡', taxNoName: '泓盈商管华东分公司', defaultTaxNo: '91310000MA1FLDEF02', invoiceShops: ['商城旗舰店', '积分商城店'], invoiceType: '企业发票', autoInvoice: '是', customerInvoice: '已开启', status: '启用' },
  { id: 8, store: '天心阁古玩城-罗森', taxNoName: '泓盈商管华北分公司', defaultTaxNo: '91110105MA00GHIJ03', invoiceShops: [], invoiceType: '个人发票', autoInvoice: '否', customerInvoice: '未开启', status: '停用' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (filterForm.store) list = list.filter(i => i.store === filterForm.store)
  if (filterForm.taxNo) list = list.filter(i => i.taxNoName === filterForm.taxNo)
  if (filterForm.customerInvoice) list = list.filter(i => i.customerInvoice === filterForm.customerInvoice)
  if (filterForm.status) list = list.filter(i => i.status === filterForm.status)
  return list
})

const editVisible = ref(false)
const editFormRef = ref<FormInstance>()
const currentRow = ref<StoreInvoiceItem>()
const editData = reactive({
  store: '',
  taxNoName: '',
  defaultTaxNo: '',
  invoiceShops: [] as string[],
  invoiceType: '',
  autoInvoice: '是',
  customerInvoice: '未开启',
  status: '启用',
})

const editRules: FormRules = {
  store: [{ required: true, message: '请选择门店', trigger: 'change' }],
  taxNoName: [{ required: true, message: '请选择企业税号', trigger: 'change' }],
  defaultTaxNo: [{ required: true, message: '请输入默认税号', trigger: 'blur' }],
  invoiceType: [{ required: true, message: '请选择开票类型', trigger: 'change' }],
}

const batchVisible = ref(false)
const batchFormRef = ref<FormInstance>()
const batchData = reactive({
  stores: [] as string[],
  taxNoName: '',
  defaultTaxNo: '',
  invoiceShops: [] as string[],
  invoiceType: '',
  autoInvoice: '是',
  customerInvoice: '未开启',
  status: '启用',
})

const batchRules: FormRules = {
  stores: [{ required: true, message: '请选择门店', trigger: 'change' }],
  taxNoName: [{ required: true, message: '请选择企业税号', trigger: 'change' }],
  defaultTaxNo: [{ required: true, message: '请输入默认税号', trigger: 'blur' }],
  invoiceType: [{ required: true, message: '请选择开票类型', trigger: 'change' }],
}

function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() { filterForm.store = ''; filterForm.taxNo = ''; filterForm.customerInvoice = ''; filterForm.status = '' }

function handleEdit(row: StoreInvoiceItem) {
  currentRow.value = row
  editData.store = row.store
  editData.taxNoName = row.taxNoName
  editData.defaultTaxNo = row.defaultTaxNo
  editData.invoiceShops = [...row.invoiceShops]
  editData.invoiceType = row.invoiceType
  editData.autoInvoice = row.autoInvoice
  editData.customerInvoice = row.customerInvoice
  editData.status = row.status
  editVisible.value = true
}

function handleEditSubmit() {
  editFormRef.value?.validate((valid) => {
    if (valid && currentRow.value) {
      currentRow.value.taxNoName = editData.taxNoName
      currentRow.value.defaultTaxNo = editData.defaultTaxNo
      currentRow.value.invoiceShops = [...editData.invoiceShops]
      currentRow.value.invoiceType = editData.invoiceType
      currentRow.value.autoInvoice = editData.autoInvoice
      currentRow.value.customerInvoice = editData.customerInvoice
      currentRow.value.status = editData.status
      ElMessage.success('编辑成功')
      editVisible.value = false
    }
  })
}

function handleToggle(row: StoreInvoiceItem) {
  row.status = row.status === '启用' ? '停用' : '启用'
  ElMessage.success(`已${row.status}：${row.store}`)
}

function handleBatch() {
  batchData.stores = []
  batchData.taxNoName = ''
  batchData.defaultTaxNo = ''
  batchData.invoiceShops = []
  batchData.invoiceType = ''
  batchData.autoInvoice = '是'
  batchData.customerInvoice = '未开启'
  batchData.status = '启用'
  batchVisible.value = true
}

function handleBatchSubmit() {
  batchFormRef.value?.validate((valid) => {
    if (valid) {
      tableData.value.forEach(row => {
        if (batchData.stores.includes(row.store)) {
          row.taxNoName = batchData.taxNoName
          row.defaultTaxNo = batchData.defaultTaxNo
          row.invoiceShops = [...batchData.invoiceShops]
          row.invoiceType = batchData.invoiceType
          row.autoInvoice = batchData.autoInvoice
          row.customerInvoice = batchData.customerInvoice
          row.status = batchData.status
        }
      })
      ElMessage.success(`已批量设置${batchData.stores.length}个门店`)
      batchVisible.value = false
    }
  })
}
</script>

<style scoped lang="scss">
.form-tip {
  display: block;
  color: #909399;
  font-size: 12px;
  line-height: 1.6;
}
</style>
