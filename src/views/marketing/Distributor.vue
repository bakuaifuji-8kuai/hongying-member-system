<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="分销员姓名">
          <el-input v-model="filterForm.name" placeholder="请输入分销员姓名" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model="filterForm.phone" placeholder="请输入手机号" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="等级">
          <el-select v-model="filterForm.level" placeholder="请选择等级" clearable style="width: 140px">
            <el-option label="金牌分销员" value="金牌分销员" />
            <el-option label="银牌分销员" value="银牌分销员" />
            <el-option label="铜牌分销员" value="铜牌分销员" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filterForm.status" placeholder="请选择状态" clearable style="width: 140px">
            <el-option label="正常" value="正常" />
            <el-option label="冻结" value="冻结" />
            <el-option label="审核中" value="审核中" />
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
        <el-button type="primary" @click="handleAdd">
          <el-icon><component :is="'Plus'" /></el-icon>添加分销员
        </el-button>
        <el-button type="success" @click="handleExport">
          <el-icon><component :is="'Download'" /></el-icon>导出
        </el-button>
      </div>
      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="name" label="分销员姓名" width="120" />
        <el-table-column prop="phone" label="手机号" width="140" />
        <el-table-column prop="level" label="等级" width="120" align="center">
          <template #default="{ row }">
            <el-tag :type="levelType(row.level)" size="small">{{ row.level }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="parent" label="上级分销员" width="120" />
        <el-table-column prop="totalCommission" label="累计佣金" width="120" align="right" />
        <el-table-column prop="availableCommission" label="可提现佣金" width="120" align="right" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="registerTime" label="注册时间" width="170" />
        <el-table-column label="操作" width="200" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
            <el-button v-if="row.status === '正常'" type="danger" link size="small" @click="handleFreeze(row as any)">冻结</el-button>
            <el-button v-else-if="row.status === '冻结'" type="success" link size="small" @click="handleUnfreeze(row as any)">解冻</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          background
        />
      </div>
    </div>

    <el-dialog v-model="detailVisible" title="分销员详情" width="720px">
      <el-descriptions v-if="currentItem" :column="2" border>
        <el-descriptions-item label="分销员姓名">{{ currentItem.name }}</el-descriptions-item>
        <el-descriptions-item label="手机号">{{ currentItem.phone }}</el-descriptions-item>
        <el-descriptions-item label="等级">
          <el-tag :type="levelType(currentItem.level)" size="small">{{ currentItem.level }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="上级分销员">{{ currentItem.parent }}</el-descriptions-item>
        <el-descriptions-item label="累计佣金(元)">{{ currentItem.totalCommission }}</el-descriptions-item>
        <el-descriptions-item label="可提现佣金(元)">{{ currentItem.availableCommission }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="statusType(currentItem.status)" size="small">{{ currentItem.status }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="注册时间">{{ currentItem.registerTime }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="addVisible" :title="isEdit ? '编辑分销员' : '添加分销员'" width="540px">
      <el-form :model="addForm" label-width="100px">
        <el-form-item label="分销员姓名">
          <el-input v-model="addForm.name" placeholder="请输入分销员姓名" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model="addForm.phone" placeholder="请输入手机号" />
        </el-form-item>
        <el-form-item label="等级">
          <el-select v-model="addForm.level" placeholder="请选择等级" style="width: 100%">
            <el-option label="金牌分销员" value="金牌分销员" />
            <el-option label="银牌分销员" value="银牌分销员" />
            <el-option label="铜牌分销员" value="铜牌分销员" />
          </el-select>
        </el-form-item>
        <el-form-item label="上级分销员">
          <el-input v-model="addForm.parent" placeholder="请输入上级分销员姓名" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="addVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">{{ isEdit ? '保存' : '添加' }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const filterForm = reactive({ name: '', phone: '', level: '', status: '' })

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(10)

interface DistributorItem {
  name: string
  phone: string
  level: string
  parent: string
  totalCommission: string
  availableCommission: string
  status: string
  registerTime: string
}

const tableData = ref<DistributorItem[]>([
  { name: '林小红', phone: '13900139001', level: '金牌分销员', parent: '张伟', totalCommission: '8,560.00', availableCommission: '2,360.00', status: '正常', registerTime: '2026-07-20 10:25:30' },
  { name: '陈志强', phone: '13900139002', level: '银牌分销员', parent: '李娜', totalCommission: '5,260.00', availableCommission: '1,580.00', status: '正常', registerTime: '2026-07-19 14:30:45' },
  { name: '黄丽萍', phone: '13900139003', level: '铜牌分销员', parent: '张伟', totalCommission: '2,180.00', availableCommission: '860.00', status: '正常', registerTime: '2026-07-18 11:20:22' },
  { name: '王晓明', phone: '13900139004', level: '金牌分销员', parent: '李娜', totalCommission: '12,560.00', availableCommission: '4,260.00', status: '冻结', registerTime: '2026-07-17 16:45:18' },
  { name: '赵敏', phone: '13900139005', level: '银牌分销员', parent: '王芳', totalCommission: '6,890.00', availableCommission: '2,180.00', status: '正常', registerTime: '2026-07-16 09:30:12' },
  { name: '周建华', phone: '13900139006', level: '金牌分销员', parent: '刘强', totalCommission: '15,260.00', availableCommission: '5,860.00', status: '正常', registerTime: '2026-07-15 13:20:33' },
  { name: '吴美玲', phone: '13900139007', level: '铜牌分销员', parent: '陈静', totalCommission: '1,560.00', availableCommission: '560.00', status: '审核中', registerTime: '2026-07-14 15:45:08' },
  { name: '郑文斌', phone: '13900139008', level: '银牌分销员', parent: '王芳', totalCommission: '4,860.00', availableCommission: '1,260.00', status: '正常', registerTime: '2026-07-13 10:15:22' },
  { name: '孙丽', phone: '13900139009', level: '金牌分销员', parent: '赵磊', totalCommission: '9,860.00', availableCommission: '3,260.00', status: '正常', registerTime: '2026-07-12 14:50:45' },
  { name: '冯刚', phone: '13900139010', level: '铜牌分销员', parent: '孙丽', totalCommission: '2,860.00', availableCommission: '860.00', status: '冻结', registerTime: '2026-07-11 09:25:18' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (filterForm.name) list = list.filter(i => i.name.includes(filterForm.name))
  if (filterForm.phone) list = list.filter(i => i.phone.includes(filterForm.phone))
  if (filterForm.level) list = list.filter(i => i.level === filterForm.level)
  if (filterForm.status) list = list.filter(i => i.status === filterForm.status)
  return list
})

function levelType(level: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (level === '金牌分销员') return 'warning'
  if (level === '银牌分销员') return 'info'
  return 'info'
}
function statusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (status === '正常') return 'success'
  if (status === '冻结') return 'danger'
  return 'warning'
}

const addVisible = ref(false)
const isEdit = ref(false)
const addForm = reactive({ name: '', phone: '', level: '', parent: '' })
const detailVisible = ref(false)
const currentItem = ref<DistributorItem | null>(null)

function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() { filterForm.name = ''; filterForm.phone = ''; filterForm.level = ''; filterForm.status = '' }
function handleAdd() {
  isEdit.value = false
  addForm.name = ''
  addForm.phone = ''
  addForm.level = ''
  addForm.parent = ''
  addVisible.value = true
}
function handleExport() { ElMessage.success('正在导出分销员数据') }
function handleSave() {
  if (!addForm.name || !addForm.phone || !addForm.level) {
    ElMessage.warning('请填写完整信息')
    return
  }
  if (isEdit.value) {
    const index = tableData.value.findIndex(i => i.name === addForm.name)
    if (index !== -1) {
      tableData.value[index] = {
        ...tableData.value[index],
        phone: addForm.phone,
        level: addForm.level,
        parent: addForm.parent || '-',
      }
    }
    ElMessage.success('编辑成功')
  } else {
    tableData.value.unshift({
      name: addForm.name,
      phone: addForm.phone,
      level: addForm.level,
      parent: addForm.parent || '-',
      totalCommission: '0.00',
      availableCommission: '0.00',
      status: '审核中',
      registerTime: '2026-07-24 10:00:00',
    })
    ElMessage.success('添加成功')
  }
  addVisible.value = false
}
function handleView(row: DistributorItem) { currentItem.value = row; detailVisible.value = true }
function handleEdit(row: DistributorItem) {
  isEdit.value = true
  addForm.name = row.name
  addForm.phone = row.phone
  addForm.level = row.level
  addForm.parent = row.parent === '-' ? '' : row.parent
  addVisible.value = true
}
function handleFreeze(row: DistributorItem) {
  ElMessageBox.confirm(`确认冻结分销员【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = '冻结'; ElMessage.success('已冻结') })
    .catch(() => {})
}
function handleUnfreeze(row: DistributorItem) {
  ElMessageBox.confirm(`确认解冻分销员【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = '正常'; ElMessage.success('已解冻') })
    .catch(() => {})
}
</script>

<style scoped lang="scss">
.filter-bar {
  background: #fff;
  padding: 16px 20px 0;
  border-radius: 4px;
  margin-bottom: 12px;
}
.table-container {
  background: #fff;
  padding: 0 20px 16px;
  border-radius: 4px;
}
.action-bar {
  padding: 12px 0;
  display: flex;
  gap: 10px;
}
.pagination-container {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}
</style>
