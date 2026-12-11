<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :data="filteredData"
    :tabs="tabs"
    show-index
    show-action
    :action-width="240"
    @tab-change="handleTabChange"
    @search="handleSearch"
  >
    <template #action-bar>
      <el-button type="primary" @click="handleCreate">
        <el-icon><Plus /></el-icon>
        <span>新建群二维码</span>
      </el-button>
      <el-button @click="handleExport">
        <el-icon><Download /></el-icon>
        <span>导出</span>
      </el-button>
    </template>
    <template #qrcode="{ row }">
      <el-image
        :src="row.qrcode"
        :preview-src-list="[row.qrcode]"
        fit="cover"
        class="qrcode-thumb"
        preview-teleported
      />
    </template>
    <template #status="{ row }">
      <el-tag :type="row.status === '启用' ? 'success' : 'danger'" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button type="primary" link size="small" @click="handleEdit(row)">编辑</el-button>
      <el-button
        :type="row.status === '启用' ? 'warning' : 'success'"
        link
        size="small"
        @click="handleToggleStatus(row)"
      >
        {{ row.status === '启用' ? '停用' : '启用' }}
      </el-button>
      <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="社群详情" width="640px" destroy-on-close>
    <el-descriptions :column="2" border>
      <el-descriptions-item label="群名称">{{ currentItem?.groupName }}</el-descriptions-item>
      <el-descriptions-item label="状态">
        <el-tag :type="currentItem?.status === '启用' ? 'success' : 'danger'" size="small">
          {{ currentItem?.status }}
        </el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="关联门店">{{ currentItem?.store }}</el-descriptions-item>
      <el-descriptions-item label="群人数">{{ currentItem?.memberCount }}人</el-descriptions-item>
      <el-descriptions-item label="创建时间">{{ currentItem?.createTime }}</el-descriptions-item>
      <el-descriptions-item label="加群链接">
        <el-link type="primary" :underline="false" @click="handleCopyLink">{{ currentItem?.joinLink }}</el-link>
      </el-descriptions-item>
      <el-descriptions-item label="群描述" :span="2">{{ currentItem?.description }}</el-descriptions-item>
      <el-descriptions-item label="群二维码" :span="2">
        <el-image
          :src="currentItem?.qrcode"
          :preview-src-list="currentItem ? [currentItem.qrcode] : []"
          fit="cover"
          class="qrcode-full"
          preview-teleported
        />
      </el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Download } from '@element-plus/icons-vue'
import BaseListPage from '@/components/BaseListPage.vue'
import type { FilterOption, TableColumn } from '@/components/BaseListPage.vue'

interface GroupJoinItem {
  id: number
  groupName: string
  qrcode: string
  store: string
  status: '启用' | '停用'
  createTime: string
  memberCount: number
  joinLink: string
  description: string
}

const tabs: TabItem[] = [
  { name: 'all', label: '全部' },
  { name: '启用', label: '启用' },
  { name: '停用', label: '停用' },
]

const activeTab = ref('all')

const filters: FilterOption[] = [
  { prop: 'groupName', label: '群名称', type: 'input' },
  {
    prop: 'status',
    label: '状态',
    type: 'select',
    options: [
      { label: '启用', value: '启用' },
      { label: '停用', value: '停用' },
    ],
  },
  { prop: 'createTime', label: '创建时间', type: 'daterange' },
]

const columns: TableColumn[] = [
  { prop: 'groupName', label: '群名称', minWidth: 160 },
  { prop: 'qrcode', label: '群二维码', width: 110, align: 'center', slot: 'qrcode' },
  { prop: 'store', label: '关联门店', minWidth: 160 },
  { prop: 'status', label: '状态', width: 100, align: 'center', slot: 'status' },
  { prop: 'createTime', label: '创建时间', width: 180 },
]

const filterState = reactive<Record<string, any>>({
  groupName: '',
  status: '',
  createTime: [],
})

function handleSearch(form: Record<string, any>) {
  Object.assign(filterState, form)
}

function handleTabChange(name: string) {
  activeTab.value = name
}

const allTableData = ref<GroupJoinItem[]>([
  {
    id: 1,
    groupName: '瑞幸咖啡VIP会员群',
    qrcode: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=group_changxing_vip',
    store: '洋湖水街-瑞幸咖啡',
    status: '启用',
    createTime: '2026-07-20 10:30:00',
    memberCount: 356,
    joinLink: 'https://wx.qq.com/group/changxing_vip',
    description: '瑞幸咖啡VIP会员专属社群，定期推送优惠活动和会员福利。',
  },
  {
    id: 2,
    groupName: '购物公园新人交流群',
    qrcode: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=group_park_new',
    store: '洋湖水街-麦当劳',
    status: '启用',
    createTime: '2026-07-22 14:20:00',
    memberCount: 128,
    joinLink: 'https://wx.qq.com/group/park_new',
    description: '麦当劳新会员交流群，欢迎新顾客加入了解商场动态。',
  },
  {
    id: 3,
    groupName: '罗森母婴福利群',
    qrcode: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=group_center_mom',
    store: '洋湖水街-罗森',
    status: '停用',
    createTime: '2026-07-18 09:15:00',
    memberCount: 89,
    joinLink: 'https://wx.qq.com/group/center_mom',
    description: '罗森母婴类目专属福利群，分享母婴用品优惠和育儿知识。',
  },
])

const filteredData = computed(() => {
  let data = [...allTableData.value]
  if (activeTab.value !== 'all') {
    data = data.filter(item => item.status === activeTab.value)
  }
  if (filterState.groupName) {
    data = data.filter(item => item.groupName.includes(filterState.groupName))
  }
  if (filterState.status) {
    data = data.filter(item => item.status === filterState.status)
  }
  if (filterState.createTime && filterState.createTime.length === 2) {
    const [start, end] = filterState.createTime
    data = data.filter(item => {
      const t = item.createTime.substring(0, 10)
      return t >= start && t <= end
    })
  }
  return data
})

const detailVisible = ref(false)
const currentItem = ref<GroupJoinItem>()

function handleView(row: GroupJoinItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleCreate() {
  ElMessage.info('新建群二维码功能开发中...')
}

function handleEdit(row: GroupJoinItem) {
  ElMessage.info(`编辑群【${row.groupName}】功能开发中...`)
}

function handleToggleStatus(row: GroupJoinItem) {
  const action = row.status === '启用' ? '停用' : '启用'
  ElMessageBox.confirm(`确定要${action}群【${row.groupName}】吗？`, `${action}确认`, {
    confirmButtonText: `确定${action}`,
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    row.status = action as '启用' | '停用'
    ElMessage.success(`已${action}群【${row.groupName}】`)
  }).catch(() => {})
}

function handleDelete(row: GroupJoinItem) {
  ElMessageBox.confirm(`确定要删除群【${row.groupName}】吗？删除后不可恢复。`, '删除确认', {
    confirmButtonText: '确定删除',
    cancelButtonText: '取消',
    type: 'error',
  }).then(() => {
    const idx = allTableData.value.findIndex(item => item.id === row.id)
    if (idx > -1) {
      allTableData.value.splice(idx, 1)
    }
    ElMessage.success('删除成功')
  }).catch(() => {})
}

function handleExport() {
  ElMessage.success('正在导出社群数据...')
}

function handleCopyLink() {
  if (currentItem.value?.joinLink) {
    navigator.clipboard.writeText(currentItem.value.joinLink)
    ElMessage.success('加群链接已复制到剪贴板')
  }
}
</script>

<style scoped lang="scss">
.qrcode-thumb {
  width: 60px;
  height: 60px;
  border-radius: 4px;
  cursor: pointer;
}

.qrcode-full {
  width: 200px;
  height: 200px;
  border-radius: 8px;
  border: 1px solid #ebeef5;
}
</style>
