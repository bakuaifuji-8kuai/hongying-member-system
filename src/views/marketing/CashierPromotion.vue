<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :actions="actions"
    :tabs="tabs"
    :data="filteredData"
    show-index
    show-action
    :action-width="240"
    @tab-change="onTabChange"
  >
    <template #type="{ row }">
      <el-tag :type="getTypeTag(row.type)" size="small">{{ row.type }}</el-tag>
    </template>
    <template #status="{ row }">
      <el-tag :type="getStatusType(row.status)" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
      <el-button v-if="row.status === '未开始'" type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
      <el-button v-if="row.status === '进行中'" type="danger" link size="small" @click="handleStop(row as any)">结束</el-button>
      <el-button v-if="row.status === '已结束'" type="success" link size="small" @click="handleCopy(row as any)">复制</el-button>
      <el-button v-if="row.status === '未开始'" type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="推广活动详情" width="720px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="活动名称">{{ currentItem.name }}</el-descriptions-item>
      <el-descriptions-item label="活动类型">
        <el-tag :type="getTypeTag(currentItem.type)" size="small">{{ currentItem.type }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="推广类型">{{ currentItem.promoType }}</el-descriptions-item>
      <el-descriptions-item label="奖励规则">{{ currentItem.rewardRule }}</el-descriptions-item>
      <el-descriptions-item label="开始时间">{{ currentItem.startDate }}</el-descriptions-item>
      <el-descriptions-item label="结束时间">{{ currentItem.endDate }}</el-descriptions-item>
      <el-descriptions-item label="适用门店" :span="2">{{ currentItem.stores?.join(', ') || '全部' }}</el-descriptions-item>
      <el-descriptions-item label="参与人数">{{ currentItem.participants }}人</el-descriptions-item>
      <el-descriptions-item label="状态" :span="2">
        <el-tag :type="getStatusType(currentItem.status)" size="small">{{ currentItem.status }}</el-tag>
      </el-descriptions-item>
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

interface CashierPromotionItem {
  name: string
  type: string
  promoType: string
  rewardRule: string
  startDate: string
  endDate: string
  stores: string[]
  participants: number
  status: string
}

const filters = [
  { prop: 'name', label: '活动名称', type: 'input' as const },
  { prop: 'type', label: '活动类型', type: 'select' as const, options: [
    { label: '满减优惠', value: '满减优惠' },
    { label: '折扣优惠', value: '折扣优惠' },
    { label: '优惠券', value: '优惠券' },
    { label: '赠品活动', value: '赠品活动' },
  ]},
  { prop: 'status', label: '状态', type: 'select' as const, options: [
    { label: '未开始', value: '未开始' },
    { label: '进行中', value: '进行中' },
    { label: '已结束', value: '已结束' },
  ]},
  { prop: 'dateRange', label: '活动时间', type: 'daterange' as const },
]

const tabs = [
  { name: 'all', label: '全部' },
  { name: '未开始', label: '未开始' },
  { name: '进行中', label: '进行中' },
  { name: '已结束', label: '已结束' },
]

const columns = [
  { prop: 'name', label: '活动名称', minWidth: 180 },
  { prop: 'type', label: '活动类型', width: 140, align: 'center' as const, slot: 'type' },
  { prop: 'promoType', label: '推广类型', width: 120, align: 'center' as const },
  { prop: 'rewardRule', label: '奖励规则', width: 140, align: 'center' as const },
  { prop: 'startDate', label: '开始时间', width: 170 },
  { prop: 'endDate', label: '结束时间', width: 170 },
  { prop: 'participants', label: '参与人数', width: 120, align: 'center' as const },
  { prop: 'status', label: '状态', width: 110, align: 'center' as const, slot: 'status' },
]

const actions = [
  { label: '新建推广活动', type: 'primary' as const, onClick: () => router.push('/marketing/cashier-promotion-create') },
]

const tableData = ref<CashierPromotionItem[]>([
  { name: '夏季促销活动', type: '满减优惠', promoType: '全员推广', rewardRule: '满300减50', startDate: '2026-07-20 00:00:00', endDate: '2026-07-31 23:59:59', stores: ['洋湖水街-瑞幸咖啡', '洋湖水街-麦当劳'], participants: 2560, status: '进行中' },
  { name: '会员日专属优惠', type: '折扣优惠', promoType: '会员专属', rewardRule: '全场8折', startDate: '2026-07-25 00:00:00', endDate: '2026-07-25 23:59:59', stores: ['洋湖水街-罗森'], participants: 0, status: '未开始' },
  { name: '开学季活动', type: '优惠券', promoType: '新客推广', rewardRule: '满200减30', startDate: '2026-07-15 00:00:00', endDate: '2026-07-19 23:59:59', stores: ['天心阁古玩城-永和大王'], participants: 1860, status: '已结束' },
  { name: '周末特惠活动', type: '赠品活动', promoType: '全员推广', rewardRule: '满100送礼品', startDate: '2026-07-26 00:00:00', endDate: '2026-07-27 23:59:59', stores: ['洋湖水街(福田店)', '天心阁古玩城-CoCo都可茶饮'], participants: 0, status: '未开始' },
  { name: '五一劳动节促销', type: '满减优惠', promoType: '全员推广', rewardRule: '满500减100', startDate: '2026-05-01 00:00:00', endDate: '2026-05-03 23:59:59', stores: ['洋湖水街-瑞幸咖啡', '洋湖水街-麦当劳', '洋湖水街-罗森'], participants: 5200, status: '已结束' },
])

const activeTab = ref('all')
const filteredData = computed(() => {
  if (activeTab.value === 'all') return tableData.value
  return tableData.value.filter(i => i.status === activeTab.value)
})

function onTabChange(name: any) {
  activeTab.value = name
}

function getTypeTag(type: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (type === '满减优惠') return 'warning'
  if (type === '折扣优惠') return 'success'
  if (type === '优惠券') return 'primary'
  return 'info'
}

function getStatusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (status === '进行中') return 'danger'
  if (status === '未开始') return 'warning'
  return 'info'
}

const detailVisible = ref(false)
const currentItem = ref<CashierPromotionItem | null>(null)

function handleView(row: CashierPromotionItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleEdit(row: CashierPromotionItem) {
  router.push('/marketing/cashier-promotion-create')
}

function handleStop(row: CashierPromotionItem) {
  ElMessageBox.confirm(`确认结束活动【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      const index = tableData.value.findIndex(i => i.name === row.name)
      if (index !== -1) {
        tableData.value[index].status = '已结束'
        ElMessage.success('活动已结束')
      }
    })
    .catch(() => {})
}

function handleCopy(row: CashierPromotionItem) {
  const newItem = { ...row, name: `${row.name}（复制）`, status: '未开始', participants: 0 }
  tableData.value.unshift(newItem)
  ElMessage.success('已复制')
}

function handleDelete(row: CashierPromotionItem) {
  ElMessageBox.confirm(`确认删除活动【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(item => item.name !== row.name)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}
</script>
