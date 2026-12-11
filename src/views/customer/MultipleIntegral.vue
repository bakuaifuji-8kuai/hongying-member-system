<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="活动名称">
          <el-input v-model="filterForm.name" placeholder="请输入活动名称" clearable style="width: 180px" />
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
      </div>

      <el-tabs v-model="activeTab" @tab-change="handleTabChange">
        <el-tab-pane label="进行中" name="running" />
        <el-tab-pane label="未开始" name="unstart" />
        <el-tab-pane label="已结束" name="ended" />
        <el-tab-pane label="全部" name="all" />
      </el-tabs>

      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="name" label="活动名称" min-width="180" />
        <el-table-column prop="multiple" label="积分倍数" width="120" align="center" />
        <el-table-column prop="stores" label="适用门店" min-width="180" />
        <el-table-column prop="categories" label="适用品类" min-width="180" />
        <el-table-column prop="activeTime" label="活动时间" width="220" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="statusTagType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as MultipleIntegralItem)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row as MultipleIntegralItem)">编辑</el-button>
            <el-button v-if="row.status === '进行中'" type="danger" link size="small" @click="handleStop(row as MultipleIntegralItem)">终止</el-button>
            <el-button v-else-if="row.status === '未开始'" type="success" link size="small" @click="handleStart(row as MultipleIntegralItem)">启用</el-button>
            <el-button v-else type="info" link size="small" @click="handleDelete(row as MultipleIntegralItem)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="detailVisible" title="活动详情" width="640px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="活动名称">{{ currentRow?.name }}</el-descriptions-item>
        <el-descriptions-item label="积分倍数">{{ currentRow?.multiple }}</el-descriptions-item>
        <el-descriptions-item label="适用门店">{{ currentRow?.stores }}</el-descriptions-item>
        <el-descriptions-item label="适用品类">{{ currentRow?.categories }}</el-descriptions-item>
        <el-descriptions-item label="活动时间">{{ currentRow?.activeTime }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ currentRow?.status }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="formVisible" :title="isEdit ? '编辑活动' : '新建多倍积分活动'" width="680px">
      <el-form :model="form" label-width="120px">
        <el-form-item label="* 活动名称" required>
          <el-input v-model="form.name" placeholder="请输入活动名称" maxlength="50" show-word-limit />
        </el-form-item>
        <el-form-item label="* 积分倍数" required>
          <el-input-number v-model="form.multiple" :min="1" :max="10" placeholder="请输入积分倍数" />
          <span style="margin-left: 12px">倍</span>
        </el-form-item>
        <el-form-item label="* 适用门店" required>
          <el-select v-model="form.stores" placeholder="请选择适用门店" multiple collapse-tags>
            <el-option label="全部门店" value="全部门店" />
            <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
            <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
            <el-option label="洋湖水街-罗森" value="洋湖水街-罗森" />
            <el-option label="天心阁古玩城-永和大王" value="天心阁古玩城-永和大王" />
          </el-select>
        </el-form-item>
        <el-form-item label="适用品类">
          <el-select v-model="form.categories" placeholder="请选择适用品类" multiple collapse-tags>
            <el-option label="全品类" value="全品类" />
            <el-option label="美妆护肤" value="美妆护肤" />
            <el-option label="服装服饰" value="服装服饰" />
            <el-option label="食品" value="食品" />
            <el-option label="童装童鞋" value="童装童鞋" />
            <el-option label="饰品" value="饰品" />
          </el-select>
        </el-form-item>
        <el-form-item label="* 活动时间" required>
          <el-date-picker v-model="form.activeTime" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" value-format="YYYY-MM-DD" style="width: 100%" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const activeTab = ref('running')
const filterForm = reactive({ name: '', dateRange: [] as string[] })
const formVisible = ref(false)
const isEdit = ref(false)
const form = reactive({
  name: '',
  multiple: 2,
  stores: [] as string[],
  categories: [] as string[],
  activeTime: [] as string[],
})

interface MultipleIntegralItem {
  name: string
  multiple: string
  stores: string
  categories: string
  activeTime: string
  status: string
  tab: string
}

const tableData = ref<MultipleIntegralItem[]>([
  { name: '美妆双倍积分活动', multiple: '2倍', stores: '洋湖水街-瑞幸咖啡、(罗森)', categories: '美妆护肤', activeTime: '2026-07-01 ~ 2026-07-31', status: '进行中', tab: 'running' },
  { name: '童装三倍积分', multiple: '3倍', stores: '洋湖水街-麦当劳', categories: '童装童鞋', activeTime: '2026-07-15 ~ 2026-08-15', status: '进行中', tab: 'running' },
  { name: '会员日5倍积分', multiple: '5倍', stores: '全部门店', categories: '全品类', activeTime: '2026-07-01 ~ 2026-12-31', status: '进行中', tab: 'running' },
  { name: '七夕情人节双倍积分', multiple: '2倍', stores: '全部门店', categories: '服装服饰、饰品', activeTime: '2026-08-01 ~ 2026-08-07', status: '未开始', tab: 'unstart' },
  { name: '中秋节三倍积分', multiple: '3倍', stores: '全部门店', categories: '食品、礼盒', activeTime: '2026-09-10 ~ 2026-09-17', status: '未开始', tab: 'unstart' },
  { name: '春节3倍积分', multiple: '3倍', stores: '全部门店', categories: '全品类', activeTime: '2026-02-05 ~ 2026-02-15', status: '已结束', tab: 'ended' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (activeTab.value !== 'all') list = list.filter(i => i.tab === activeTab.value)
  if (filterForm.name) list = list.filter(i => i.name.includes(filterForm.name))
  return list
})

const detailVisible = ref(false)
const currentRow = ref<MultipleIntegralItem>()

function resetForm() {
  form.name = ''
  form.multiple = 2
  form.stores = []
  form.categories = []
  form.activeTime = []
}

function statusTagType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' | undefined {
  const map: Record<string, 'primary' | 'success' | 'info' | 'warning' | 'danger'> = { '进行中': 'success', '未开始': 'warning', '已结束': 'info' }
  return map[status]
}

function handleTabChange() {}
function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() { filterForm.name = ''; filterForm.dateRange = [] }

function handleAdd() {
  isEdit.value = false
  resetForm()
  formVisible.value = true
}

function handleView(row: MultipleIntegralItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleEdit(row: MultipleIntegralItem) {
  isEdit.value = true
  currentRow.value = row
  form.name = row.name
  form.multiple = parseInt(row.multiple)
  form.stores = row.stores.split('、')
  form.categories = row.categories.split('、')
  const [start, end] = row.activeTime.split(' ~ ')
  form.activeTime = [start, end]
  formVisible.value = true
}

function handleStop(row: MultipleIntegralItem) {
  ElMessageBox.confirm(`确认终止活动【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = '已结束'; row.tab = 'ended'; ElMessage.success('活动已终止') })
    .catch(() => {})
}

function handleStart(row: MultipleIntegralItem) {
  ElMessageBox.confirm(`确认启用活动【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = '进行中'; row.tab = 'running'; ElMessage.success('活动已启用') })
    .catch(() => {})
}

function handleDelete(row: MultipleIntegralItem) {
  ElMessageBox.confirm(`确认删除活动【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { tableData.value = tableData.value.filter(i => i.name !== row.name); ElMessage.success('删除成功') })
    .catch(() => {})
}

function handleSave() {
  if (!form.name || !form.multiple || !form.stores.length || !form.activeTime.length) {
    ElMessage.warning('请填写必填项')
    return
  }
  if (isEdit.value && currentRow.value) {
    const item = tableData.value.find(i => i.name === currentRow.value?.name)
    if (item) {
      item.name = form.name
      item.multiple = `${form.multiple}倍`
      item.stores = form.stores.join('、')
      item.categories = form.categories.length ? form.categories.join('、') : '全品类'
      item.activeTime = `${form.activeTime[0]} ~ ${form.activeTime[1]}`
    }
    ElMessage.success('修改成功')
  } else {
    tableData.value.unshift({
      name: form.name,
      multiple: `${form.multiple}倍`,
      stores: form.stores.join('、'),
      categories: form.categories.length ? form.categories.join('、') : '全品类',
      activeTime: `${form.activeTime[0]} ~ ${form.activeTime[1]}`,
      status: '未开始',
      tab: 'unstart',
    })
    ElMessage.success('创建成功')
  }
  formVisible.value = false
}
</script>