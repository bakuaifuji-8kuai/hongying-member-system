<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="活动名称">
          <el-input v-model="filterForm.name" placeholder="请输入活动名称" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="活动类型">
          <el-select v-model="filterForm.type" placeholder="请选择" clearable style="width: 180px">
            <el-option label="满额赠" value="满额赠" />
            <el-option label="多倍积分" value="多倍积分" />
            <el-option label="完善资料" value="完善资料" />
            <el-option label="生日礼" value="生日礼" />
            <el-option label="签到礼" value="签到礼" />
          </el-select>
        </el-form-item>
        <el-form-item label="日期范围">
          <el-date-picker v-model="filterForm.dateRange" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" value-format="YYYY-MM-DD" style="width: 240px" />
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
          <el-icon><component :is="'Plus'" /></el-icon>新建活动
        </el-button>
        <el-button type="success" @click="handleExport">
          <el-icon><component :is="'Download'" /></el-icon>导出
        </el-button>
      </div>

      <el-tabs v-model="activeTab" @tab-change="handleTabChange">
        <el-tab-pane label="进行中" name="running" />
        <el-tab-pane label="未开始" name="unstart" />
        <el-tab-pane label="已结束" name="ended" />
        <el-tab-pane label="全部" name="all" />
      </el-tabs>

      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="name" label="活动名称" min-width="160" />
        <el-table-column prop="type" label="活动类型" width="120" align="center">
          <template #default="{ row }">
            <el-tag type="primary">{{ row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="reward" label="奖励内容" min-width="180" />
        <el-table-column prop="stores" label="适用门店" min-width="160" />
        <el-table-column prop="activeTime" label="活动时间" width="200" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="statusTagType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="joinCount" label="参与人数" width="100" align="center" />
        <el-table-column label="操作" width="200" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as ActivityItem)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row as ActivityItem)">编辑</el-button>
            <el-button v-if="row.status === '进行中'" type="danger" link size="small" @click="handleStop(row as ActivityItem)">终止</el-button>
            <el-button v-else-if="row.status === '未开始'" type="success" link size="small" @click="handleStart(row as ActivityItem)">启用</el-button>
            <el-button v-else type="info" link size="small" @click="handleDelete(row as ActivityItem)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>

  <el-dialog v-model="detailVisible" title="活动详情" width="600px">
    <el-descriptions :column="2" border>
      <el-descriptions-item label="活动名称">{{ currentRow?.name }}</el-descriptions-item>
      <el-descriptions-item label="活动类型">{{ currentRow?.type }}</el-descriptions-item>
      <el-descriptions-item label="奖励内容">{{ currentRow?.reward }}</el-descriptions-item>
      <el-descriptions-item label="适用门店">{{ currentRow?.stores }}</el-descriptions-item>
      <el-descriptions-item label="活动时间">{{ currentRow?.activeTime }}</el-descriptions-item>
      <el-descriptions-item label="状态">{{ currentRow?.status }}</el-descriptions-item>
      <el-descriptions-item label="参与人数" :span="2">{{ currentRow?.joinCount }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="formVisible" :title="isEdit ? '编辑活动' : '新建活动'" width="700px">
    <el-form :model="form" label-width="120px">
      <el-form-item label="* 活动名称" required>
        <el-input v-model="form.name" placeholder="请输入活动名称" maxlength="50" show-word-limit />
      </el-form-item>
      <el-form-item label="* 活动类型" required>
        <el-select v-model="form.type" style="width: 180px">
          <el-option label="满额赠" value="满额赠" />
          <el-option label="多倍积分" value="多倍积分" />
          <el-option label="完善资料" value="完善资料" />
          <el-option label="生日礼" value="生日礼" />
          <el-option label="签到礼" value="签到礼" />
        </el-select>
      </el-form-item>
      <el-form-item label="* 奖励内容" required>
        <el-input v-model="form.reward" placeholder="请输入奖励内容" maxlength="100" show-word-limit />
      </el-form-item>
      <el-form-item label="* 适用门店" required>
        <el-button type="primary" @click="showStoreSelect = true">选择门店</el-button>
        <div v-if="selectedStores.length" class="selected-tags">
          <el-tag v-for="store in selectedStores" :key="store" closable @close="removeStore(store)">{{ store }}</el-tag>
        </div>
        <div v-else class="empty-tip">请选择适用门店</div>
      </el-form-item>
      <el-form-item label="* 活动时间" required>
        <el-date-picker v-model="form.dateRange" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" value-format="YYYY-MM-DD" style="width: 360px" />
      </el-form-item>
      <el-form-item label="活动说明">
        <el-input v-model="form.description" type="textarea" placeholder="请输入活动说明" :rows="3" maxlength="200" show-word-limit />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="formVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="showStoreSelect" title="选择门店" width="500px">
    <el-form :model="storeFilter" inline>
      <el-form-item label="门店名称">
        <el-input v-model="storeFilter.name" placeholder="请输入门店名称" style="width: 200px" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="filterStores">筛选</el-button>
        <el-button @click="resetStoreFilter">重置</el-button>
      </el-form-item>
    </el-form>
    <el-table :data="filteredStoreList" border size="small" style="margin-top: 15px">
      <el-table-column type="selection" width="55" />
      <el-table-column prop="name" label="门店名称" min-width="200" />
      <el-table-column prop="address" label="门店地址" min-width="200" />
    </el-table>
    <template #footer>
      <el-button @click="showStoreSelect = false">取消</el-button>
      <el-button type="primary" @click="confirmStoreSelect">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const activeTab = ref('running')
const filterForm = reactive({ name: '', type: '', dateRange: [] as string[] })

interface ActivityItem {
  name: string
  type: string
  reward: string
  stores: string
  activeTime: string
  status: string
  tab: string
  joinCount: string
}

const tableData = ref<ActivityItem[]>([
  { name: '夏季消费满赠活动', type: '满额赠', reward: '满500送500积分', stores: '洋湖水街-瑞幸咖啡、(罗森)', activeTime: '2026-07-01 ~ 2026-07-31', status: '进行中', tab: 'running', joinCount: '1,256' },
  { name: '美妆双倍积分', type: '多倍积分', reward: '美妆品类2倍积分', stores: '全部门店', activeTime: '2026-07-01 ~ 2026-07-31', status: '进行中', tab: 'running', joinCount: '856' },
  { name: '新会员完善资料有礼', type: '完善资料', reward: '完善资料送200积分', stores: '全部门店', activeTime: '2026-07-01 ~ 2026-12-31', status: '进行中', tab: 'running', joinCount: '326' },
  { name: '每日签到送积分', type: '签到礼', reward: '签到送10积分', stores: '全部门店', activeTime: '2026-07-01 ~ 2026-12-31', status: '进行中', tab: 'running', joinCount: '4,580' },
  { name: '会员生日礼', type: '生日礼', reward: '生日200积分+50元券', stores: '全部门店', activeTime: '2026-01-01 ~ 2026-12-31', status: '进行中', tab: 'running', joinCount: '256' },
  { name: '七夕情人节满赠', type: '满额赠', reward: '满520送520积分', stores: '全部门店', activeTime: '2026-08-01 ~ 2026-08-07', status: '未开始', tab: 'unstart', joinCount: '0' },
  { name: '春节满额赠积分', type: '满额赠', reward: '满888送888积分', stores: '全部门店', activeTime: '2026-02-05 ~ 2026-02-15', status: '已结束', tab: 'ended', joinCount: '2,156' },
  { name: '元旦签到双倍积分', type: '签到礼', reward: '元旦当天签到20积分', stores: '全部门店', activeTime: '2026-01-01 ~ 2026-01-03', status: '已结束', tab: 'ended', joinCount: '1,856' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (activeTab.value !== 'all') list = list.filter(i => i.tab === activeTab.value)
  if (filterForm.name) list = list.filter(i => i.name.includes(filterForm.name))
  if (filterForm.type) list = list.filter(i => i.type === filterForm.type)
  return list
})

const detailVisible = ref(false)
const currentRow = ref<ActivityItem>()

const formVisible = ref(false)
const isEdit = ref(false)
const showStoreSelect = ref(false)

const form = reactive({
  name: '',
  type: '',
  reward: '',
  dateRange: [] as string[],
  description: '',
})

const selectedStores = ref<string[]>([])

const storeFilter = reactive({ name: '' })
const storeList = ref([
  { name: '洋湖水街-瑞幸咖啡', address: '长沙市岳麓区常兴路' },
  { name: '洋湖水街-罗森', address: '长沙市岳麓区福华三路' },
  { name: '洋湖水街-麦当劳', address: '长沙市岳麓区民田路' },
  { name: '洋湖水街(永和大王)', address: '长沙市岳麓区龙城大道' },
  { name: '洋湖水街(海底捞火锅)', address: '长沙市岳麓区沙井街道' },
])

const filteredStoreList = computed(() => {
  if (!storeFilter.name) return storeList.value
  return storeList.value.filter(s => s.name.includes(storeFilter.name))
})

function statusTagType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' | undefined {
  const map: Record<string, 'primary' | 'success' | 'info' | 'warning' | 'danger'> = { '进行中': 'success', '未开始': 'warning', '已结束': 'info' }
  return map[status]
}

function handleTabChange() {}
function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() { filterForm.name = ''; filterForm.type = ''; filterForm.dateRange = [] }

function handleView(row: ActivityItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleAdd() {
  isEdit.value = false
  form.name = ''
  form.type = ''
  form.reward = ''
  form.dateRange = []
  form.description = ''
  selectedStores.value = []
  formVisible.value = true
}

function handleEdit(row: ActivityItem) {
  isEdit.value = true
  form.name = row.name
  form.type = row.type
  form.reward = row.reward
  form.dateRange = row.activeTime.split(' ~ ')
  selectedStores.value = row.stores.split('、')
  formVisible.value = true
}

function handleStop(row: ActivityItem) {
  ElMessageBox.confirm(`确认终止活动【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = '已结束'; row.tab = 'ended'; ElMessage.success('活动已终止') })
    .catch(() => {})
}

function handleStart(row: ActivityItem) {
  ElMessageBox.confirm(`确认启用活动【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = '进行中'; row.tab = 'running'; ElMessage.success('活动已启用') })
    .catch(() => {})
}

function handleDelete(row: ActivityItem) {
  ElMessageBox.confirm(`确认删除活动【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { tableData.value = tableData.value.filter(i => i.name !== row.name); ElMessage.success('删除成功') })
    .catch(() => {})
}

function handleSubmit() {
  if (!form.name.trim()) { ElMessage.warning('请输入活动名称'); return }
  if (!form.type) { ElMessage.warning('请选择活动类型'); return }
  if (!form.reward.trim()) { ElMessage.warning('请输入奖励内容'); return }
  if (selectedStores.value.length === 0) { ElMessage.warning('请选择适用门店'); return }
  if (!form.dateRange || form.dateRange.length < 2) { ElMessage.warning('请选择活动时间'); return }
  if (isEdit.value) {
    const index = tableData.value.findIndex(item => item.name === currentRow.value?.name)
    if (index !== -1) {
      tableData.value[index].name = form.name
      tableData.value[index].type = form.type
      tableData.value[index].reward = form.reward
      tableData.value[index].stores = selectedStores.value.join('、')
      tableData.value[index].activeTime = form.dateRange.join(' ~ ')
    }
    ElMessage.success('编辑成功')
  } else {
    tableData.value.unshift({
      name: form.name,
      type: form.type,
      reward: form.reward,
      stores: selectedStores.value.join('、'),
      activeTime: form.dateRange.join(' ~ '),
      status: '未开始',
      tab: 'unstart',
      joinCount: '0',
    })
    ElMessage.success('创建成功')
  }
  formVisible.value = false
}

function removeStore(store: string) {
  const index = selectedStores.value.indexOf(store)
  if (index !== -1) selectedStores.value.splice(index, 1)
}

function filterStores() { ElMessage.success('筛选成功') }
function resetStoreFilter() { storeFilter.name = '' }
function confirmStoreSelect() { showStoreSelect.value = false }

function handleExport() {
  ElMessage.success('正在导出活动设置数据')
}
</script>

<style scoped>
.selected-tags {
  margin-top: 10px;
}
.empty-tip {
  margin-top: 10px;
  color: #999;
}
</style>
