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
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
      <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
      <el-button v-if="row.status === '营业中'" type="danger" link size="small" @click="handleStop(row as any)">停业</el-button>
      <el-button v-else type="success" link size="small" @click="handleStart(row as any)">开业</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="店铺详情" width="640px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="店铺编号">{{ currentItem.shopNo }}</el-descriptions-item>
      <el-descriptions-item label="店铺名称">{{ currentItem.name }}</el-descriptions-item>
      <el-descriptions-item label="所属门店">{{ currentItem.store }}</el-descriptions-item>
      <el-descriptions-item label="收银员数量">{{ currentItem.cashierCount }}人</el-descriptions-item>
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
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const router = useRouter()

interface CashierShopItem {
  shopNo: string
  name: string
  store: string
  cashierCount: number
  status: string
  createTime: string
}

const filters = [
  { prop: 'name', label: '店铺名称', type: 'input' as const },
  { prop: 'status', label: '状态', type: 'select' as const, options: [{ label: '营业中', value: '营业中' }, { label: '已停业', value: '已停业' }] },
]

const tabs = [
  { name: 'all', label: '全部' },
  { name: '营业中', label: '营业中' },
  { name: '已停业', label: '已停业' },
]

const columns = [
  { prop: 'shopNo', label: '店铺编号', width: 140 },
  { prop: 'name', label: '店铺名称', minWidth: 180 },
  { prop: 'store', label: '所属门店', minWidth: 180 },
  { prop: 'cashierCount', label: '收银员数量', width: 110, align: 'center' as const },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
  { prop: 'createTime', label: '创建时间', width: 170 },
]

const actions = [
  { label: '新增店铺', type: 'primary' as const, onClick: () => router.push('/marketing/cashier-shop-create') },
]

const tableData = ref<CashierShopItem[]>([
  { shopNo: 'CS001', name: '瑞幸咖啡一楼收银台', store: '洋湖水街-瑞幸咖啡', cashierCount: 8, status: '营业中', createTime: '2026-07-20 10:25:30' },
  { shopNo: 'CS002', name: '瑞幸咖啡二楼收银台', store: '洋湖水街-瑞幸咖啡', cashierCount: 6, status: '营业中', createTime: '2026-07-19 14:30:45' },
  { shopNo: 'CS003', name: '麦当劳收银台', store: '洋湖水街-麦当劳', cashierCount: 12, status: '营业中', createTime: '2026-07-18 11:20:22' },
  { shopNo: 'CS004', name: '罗森一楼收银台', store: '洋湖水街-罗森', cashierCount: 10, status: '营业中', createTime: '2026-07-17 16:45:18' },
  { shopNo: 'CS005', name: '罗森二楼收银台', store: '洋湖水街-罗森', cashierCount: 8, status: '已停业', createTime: '2026-07-16 09:30:12' },
  { shopNo: 'CS006', name: '龙城超市收银台', store: '天心阁古玩城-永和大王', cashierCount: 6, status: '营业中', createTime: '2026-07-15 13:20:33' },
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
  return status === '营业中' ? 'success' : 'info'
}

const detailVisible = ref(false)
const currentItem = ref<CashierShopItem | null>(null)

function handleView(row: CashierShopItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleEdit(row: CashierShopItem) {
  router.push('/marketing/cashier-shop-create')
}

function handleStop(row: CashierShopItem) {
  ElMessageBox.confirm(`确认停业店铺【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      const index = tableData.value.findIndex(i => i.shopNo === row.shopNo)
      if (index !== -1) {
        tableData.value[index].status = '已停业'
        ElMessage.success('已停业')
      }
    })
    .catch(() => {})
}

function handleStart(row: CashierShopItem) {
  ElMessageBox.confirm(`确认开业店铺【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      const index = tableData.value.findIndex(i => i.shopNo === row.shopNo)
      if (index !== -1) {
        tableData.value[index].status = '营业中'
        ElMessage.success('已开业')
      }
    })
    .catch(() => {})
}
</script>
