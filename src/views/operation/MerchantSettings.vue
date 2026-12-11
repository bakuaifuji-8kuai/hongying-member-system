<template>
  <div class="page-container">
    <el-alert
      type="warning"
      :closable="false"
      show-icon
      class="tip-alert"
    >
      <template #title>
        请谨慎操作，添加销售上报店铺后，不可删除，可关闭商户的销售上报
      </template>
    </el-alert>

    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm" class="filter-form">
        <el-form-item label="店铺编码">
          <el-input v-model="filterForm.shopCode" placeholder="请输入店铺编码" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="店铺名称">
          <el-input v-model="filterForm.shopName" placeholder="请输入店铺名称" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="供应商">
          <el-select v-model="filterForm.supplier" placeholder="请选择供应商" clearable style="width: 180px">
            <el-option v-for="su in supplierOptions" :key="su.value" :label="su.label" :value="su.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="所属门店">
          <el-select v-model="filterForm.store" placeholder="请选择所属门店" clearable style="width: 180px">
            <el-option v-for="s in storeOptions" :key="s.value" :label="s.label" :value="s.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="店铺分组">
          <el-select v-model="filterForm.group" placeholder="请选择店铺分组" clearable style="width: 180px">
            <el-option v-for="g in groupOptions" :key="g.value" :label="g.label" :value="g.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="品牌">
          <el-select v-model="filterForm.brand" placeholder="请选择品牌" clearable style="width: 180px">
            <el-option v-for="b in brandOptions" :key="b.value" :label="b.label" :value="b.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="经营分类">
          <el-select v-model="filterForm.businessType" placeholder="请选择经营分类" clearable style="width: 180px">
            <el-option v-for="b in businessTypeOptions" :key="b.value" :label="b.label" :value="b.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="店铺状态">
          <el-select v-model="filterForm.status" placeholder="请选择店铺状态" clearable style="width: 180px">
            <el-option label="启用" :value="1" />
            <el-option label="禁用" :value="0" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="table-container">
      <div class="action-bar">
        <el-button type="primary" @click="handleAddShop">添加销售上报店铺</el-button>
        <el-button @click="handleBatchSetup">批量设置上报信息</el-button>
        <div class="action-right">
          <el-button type="success" @click="handleExport">导出</el-button>
          <el-button type="info" @click="handleExportHistory">导出历史</el-button>
        </div>
      </div>

      <el-table :data="pagedData" border stripe v-loading="loading" style="width: 100%" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="50" />
        <el-table-column prop="shopCode" label="店铺编码" width="120" />
        <el-table-column prop="shopName" label="店铺名称" min-width="180" />
        <el-table-column prop="storeName" label="所属门店" min-width="160" />
        <el-table-column prop="status" label="店铺状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'info'">{{ row.status === 1 ? '启用' : '禁用' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="reportEnabled" label="销售上报" width="120" align="center">
          <template #default="{ row }">
            <el-switch
              v-model="row.reportEnabled"
              :active-value="true"
              :inactive-value="false"
              @change="(val: string | number | boolean) => handleToggleReport(row as any, val as boolean)"
            />
          </template>
        </el-table-column>
        <el-table-column prop="salesMinLimit" label="销售额下限" width="140" align="right">
          <template #default="{ row }">
            <span class="amount-text">¥{{ row.salesMinLimit.toLocaleString() }}</span>
            <el-button type="primary" link size="small" @click="handleEditLimit(row as any)">编辑</el-button>
          </template>
        </el-table-column>
        <el-table-column prop="salesMaxLimit" label="销售额上限" width="140" align="right">
          <template #default="{ row }">
            <span class="amount-text">¥{{ row.salesMaxLimit.toLocaleString() }}</span>
            <el-button type="primary" link size="small" @click="handleEditLimit(row as any)">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-wrap">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :total="filteredData.length"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </div>

    <el-dialog v-model="addDialogVisible" title="添加销售上报店铺" width="720px">
      <el-form :model="addForm" label-width="100px">
        <el-form-item label="选择店铺">
          <el-input v-model="addForm.keyword" placeholder="搜索店铺编码/名称" clearable style="width: 240px; margin-right: 12px" />
        </el-form-item>
        <el-table :data="filteredAddShops" border height="320px" @selection-change="handleAddShopSelect" ref="addTableRef">
          <el-table-column type="selection" width="50" />
          <el-table-column prop="shopCode" label="店铺编码" width="120" />
          <el-table-column prop="shopName" label="店铺名称" min-width="160" />
          <el-table-column prop="storeName" label="所属门店" min-width="140" />
          <el-table-column prop="businessType" label="经营分类" width="100" align="center" />
          <el-table-column prop="hasReport" label="销售上报" width="100" align="center">
            <template #default="{ row }">
              <el-tag :type="row.hasReport ? 'warning' : 'info'" size="small">{{ row.hasReport ? '已开通' : '未开通' }}</el-tag>
            </template>
          </el-table-column>
        </el-table>
        <div class="selected-count">已选择 {{ selectedAddShops.length }} 个店铺</div>
      </el-form>
      <template #footer>
        <el-button @click="addDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmAdd">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="limitDialogVisible" title="编辑销售额上下限" width="400px">
      <el-form :model="limitForm" label-width="100px">
        <el-form-item label="店铺名称">
          <span>{{ limitForm.shopName }}</span>
        </el-form-item>
        <el-form-item label="销售额下限">
          <el-input-number
            v-model="limitForm.salesMinLimit"
            :min="0"
            :max="99999999"
            :precision="2"
            :step="1000"
            controls-position="right"
            style="width: 200px"
          />
          <span class="form-tip">元/日</span>
        </el-form-item>
        <el-form-item label="销售额上限">
          <el-input-number
            v-model="limitForm.salesMaxLimit"
            :min="0"
            :max="99999999"
            :precision="2"
            :step="1000"
            controls-position="right"
            style="width: 200px"
          />
          <span class="form-tip">元/日</span>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="limitDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmLimit">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="batchDialogVisible" title="批量设置上报信息" width="500px">
      <el-form :model="batchForm" label-width="120px">
        <el-form-item label="已选店铺数">
          <span>{{ selectedShops.length }}</span>
        </el-form-item>
        <el-form-item label="销售上报">
          <el-switch v-model="batchForm.reportEnabled" :active-value="true" :inactive-value="false" />
        </el-form-item>
        <el-form-item label="销售额下限">
          <el-input-number
            v-model="batchForm.salesMinLimit"
            :min="0"
            :max="99999999"
            :precision="2"
            :step="1000"
            controls-position="right"
            style="width: 200px"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="batchDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmBatch">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

interface FilterForm {
  shopCode: string
  shopName: string
  supplier: string
  store: string
  group: string
  brand: string
  businessType: string
  status: number | ''
}

interface ShopItem {
  id: string
  shopCode: string
  shopName: string
  supplier: string
  storeName: string
  groupName: string
  brand: string
  businessType: string
  status: number
  reportEnabled: boolean
  salesMinLimit: number
  salesMaxLimit: number
  hasReport?: boolean
}

const storeOptions = [
  { label: '洋湖水街-瑞幸咖啡', value: 'S001' },
  { label: '洋湖水街-麦当劳', value: 'S002' },
  { label: '洋湖水街-罗森', value: 'S003' },
  { label: '天心阁古玩城-永和大王', value: 'S004' },
  { label: '洋湖水街(海底捞火锅)', value: 'S005' },
]

const groupOptions = [
  { label: '华南营运组', value: '华南营运组' },
  { label: '华东营运组', value: '华东营运组' },
  { label: '华北营运组', value: '华北营运组' },
  { label: '西南营运组', value: '西南营运组' },
]

const businessTypeOptions = [
  { label: '百货', value: '百货' },
  { label: '超市', value: '超市' },
  { label: '购物中心', value: '购物中心' },
  { label: '便利店', value: '便利店' },
]

const supplierOptions = [
  { label: '供应商A', value: '供应商A' },
  { label: '供应商B', value: '供应商B' },
  { label: '供应商C', value: '供应商C' },
]

const brandOptions = [
  { label: '品牌A', value: '品牌A' },
  { label: '品牌B', value: '品牌B' },
  { label: '品牌C', value: '品牌C' },
  { label: '品牌D', value: '品牌D' },
]

const filterForm = reactive<FilterForm>({
  shopCode: '',
  shopName: '',
  supplier: '',
  store: '',
  group: '',
  brand: '',
  businessType: '',
  status: '',
})

const loading = ref(false)
const currentPage = ref(1)
const pageSize = ref(20)
const selectedShops = ref<ShopItem[]>([])

const tableData = ref<ShopItem[]>([
  { id: '1', shopCode: 'SHOP001', shopName: '洋湖水街-常兴旗舰店', supplier: '供应商A', storeName: '洋湖水街-瑞幸咖啡', groupName: '华南营运组', brand: '品牌A', businessType: '百货', status: 1, reportEnabled: true, salesMinLimit: 50000, salesMaxLimit: 80000 },
  { id: '2', shopCode: 'SHOP002', shopName: '洋湖水街-麦当劳', supplier: '供应商B', storeName: '洋湖水街-麦当劳', groupName: '华南营运组', brand: '品牌B', businessType: '购物中心', status: 1, reportEnabled: true, salesMinLimit: 80000, salesMaxLimit: 120000 },
  { id: '3', shopCode: 'SHOP003', shopName: '洋湖水街-百货', supplier: '供应商A', storeName: '洋湖水街-罗森', groupName: '华南营运组', brand: '品牌C', businessType: '百货', status: 1, reportEnabled: false, salesMinLimit: 60000, salesMaxLimit: 100000 },
  { id: '4', shopCode: 'SHOP004', shopName: '天心阁古玩城-龙城超市', supplier: '供应商C', storeName: '天心阁古玩城-永和大王', groupName: '华南营运组', brand: '品牌A', businessType: '超市', status: 1, reportEnabled: true, salesMinLimit: 30000, salesMaxLimit: 60000 },
  { id: '5', shopCode: 'SHOP005', shopName: '洋湖水街-海底捞火锅', supplier: '供应商B', storeName: '洋湖水街(海底捞火锅)', groupName: '华南营运组', brand: '品牌D', businessType: '百货', status: 0, reportEnabled: false, salesMinLimit: 40000, salesMaxLimit: 70000 },
  { id: '6', shopCode: 'SHOP006', shopName: '天心阁古玩城-龙华便利店', supplier: '供应商A', storeName: '洋湖水街-瑞幸咖啡', groupName: '华南营运组', brand: '品牌A', businessType: '便利店', status: 1, reportEnabled: true, salesMinLimit: 10000, salesMaxLimit: 30000 },
  { id: '7', shopCode: 'SHOP007', shopName: '洋湖水街购物中心', supplier: '供应商C', storeName: '洋湖水街-麦当劳', groupName: '华南营运组', brand: '品牌B', businessType: '购物中心', status: 1, reportEnabled: true, salesMinLimit: 75000, salesMaxLimit: 110000 },
  { id: '8', shopCode: 'SHOP008', shopName: '天心阁古玩城-百货', supplier: '供应商B', storeName: '洋湖水街-罗森', groupName: '华南营运组', brand: '品牌C', businessType: '百货', status: 1, reportEnabled: true, salesMinLimit: 55000, salesMaxLimit: 90000 },
  { id: '9', shopCode: 'SHOP009', shopName: '天心阁古玩城-宝安超市', supplier: '供应商A', storeName: '天心阁古玩城-永和大王', groupName: '华南营运组', brand: '品牌D', businessType: '超市', status: 1, reportEnabled: false, salesMinLimit: 25000, salesMaxLimit: 50000 },
  { id: '10', shopCode: 'SHOP010', shopName: '洋湖水街-奈雪的茶', supplier: '供应商C', storeName: '洋湖水街(海底捞火锅)', groupName: '华南营运组', brand: '品牌A', businessType: '百货', status: 0, reportEnabled: false, salesMinLimit: 35000, salesMaxLimit: 65000 },
])

const filteredData = computed(() => {
  return tableData.value.filter(item => {
    if (filterForm.shopCode && !item.shopCode.includes(filterForm.shopCode)) return false
    if (filterForm.shopName && !item.shopName.includes(filterForm.shopName)) return false
    if (filterForm.supplier && item.supplier !== filterForm.supplier) return false
    if (filterForm.store && item.storeName !== storeOptions.find(s => s.value === filterForm.store)?.label) return false
    if (filterForm.group && item.groupName !== filterForm.group) return false
    if (filterForm.brand && item.brand !== filterForm.brand) return false
    if (filterForm.businessType && item.businessType !== filterForm.businessType) return false
    if (filterForm.status !== '' && item.status !== filterForm.status) return false
    return true
  })
})

const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredData.value.slice(start, start + pageSize.value)
})

function handleSearch() {
  currentPage.value = 1
  ElMessage.success('筛选完成')
}

function handleReset() {
  filterForm.shopCode = ''
  filterForm.shopName = ''
  filterForm.supplier = ''
  filterForm.store = ''
  filterForm.group = ''
  filterForm.brand = ''
  filterForm.businessType = ''
  filterForm.status = ''
  currentPage.value = 1
}

function handleSizeChange(val: number) {
  pageSize.value = val
  currentPage.value = 1
}

function handlePageChange(val: number) {
  currentPage.value = val
}

function handleSelectionChange(selection: ShopItem[]) {
  selectedShops.value = selection
}

function handleToggleReport(row: ShopItem, val: boolean) {
  if (!val) {
    ElMessageBox.confirm(`确认关闭店铺【${row.shopName}】的销售上报吗?关闭后该店铺将无法进行销售上报。`, '提示', { type: 'warning' })
      .then(() => {
        ElMessage.success('已关闭销售上报')
      })
      .catch(() => {
        row.reportEnabled = true
      })
  } else {
    ElMessage.success(`已开启店铺【${row.shopName}】的销售上报`)
  }
}

const addDialogVisible = ref(false)
const addTableRef = ref<any>()
const addForm = reactive({ keyword: '' })
const selectedAddShops = ref<ShopItem[]>([])

const allShops = ref<ShopItem[]>([
  { id: '101', shopCode: 'SHOP101', shopName: '天心阁古玩城-CoCo都可茶饮', supplier: '供应商A', storeName: '洋湖水街-瑞幸咖啡', groupName: '华南营运组', brand: '品牌A', businessType: '百货', status: 1, reportEnabled: false, salesMinLimit: 0, salesMaxLimit: 0, hasReport: false },
  { id: '102', shopCode: 'SHOP102', shopName: '洋湖水街-盐田店', supplier: '供应商B', storeName: '洋湖水街-麦当劳', groupName: '华南营运组', brand: '品牌B', businessType: '超市', status: 1, reportEnabled: false, salesMinLimit: 0, salesMaxLimit: 0, hasReport: false },
  { id: '103', shopCode: 'SHOP103', shopName: '洋湖水街-瑞幸咖啡', supplier: '供应商C', storeName: '洋湖水街-罗森', groupName: '华南营运组', brand: '品牌C', businessType: '购物中心', status: 1, reportEnabled: false, salesMinLimit: 0, salesMaxLimit: 0, hasReport: false },
  { id: '104', shopCode: 'SHOP104', shopName: '天心阁古玩城-坪山店', supplier: '供应商A', storeName: '天心阁古玩城-永和大王', groupName: '华南营运组', brand: '品牌D', businessType: '便利店', status: 1, reportEnabled: false, salesMinLimit: 0, salesMaxLimit: 0, hasReport: false },
  { id: '105', shopCode: 'SHOP105', shopName: '洋湖水街-大鹏店', supplier: '供应商B', storeName: '洋湖水街(海底捞火锅)', groupName: '华南营运组', brand: '品牌A', businessType: '百货', status: 1, reportEnabled: false, salesMinLimit: 0, salesMaxLimit: 0, hasReport: false },
  ...tableData.value.map(s => ({ ...s, hasReport: s.reportEnabled })),
])

const filteredAddShops = computed(() => {
  if (!addForm.keyword) return allShops.value
  return allShops.value.filter(s => s.shopCode.includes(addForm.keyword) || s.shopName.includes(addForm.keyword))
})

function handleAddShop() {
  addForm.keyword = ''
  selectedAddShops.value = []
  addDialogVisible.value = true
  setTimeout(() => {
    if (addTableRef.value) addTableRef.value.clearSelection()
  }, 100)
}

function handleAddShopSelect(selection: ShopItem[]) {
  selectedAddShops.value = selection
}

function handleConfirmAdd() {
  const newShops = selectedAddShops.value.filter(s => !tableData.value.find(t => t.id === s.id))
  if (newShops.length === 0) {
    ElMessage.warning('没有新的店铺需要添加')
    addDialogVisible.value = false
    return
  }
  newShops.forEach(s => {
    tableData.value.push({ ...s, reportEnabled: true, salesMinLimit: s.salesMinLimit || 0, salesMaxLimit: s.salesMaxLimit || 0 })
  })
  addDialogVisible.value = false
  ElMessage.success(`已添加 ${newShops.length} 个店铺`)
}

const limitDialogVisible = ref(false)
const limitForm = reactive<{ shopName: string; salesMinLimit: number; salesMaxLimit: number }>({ shopName: '', salesMinLimit: 0, salesMaxLimit: 0 })
let editingShop: ShopItem | null = null

function handleEditLimit(row: ShopItem) {
  editingShop = row
  limitForm.shopName = row.shopName
  limitForm.salesMinLimit = row.salesMinLimit
  limitForm.salesMaxLimit = row.salesMaxLimit
  limitDialogVisible.value = true
}

function handleConfirmLimit() {
  if (editingShop) {
    editingShop.salesMinLimit = limitForm.salesMinLimit
    editingShop.salesMaxLimit = limitForm.salesMaxLimit
  }
  limitDialogVisible.value = false
  ElMessage.success('修改成功')
}

const batchDialogVisible = ref(false)
const batchForm = reactive({ reportEnabled: true, salesMinLimit: 0 })

function handleBatchSetup() {
  if (selectedShops.value.length === 0) {
    ElMessage.warning('请先选择店铺')
    return
  }
  batchForm.reportEnabled = true
  batchForm.salesMinLimit = 0
  batchDialogVisible.value = true
}

function handleConfirmBatch() {
  selectedShops.value.forEach(s => {
    s.reportEnabled = batchForm.reportEnabled
    if (batchForm.salesMinLimit > 0) s.salesMinLimit = batchForm.salesMinLimit
  })
  batchDialogVisible.value = false
  ElMessage.success(`已批量更新 ${selectedShops.value.length} 个店铺`)
}

function handleExport() {
  ElMessage.success('正在导出，请稍候...')
}

function handleExportHistory() {
  ElMessage.info('查看导出历史')
}
</script>

<style scoped lang="scss">
.tip-alert {
  margin-bottom: 16px;
}

.filter-bar {
  background: #fff;
  padding: 16px;
  border-radius: 4px;
  margin-bottom: 16px;
}

.filter-form {
  display: flex;
  flex-wrap: wrap;
}

.table-container {
  background: #fff;
  padding: 16px;
  border-radius: 4px;
}

.action-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  flex-wrap: wrap;

  .action-right {
    margin-left: auto;
    display: flex;
    gap: 12px;
    align-items: center;
  }
}

.pagination-wrap {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}

.amount-text {
  font-weight: 600;
  color: #303133;
  margin-right: 8px;
}

.form-tip {
  margin-left: 12px;
  color: #909399;
  font-size: 13px;
}

.selected-count {
  margin-top: 12px;
  color: #606266;
  font-size: 13px;
}
</style>