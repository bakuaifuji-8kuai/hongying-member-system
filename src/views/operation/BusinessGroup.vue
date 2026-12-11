<template>
  <div class="page-container">
    <template v-if="showView === 'list'">
      <div class="table-container">
        <div class="filter-bar">
          <el-form :inline="true" :model="filterForm" class="filter-form">
            <el-form-item label="业务组名称">
              <el-input v-model="filterForm.groupName" placeholder="请输入业务组名称" clearable style="width: 200px" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSearch">筛选</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-form>
        </div>

        <div class="action-bar">
          <el-button type="primary" @click="handleCreate">新建业务组</el-button>
        </div>

        <el-table :data="pagedData" border stripe style="width: 100%">
          <el-table-column prop="groupName" label="业务组名称" min-width="160" />
          <el-table-column prop="leaderName" label="负责人" width="120" />
          <el-table-column prop="storeCount" label="管理门店" width="120" align="center" />
          <el-table-column prop="shopCount" label="管理店铺" width="120" align="center" />
          <el-table-column label="操作" width="160" align="center" fixed="right">
            <template #default="{ row }">
              <el-button type="primary" link size="small" @click="handleEdit(row as any)">编辑</el-button>
              <el-button type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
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
          />
        </div>
      </div>
    </template>

    <template v-else-if="showView === 'create'">
      <div class="form-container">
        <div class="form-header">
          <el-button @click="handleBack">
            <el-icon><ArrowLeft /></el-icon>返回
          </el-button>
          <h3 class="form-title">{{ isEdit ? '编辑业务组' : '新建业务组' }}</h3>
        </div>

        <el-form :model="groupForm" label-width="120px" class="group-form">
          <el-form-item label="业务组名称" required>
            <el-input v-model="groupForm.groupName" placeholder="请输入业务组名称" maxlength="50" show-word-limit style="width: 400px" />
          </el-form-item>

          <el-form-item label="负责人" required>
            <el-button type="primary" @click="handleSelectLeader">选择员工</el-button>
            <span v-if="groupForm.leader" class="selected-info">
              <el-tag closable @close="groupForm.leader = null">{{ groupForm.leader.name }} ({{ groupForm.leader.empNo }})</el-tag>
            </span>
            <span v-else class="form-tip">请选择业务组负责人</span>
          </el-form-item>

          <el-form-item label="管理门店">
            <el-button type="primary" @click="handleSelectStores">选择门店</el-button>
            <div v-if="groupForm.stores.length" class="selected-list">
              <el-tag
                v-for="store in groupForm.stores"
                :key="store.id"
                closable
                @close="removeStore(store)"
              >{{ store.name }}</el-tag>
            </div>
            <span v-else class="form-tip">请选择该业务组管理的门店</span>
          </el-form-item>

          <el-form-item label="管理店铺">
            <el-button type="primary" @click="handleSelectShops">选择店铺</el-button>
            <div v-if="groupForm.shops.length" class="selected-list">
              <el-tag
                v-for="shop in groupForm.shops"
                :key="shop.id"
                closable
                @close="removeShop(shop)"
              >{{ shop.name }}</el-tag>
            </div>
            <span v-else class="form-tip">请选择该业务组管理的店铺</span>
          
          <el-button type="success" link @click="handleDownloadTemplate">下载模版</el-button>
          <el-upload action="#" :auto-upload="false" :show-file-list="false" accept=".xlsx,.xls" style="display: inline-block; margin-left: 10px">
            <el-button type="primary" link>导入店铺</el-button>
          </el-upload>
        </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="handleSave">保存</el-button>
            <el-button @click="handleBack">取消</el-button>
          </el-form-item>
        </el-form>
      </div>
    </template>

    <el-dialog v-model="leaderDialogVisible" title="选择负责人" width="520px">
      <el-input v-model="leaderKeyword" placeholder="搜索员工姓名/工号" clearable style="width: 240px; margin-bottom: 16px" />
      <el-table :data="filteredEmployees" border highlight-current-row @current-change="handleCurrentLeader">
        <el-table-column prop="empNo" label="工号" width="100" />
        <el-table-column prop="name" label="姓名" width="120" />
        <el-table-column prop="department" label="部门" min-width="160" />
        <el-table-column prop="position" label="职位" width="120" />
      </el-table>
      <template #footer>
        <el-button @click="leaderDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmLeader">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="storeDialogVisible" title="选择管理门店" width="620px">
      <el-input v-model="storeKeyword" placeholder="搜索门店名称" clearable style="width: 240px; margin-bottom: 16px" />
      <el-table :data="filteredStores" border @selection-change="handleStoreSelect" ref="storeTableRef" height="320px">
        <el-table-column type="selection" width="50" />
        <el-table-column prop="code" label="门店编码" width="120" />
        <el-table-column prop="name" label="门店名称" min-width="180" />
        <el-table-column prop="region" label="所在区域" width="120" />
      </el-table>
      <div class="dialog-footer-info">已选择 {{ selectedStores.length }} 个门店</div>
      <template #footer>
        <el-button @click="storeDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmStores">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="shopDialogVisible" title="选择管理店铺" width="720px">
      <el-input v-model="shopKeyword" placeholder="搜索店铺编码/名称" clearable style="width: 240px; margin-bottom: 16px" />
      <el-table :data="filteredShops" border @selection-change="handleShopSelect" ref="shopTableRef" height="320px">
        <el-table-column type="selection" width="50" />
        <el-table-column prop="code" label="店铺编码" width="120" />
        <el-table-column prop="name" label="店铺名称" min-width="180" />
        <el-table-column prop="storeName" label="所属门店" width="160" />
        <el-table-column prop="businessType" label="经营分类" width="100" align="center" />
      </el-table>
      <div class="dialog-footer-info">已选择 {{ selectedShops.length }} 个店铺</div>
      <template #footer>
        <el-button @click="shopDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmShops">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ArrowLeft } from '@element-plus/icons-vue'

interface GroupItem {
  id: string
  groupName: string
  leaderId: string
  leaderName: string
  stores: { id: string; name: string }[]
  shops: { id: string; name: string }[]
  createTime: string
}

interface Employee {
  empNo: string
  name: string
  department: string
  position: string
}

interface Store {
  id: string
  code: string
  name: string
  region: string
}

interface Shop {
  id: string
  code: string
  name: string
  storeName: string
  businessType: string
}

const showView = ref<'list' | 'create'>('list')
const isEdit = ref(false)
const editingId = ref('')

const currentPage = ref(1)
const pageSize = ref(20)

const tableData = ref<GroupItem[]>([
  { id: '1', groupName: '华南营运组', leaderId: 'E001', leaderName: '张伟', stores: [{ id: 'S001', name: '洋湖水街-瑞幸咖啡' }], shops: [{ id: 'SHOP001', name: '洋湖水街-常兴旗舰店' }, { id: 'SHOP002', name: '洋湖水街-麦当劳' }], createTime: '2025-03-15 10:20:30' },
  { id: '2', groupName: '华东营运组', leaderId: 'E002', leaderName: '李娜', stores: [{ id: 'S002', name: '洋湖水街-麦当劳' }], shops: [{ id: 'SHOP003', name: '洋湖水街-百货' }], createTime: '2025-03-16 11:30:45' },
  { id: '3', groupName: '华北营运组', leaderId: 'E003', leaderName: '王芳', stores: [], shops: [], createTime: '2025-04-01 09:15:20' },
  { id: '4', groupName: '西南营运组', leaderId: 'E004', leaderName: '刘强', stores: [], shops: [], createTime: '2025-04-10 14:25:18' },
  { id: '5', groupName: '电商运营组', leaderId: 'E005', leaderName: '陈静', stores: [], shops: [{ id: 'SHOP005', name: '洋湖水街-海底捞火锅' }], createTime: '2025-05-05 16:40:55' },
])

const filterForm = reactive({ groupName: '' })

const filteredData = computed(() => {
  if (!filterForm.groupName) return tableData.value
  return tableData.value.filter(item => item.groupName.includes(filterForm.groupName))
})

const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredData.value.slice(start, start + pageSize.value).map(item => ({
    ...item,
    storeCount: item.stores.length,
    shopCount: item.shops.length,
  }))
})

function handleSearch() {
  currentPage.value = 1
}

function handleReset() {
  filterForm.groupName = ''
  currentPage.value = 1
}

const groupForm = reactive<{
  groupName: string
  leader: Employee | null
  stores: Store[]
  shops: Shop[]
}>({
  groupName: '',
  leader: null,
  stores: [],
  shops: [],
})

function resetForm() {
  groupForm.groupName = ''
  groupForm.leader = null
  groupForm.stores = []
  groupForm.shops = []
}

function handleCreate() {
  isEdit.value = false
  editingId.value = ''
  resetForm()
  showView.value = 'create'
}

function handleEdit(row: GroupItem) {
  isEdit.value = true
  editingId.value = row.id
  groupForm.groupName = row.groupName
  groupForm.leader = { empNo: row.leaderId, name: row.leaderName, department: '', position: '' }
  groupForm.stores = [...row.stores] as Store[]
  groupForm.shops = [...row.shops] as Shop[]
  showView.value = 'create'
}

function handleBack() {
  showView.value = 'list'
  resetForm()
}

function handleDelete(row: GroupItem) {
  ElMessageBox.confirm(`确认删除业务组【${row.groupName}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(item => item.id !== row.id)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleSave() {
  if (!groupForm.groupName) {
    ElMessage.warning('请输入业务组名称')
    return
  }
  if (!groupForm.leader) {
    ElMessage.warning('请选择负责人')
    return
  }
  if (isEdit.value) {
    const idx = tableData.value.findIndex(item => item.id === editingId.value)
    if (idx > -1) {
      tableData.value[idx] = {
        ...tableData.value[idx],
        groupName: groupForm.groupName,
        leaderId: groupForm.leader!.empNo,
        leaderName: groupForm.leader!.name,
        stores: groupForm.stores.map(s => ({ id: s.id, name: s.name })),
        shops: groupForm.shops.map(s => ({ id: s.id, name: s.name })),
      }
    }
  } else {
    const now = new Date()
    const timeStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`
    tableData.value.push({
      id: Date.now().toString(),
      groupName: groupForm.groupName,
      leaderId: groupForm.leader!.empNo,
      leaderName: groupForm.leader!.name,
      stores: groupForm.stores.map(s => ({ id: s.id, name: s.name })),
      shops: groupForm.shops.map(s => ({ id: s.id, name: s.name })),
      createTime: timeStr,
    })
  }
  ElMessage.success('保存成功')
  showView.value = 'list'
  resetForm()
}

const leaderDialogVisible = ref(false)
const leaderKeyword = ref('')
const employees = ref<Employee[]>([
  { empNo: 'E001', name: '张伟', department: '营运部', position: '营运经理' },
  { empNo: 'E002', name: '李娜', department: '营运部', position: '营运经理' },
  { empNo: 'E003', name: '王芳', department: '营运部', position: '区域经理' },
  { empNo: 'E004', name: '刘强', department: '营运部', position: '区域经理' },
  { empNo: 'E005', name: '陈静', department: '电商部', position: '电商经理' },
  { empNo: 'E006', name: '赵磊', department: '营运部', position: '督导' },
  { empNo: 'E007', name: '孙丽', department: '营运部', position: '督导' },
  { empNo: 'E008', name: '周鹏', department: '运营部', position: '运营专员' },
])

const filteredEmployees = computed(() => {
  if (!leaderKeyword.value) return employees.value
  const kw = leaderKeyword.value
  return employees.value.filter(e => e.name.includes(kw) || e.empNo.includes(kw))
})

const tempLeader = ref<Employee | null>(null)

function handleSelectLeader() {
  leaderKeyword.value = ''
  tempLeader.value = groupForm.leader
  leaderDialogVisible.value = true
}

function handleCurrentLeader(row: Employee | null) {
  tempLeader.value = row
}

function handleConfirmLeader() {
  if (!tempLeader.value) {
    ElMessage.warning('请选择员工')
    return
  }
  groupForm.leader = tempLeader.value
  leaderDialogVisible.value = false
}

const storeDialogVisible = ref(false)
const storeKeyword = ref('')
const storeTableRef = ref<any>()

const stores = ref<Store[]>([
  { id: 'S001', code: 'S001', name: '洋湖水街-瑞幸咖啡', region: '华南' },
  { id: 'S002', code: 'S002', name: '洋湖水街-麦当劳', region: '华南' },
  { id: 'S003', code: 'S003', name: '洋湖水街-罗森', region: '华南' },
  { id: 'S004', code: 'S004', name: '天心阁古玩城-永和大王', region: '华南' },
  { id: 'S005', code: 'S005', name: '洋湖水街(海底捞火锅)', region: '华南' },
  { id: 'S006', code: 'S006', name: '洋湖水街-喜茶', region: '华南' },
  { id: 'S007', code: 'S007', name: '洋湖水街(福田店)', region: '华南' },
  { id: 'S008', code: 'S008', name: '洋湖水街(罗湖店)', region: '华南' },
])

const filteredStores = computed(() => {
  if (!storeKeyword.value) return stores.value
  return stores.value.filter(s => s.name.includes(storeKeyword.value) || s.code.includes(storeKeyword.value))
})

const selectedStores = ref<Store[]>([])

function handleSelectStores() {
  storeKeyword.value = ''
  selectedStores.value = [...groupForm.stores] as Store[]
  storeDialogVisible.value = true
  setTimeout(() => {
    if (storeTableRef.value) {
      storeTableRef.value.clearSelection()
      selectedStores.value.forEach(s => {
        storeTableRef.value?.toggleRowSelection(s, true)
      })
    }
  }, 100)
}

function handleStoreSelect(selection: Store[]) {
  selectedStores.value = selection
}

function handleConfirmStores() {
  groupForm.stores = [...selectedStores.value]
  storeDialogVisible.value = false
}

function removeStore(store: Store) {
  groupForm.stores = groupForm.stores.filter(s => s.id !== store.id)
}

const shopDialogVisible = ref(false)
const shopKeyword = ref('')
const shopTableRef = ref<any>()

const shops = ref<Shop[]>([
  { id: 'SHOP001', code: 'SHOP001', name: '洋湖水街-常兴旗舰店', storeName: '洋湖水街-瑞幸咖啡', businessType: '百货' },
  { id: 'SHOP002', code: 'SHOP002', name: '洋湖水街-麦当劳', storeName: '洋湖水街-麦当劳', businessType: '购物中心' },
  { id: 'SHOP003', code: 'SHOP003', name: '洋湖水街-百货', storeName: '洋湖水街-罗森', businessType: '百货' },
  { id: 'SHOP004', code: 'SHOP004', name: '天心阁古玩城-龙城超市', storeName: '天心阁古玩城-永和大王', businessType: '超市' },
  { id: 'SHOP005', code: 'SHOP005', name: '洋湖水街-海底捞火锅', storeName: '洋湖水街(海底捞火锅)', businessType: '百货' },
  { id: 'SHOP006', code: 'SHOP006', name: '天心阁古玩城-龙华便利店', storeName: '洋湖水街-瑞幸咖啡', businessType: '便利店' },
  { id: 'SHOP007', code: 'SHOP007', name: '洋湖水街购物中心', storeName: '洋湖水街-麦当劳', businessType: '购物中心' },
  { id: 'SHOP008', code: 'SHOP008', name: '天心阁古玩城-百货', storeName: '洋湖水街-罗森', businessType: '百货' },
  { id: 'SHOP009', code: 'SHOP009', name: '天心阁古玩城-宝安超市', storeName: '天心阁古玩城-永和大王', businessType: '超市' },
  { id: 'SHOP010', code: 'SHOP010', name: '洋湖水街-奈雪的茶', storeName: '洋湖水街(海底捞火锅)', businessType: '百货' },
])

const filteredShops = computed(() => {
  if (!shopKeyword.value) return shops.value
  return shops.value.filter(s => s.name.includes(shopKeyword.value) || s.code.includes(shopKeyword.value))
})

const selectedShops = ref<Shop[]>([])

function handleSelectShops() {
  shopKeyword.value = ''
  selectedShops.value = [...groupForm.shops] as Shop[]
  shopDialogVisible.value = true
  setTimeout(() => {
    if (shopTableRef.value) {
      shopTableRef.value.clearSelection()
      selectedShops.value.forEach(s => {
        shopTableRef.value?.toggleRowSelection(s, true)
      })
    }
  }, 100)
}

function handleShopSelect(selection: Shop[]) {
  selectedShops.value = selection
}

function handleConfirmShops() {
  groupForm.shops = [...selectedShops.value]
  shopDialogVisible.value = false
}

function removeShop(shop: Shop) {
  groupForm.shops = groupForm.shops.filter(s => s.id !== shop.id)
}

function handleDownloadTemplate() {
  ElMessage.success('模版下载成功')
}
</script>

<style scoped lang="scss">
.table-container {
  background: #fff;
  padding: 16px;
  border-radius: 4px;
}

.filter-bar {
  background: #fff;
  padding: 16px;
  border-radius: 4px;
  margin-bottom: 16px;
}

.action-bar {
  margin-bottom: 16px;
}

.pagination-wrap {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}

.form-container {
  background: #fff;
  padding: 24px 32px;
  border-radius: 4px;
  max-width: 900px;
  margin: 0 auto;
}

.form-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid #ebeef5;
  margin-bottom: 24px;

  .el-button {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
}

.form-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #303133;
}

.group-form {
  max-width: 700px;
}

.selected-info {
  margin-left: 12px;
}

.selected-list {
  margin-left: 12px;
  display: inline-flex;
  gap: 6px;
  flex-wrap: wrap;
  max-width: 500px;
}

.form-tip {
  margin-left: 12px;
  color: #909399;
  font-size: 13px;
}

.dialog-footer-info {
  margin-top: 12px;
  color: #606266;
  font-size: 13px;
}
</style>