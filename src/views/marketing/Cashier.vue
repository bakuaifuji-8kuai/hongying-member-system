<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :actions="actions"
    :tabs="tabs"
    :data="filteredData"
    show-index
    show-action
    :action-width="220"
    @tab-change="onTabChange"
  >
    <template #status="{ row }">
      <el-tag :type="getStatusType(row.status)" size="small">{{ row.status }}</el-tag>
    </template>
    <template #permission="{ row }">
      <el-tag :type="getPermissionType(row.permission)" size="small">{{ row.permission }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
      <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
      <el-button v-if="row.status === '在职'" type="danger" link size="small" @click="handleLeave(row as any)">离职</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="收银员详情" width="640px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="姓名">{{ currentItem.name }}</el-descriptions-item>
      <el-descriptions-item label="工号">{{ currentItem.jobNo }}</el-descriptions-item>
      <el-descriptions-item label="手机号">{{ currentItem.phone }}</el-descriptions-item>
      <el-descriptions-item label="所属店铺">{{ currentItem.shop }}</el-descriptions-item>
      <el-descriptions-item label="权限" :span="2">
        <el-tag :type="getPermissionType(currentItem.permission)" size="small">{{ currentItem.permission }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="状态" :span="2">
        <el-tag :type="getStatusType(currentItem.status)" size="small">{{ currentItem.status }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="创建时间" :span="2">{{ currentItem.createTime }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const router = useRouter()

interface CashierItem {
  name: string
  jobNo: string
  phone: string
  shop: string
  permission: string
  status: string
  createTime: string
}

const filters = [
  { prop: 'name', label: '姓名', type: 'input' as const },
  { prop: 'jobNo', label: '工号', type: 'input' as const },
  { prop: 'shop', label: '所属店铺', type: 'select' as const, options: [
    { label: '瑞幸咖啡一楼收银台', value: '瑞幸咖啡一楼收银台' },
    { label: '瑞幸咖啡二楼收银台', value: '瑞幸咖啡二楼收银台' },
    { label: '麦当劳收银台', value: '麦当劳收银台' },
    { label: '罗森一楼收银台', value: '罗森一楼收银台' },
    { label: '龙城超市收银台', value: '龙城超市收银台' },
  ]},
  { prop: 'status', label: '状态', type: 'select' as const, options: [{ label: '在职', value: '在职' }, { label: '离职', value: '离职' }] },
]

const tabs = [
  { name: 'all', label: '全部' },
  { name: '在职', label: '在职' },
  { name: '离职', label: '离职' },
]

const columns = [
  { prop: 'name', label: '姓名', width: 120 },
  { prop: 'jobNo', label: '工号', width: 120, align: 'center' as const },
  { prop: 'phone', label: '手机号', width: 140 },
  { prop: 'shop', label: '所属店铺', minWidth: 180 },
  { prop: 'permission', label: '权限', width: 120, align: 'center' as const, slot: 'permission' },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
  { prop: 'createTime', label: '创建时间', width: 170 },
]

const actions = [
  { label: '添加收银员', type: 'primary' as const, onClick: () => router.push('/marketing/cashier-create') },
]

const tableData = ref<CashierItem[]>([
  { name: '林小红', jobNo: 'CY001', phone: '13900139001', shop: '瑞幸咖啡一楼收银台', permission: '普通收银', status: '在职', createTime: '2026-07-20 10:25:30' },
  { name: '陈志强', jobNo: 'CY002', phone: '13900139002', shop: '瑞幸咖啡一楼收银台', permission: '普通收银', status: '在职', createTime: '2026-07-19 14:30:45' },
  { name: '黄丽萍', jobNo: 'CY003', phone: '13900139003', shop: '瑞幸咖啡二楼收银台', permission: '收银主管', status: '在职', createTime: '2026-07-18 11:20:22' },
  { name: '王晓明', jobNo: 'CY004', phone: '13900139004', shop: '麦当劳收银台', permission: '普通收银', status: '在职', createTime: '2026-07-17 16:45:18' },
  { name: '赵敏', jobNo: 'CY005', phone: '13900139005', shop: '麦当劳收银台', permission: '收银主管', status: '在职', createTime: '2026-07-16 09:30:12' },
  { name: '周建华', jobNo: 'CY006', phone: '13900139006', shop: '罗森一楼收银台', permission: '普通收银', status: '离职', createTime: '2026-07-15 13:20:33' },
  { name: '吴美玲', jobNo: 'CY007', phone: '13900139007', shop: '罗森一楼收银台', permission: '普通收银', status: '在职', createTime: '2026-07-14 15:45:08' },
  { name: '郑文斌', jobNo: 'CY008', phone: '13900139008', shop: '龙城超市收银台', permission: '收银主管', status: '在职', createTime: '2026-07-13 10:15:22' },
])

const activeTab = ref('all')
const filteredData = computed(() => {
  if (activeTab.value === 'all') return tableData.value
  return tableData.value.filter(i => i.status === activeTab.value)
})

function onTabChange(name: any) {
  activeTab.value = name
}

function getStatusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  return status === '在职' ? 'success' : 'info'
}

function getPermissionType(permission: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  return permission === '收银主管' ? 'warning' : 'info'
}

const detailVisible = ref(false)
const currentItem = ref<CashierItem | null>(null)

function handleView(row: CashierItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleEdit(row: CashierItem) {
  router.push('/marketing/cashier-create')
}

function handleLeave(row: CashierItem) {
  ElMessageBox.confirm(`确认将收银员【${row.name}】设为离职吗?`, '提示', { type: 'warning' })
    .then(() => {
      const index = tableData.value.findIndex(i => i.jobNo === row.jobNo)
      if (index !== -1) {
        tableData.value[index].status = '离职'
        ElMessage.success('已设为离职')
      }
    })
    .catch(() => {})
}
</script>
