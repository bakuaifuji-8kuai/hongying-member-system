<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="活动时间">
          <el-date-picker v-model="filterForm.dateRange" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" value-format="YYYY-MM-DD" style="width: 240px" />
        </el-form-item>
        <el-form-item label="活动名称">
          <el-input v-model="filterForm.name" placeholder="请输入活动名称" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="活动编码">
          <el-input v-model="filterForm.code" placeholder="请输入活动编码" clearable style="width: 160px" />
        </el-form-item>
        <el-form-item label="活动业态">
          <el-select v-model="filterForm.businessType" placeholder="请选择" clearable style="width: 140px">
            <el-option label="购百" value="购百" />
            <el-option label="超市" value="超市" />
            <el-option label="便利店" value="便利店" />
          </el-select>
        </el-form-item>
        <el-form-item label="活动门店">
          <el-select v-model="filterForm.store" placeholder="请选择" clearable style="width: 150px">
            <el-option label="瑞幸咖啡" value="瑞幸咖啡" />
            <el-option label="麦当劳" value="麦当劳" />
            <el-option label="罗森" value="罗森" />
            <el-option label="永和大王" value="永和大王" />
            <el-option label="海底捞火锅" value="海底捞火锅" />
          </el-select>
        </el-form-item>
        <el-form-item label="活动店铺">
          <el-input v-model="filterForm.shop" placeholder="请输入活动店铺" clearable style="width: 140px" />
        </el-form-item>
        <el-form-item label="来源">
          <el-select v-model="filterForm.source" placeholder="请选择" clearable style="width: 130px">
            <el-option label="系统创建" value="系统创建" />
            <el-option label="人工创建" value="人工创建" />
            <el-option label="活动导入" value="活动导入" />
          </el-select>
        </el-form-item>
        <el-form-item label="创建人">
          <el-input v-model="filterForm.creator" placeholder="请输入创建人" clearable style="width: 140px" />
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
        <el-tab-pane label="全部" name="all" />
        <el-tab-pane label="待发布" name="unpublished" />
        <el-tab-pane label="未开始" name="unstart" />
        <el-tab-pane label="进行中" name="running" />
        <el-tab-pane label="已结束" name="ended" />
      </el-tabs>

      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="activeTime" label="活动时间" width="220" />
        <el-table-column prop="name" label="活动名称" min-width="180" />
        <el-table-column prop="code" label="活动编码" width="140" />
        <el-table-column prop="businessType" label="活动业态" width="100" align="center" />
        <el-table-column prop="store" label="活动门店" width="120" />
        <el-table-column prop="shop" label="活动店铺" width="120" />
        <el-table-column prop="source" label="来源" width="110" align="center" />
        <el-table-column prop="creator" label="创建人" width="100" />
        <el-table-column label="操作" width="240" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as FullIntegralItem)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row as FullIntegralItem)">编辑</el-button>
            <el-button v-if="row.tab === 'running'" type="danger" link size="small" @click="handleStop(row as FullIntegralItem)">停止</el-button>
            <el-button type="info" link size="small" @click="handleCopy(row as FullIntegralItem)">复制</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row as FullIntegralItem)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>

  <el-dialog v-model="detailVisible" title="活动详情" width="640px">
    <el-descriptions v-if="currentRow" :column="2" border>
      <el-descriptions-item label="活动名称">{{ currentRow.name }}</el-descriptions-item>
      <el-descriptions-item label="活动编码">{{ currentRow.code }}</el-descriptions-item>
      <el-descriptions-item label="活动时间" :span="2">{{ currentRow.activeTime }}</el-descriptions-item>
      <el-descriptions-item label="活动业态">{{ currentRow.businessType }}</el-descriptions-item>
      <el-descriptions-item label="活动门店">{{ currentRow.store }}</el-descriptions-item>
      <el-descriptions-item label="活动店铺">{{ currentRow.shop }}</el-descriptions-item>
      <el-descriptions-item label="来源">{{ currentRow.source }}</el-descriptions-item>
      <el-descriptions-item label="创建人">{{ currentRow.creator }}</el-descriptions-item>
      <el-descriptions-item label="满足金额">{{ currentRow.threshold }}</el-descriptions-item>
      <el-descriptions-item label="赠送积分" :span="2">{{ currentRow.giftIntegral }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="formVisible" :title="isEdit ? '编辑活动' : '新建活动'" width="720px">
    <el-form :model="form" label-width="120px">
      <el-form-item label="* 活动名称" required>
        <el-input v-model="form.name" placeholder="请输入活动名称" maxlength="50" show-word-limit />
      </el-form-item>
      <el-form-item label="* 活动时间" required>
        <el-date-picker v-model="form.dateRange" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" value-format="YYYY-MM-DD" style="width: 360px" />
      </el-form-item>
      <el-form-item label="渠道">
        <el-checkbox-group v-model="form.channels">
          <el-checkbox value="线上">线上</el-checkbox>
          <el-checkbox value="线下">线下</el-checkbox>
          <el-checkbox value="小程序">小程序</el-checkbox>
        </el-checkbox-group>
      </el-form-item>
      <el-form-item label="* 业态" required>
        <el-select v-model="form.businessType" placeholder="请选择" style="width: 200px">
          <el-option label="购百" value="购百" />
          <el-option label="超市" value="超市" />
          <el-option label="便利店" value="便利店" />
        </el-select>
      </el-form-item>
      <el-form-item label="* 门店" required>
        <el-select v-model="form.store" placeholder="请选择" style="width: 200px">
          <el-option label="全部门店" value="全部门店" />
          <el-option label="瑞幸咖啡" value="瑞幸咖啡" />
          <el-option label="麦当劳" value="麦当劳" />
          <el-option label="罗森" value="罗森" />
          <el-option label="永和大王" value="永和大王" />
          <el-option label="海底捞火锅" value="海底捞火锅" />
        </el-select>
      </el-form-item>
      <el-form-item label="范围">
        <el-radio-group v-model="form.scope">
          <el-radio value="all">全部门类</el-radio>
          <el-radio value="category">指定品类</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="对象">
        <el-checkbox-group v-model="form.targets">
          <el-checkbox value="普通会员">普通会员</el-checkbox>
          <el-checkbox value="银卡会员">银卡会员</el-checkbox>
          <el-checkbox value="金卡会员">金卡会员</el-checkbox>
          <el-checkbox value="钻石会员">钻石会员</el-checkbox>
        </el-checkbox-group>
      </el-form-item>
      <el-divider content-position="left">规则设置</el-divider>
      <el-form-item label="* 满足金额(元)" required>
        <el-input-number v-model="form.threshold" :min="1" :max="99999" style="width: 150px" />
      </el-form-item>
      <el-form-item label="* 赠送积分" required>
        <el-input-number v-model="form.giftIntegral" :min="1" :max="99999" style="width: 150px" />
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
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const activeTab = ref('all')
const filterForm = reactive({
  dateRange: [] as string[],
  name: '',
  code: '',
  businessType: '',
  store: '',
  shop: '',
  source: '',
  creator: '',
})

interface FullIntegralItem {
  name: string
  code: string
  businessType: string
  store: string
  shop: string
  source: string
  creator: string
  activeTime: string
  threshold: string
  giftIntegral: string
  tab: string
}

const tableData = ref<FullIntegralItem[]>([
  { name: '夏季消费满赠活动', code: 'FI202607001', businessType: '购百', store: '瑞幸咖啡', shop: '一楼店铺', source: '系统创建', creator: '张伟', activeTime: '2026-07-01 ~ 2026-07-31', threshold: '¥500', giftIntegral: '500', tab: 'running' },
  { name: '美妆品类满额赠', code: 'FI202607002', businessType: '购百', store: '麦当劳', shop: '美妆区', source: '人工创建', creator: '李娜', activeTime: '2026-07-15 ~ 2026-08-15', threshold: '¥800', giftIntegral: '1000', tab: 'running' },
  { name: '会员日满额双倍积分', code: 'FI202607003', businessType: '超市', store: '全部门店', shop: '全部门店', source: '系统创建', creator: '系统', activeTime: '2026-07-01 ~ 2026-12-31', threshold: '¥300', giftIntegral: '300', tab: 'running' },
  { name: '暑期童装满赠', code: 'FI202607004', businessType: '购百', store: '麦当劳', shop: '童装区', source: '人工创建', creator: '王芳', activeTime: '2026-07-01 ~ 2026-08-31', threshold: '¥200', giftIntegral: '200', tab: 'running' },
  { name: '七夕情人节满赠', code: 'FI202608001', businessType: '购百', store: '罗森', shop: '全部门店', source: '人工创建', creator: '刘强', activeTime: '2026-08-01 ~ 2026-08-07', threshold: '¥520', giftIntegral: '520', tab: 'unstart' },
  { name: '中秋节满额赠活动', code: 'FI202609001', businessType: '超市', store: '全部门店', shop: '全部门店', source: '系统创建', creator: '系统', activeTime: '2026-09-10 ~ 2026-09-17', threshold: '¥1000', giftIntegral: '1500', tab: 'unstart' },
  { name: '国庆满额赠积分', code: 'FI202610001', businessType: '购百', store: '全部门店', shop: '全部门店', source: '人工创建', creator: '陈静', activeTime: '2026-10-01 ~ 2026-10-07', threshold: '¥888', giftIntegral: '888', tab: 'unpublished' },
  { name: '春节满额赠积分', code: 'FI202602001', businessType: '购百', store: '全部门店', shop: '全部门店', source: '系统创建', creator: '系统', activeTime: '2026-02-05 ~ 2026-02-15', threshold: '¥888', giftIntegral: '888', tab: 'ended' },
  { name: '元旦消费满赠', code: 'FI202601001', businessType: '购百', store: '瑞幸咖啡', shop: '全部门店', source: '人工创建', creator: '张伟', activeTime: '2026-01-01 ~ 2026-01-03', threshold: '¥300', giftIntegral: '300', tab: 'ended' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (activeTab.value !== 'all') list = list.filter(i => i.tab === activeTab.value)
  if (filterForm.name) list = list.filter(i => i.name.includes(filterForm.name))
  if (filterForm.code) list = list.filter(i => i.code.includes(filterForm.code))
  if (filterForm.businessType) list = list.filter(i => i.businessType === filterForm.businessType)
  if (filterForm.store) list = list.filter(i => i.store.includes(filterForm.store))
  if (filterForm.shop) list = list.filter(i => i.shop.includes(filterForm.shop))
  if (filterForm.source) list = list.filter(i => i.source === filterForm.source)
  if (filterForm.creator) list = list.filter(i => i.creator.includes(filterForm.creator))
  return list
})

const detailVisible = ref(false)
const currentRow = ref<FullIntegralItem>()

const formVisible = ref(false)
const isEdit = ref(false)

const form = reactive({
  name: '',
  dateRange: [] as string[],
  channels: ['线下'] as string[],
  businessType: '',
  store: '',
  scope: 'all',
  targets: ['普通会员', '银卡会员', '金卡会员', '钻石会员'] as string[],
  threshold: 500,
  giftIntegral: 500,
  description: '',
})

function handleTabChange() {}
function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() {
  filterForm.dateRange = []
  filterForm.name = ''
  filterForm.code = ''
  filterForm.businessType = ''
  filterForm.store = ''
  filterForm.shop = ''
  filterForm.source = ''
  filterForm.creator = ''
}

function handleView(row: FullIntegralItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleAdd() {
  isEdit.value = false
  form.name = ''
  form.dateRange = []
  form.channels = ['线下']
  form.businessType = ''
  form.store = ''
  form.scope = 'all'
  form.targets = ['普通会员', '银卡会员', '金卡会员', '钻石会员']
  form.threshold = 500
  form.giftIntegral = 500
  form.description = ''
  formVisible.value = true
}

function handleEdit(row: FullIntegralItem) {
  isEdit.value = true
  currentRow.value = row
  form.name = row.name
  form.dateRange = row.activeTime.split(' ~ ')
  form.businessType = row.businessType
  form.store = row.store
  form.threshold = parseInt(row.threshold.replace('¥', ''))
  form.giftIntegral = parseInt(row.giftIntegral)
  formVisible.value = true
}

function handleStop(row: FullIntegralItem) {
  ElMessageBox.confirm(`确认停止活动【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.tab = 'ended'; ElMessage.success('活动已停止') })
    .catch(() => {})
}

function handleCopy(row: FullIntegralItem) {
  ElMessageBox.confirm(`确认复制活动【${row.name}】创建新活动吗?`, '提示', { type: 'info' })
    .then(() => {
      tableData.value.unshift({
        ...row,
        name: row.name + '-副本',
        code: 'FI' + new Date().getTime(),
        tab: 'unpublished',
      })
      ElMessage.success('活动复制成功')
    })
    .catch(() => {})
}

function handleDelete(row: FullIntegralItem) {
  ElMessageBox.confirm(`确认删除活动【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { tableData.value = tableData.value.filter(i => i !== row); ElMessage.success('删除成功') })
    .catch(() => {})
}

function handleSubmit() {
  if (!form.name.trim()) { ElMessage.warning('请输入活动名称'); return }
  if (!form.businessType) { ElMessage.warning('请选择业态'); return }
  if (!form.store) { ElMessage.warning('请选择门店'); return }
  if (!form.dateRange || form.dateRange.length < 2) { ElMessage.warning('请选择活动时间'); return }
  if (isEdit.value && currentRow.value) {
    const index = tableData.value.findIndex(item => item === currentRow.value)
    if (index !== -1) {
      tableData.value[index].name = form.name
      tableData.value[index].activeTime = form.dateRange.join(' ~ ')
      tableData.value[index].businessType = form.businessType
      tableData.value[index].store = form.store
      tableData.value[index].threshold = '¥' + form.threshold
      tableData.value[index].giftIntegral = String(form.giftIntegral)
    }
    ElMessage.success('编辑成功')
  } else {
    tableData.value.unshift({
      name: form.name,
      code: 'FI' + new Date().getTime(),
      businessType: form.businessType,
      store: form.store,
      shop: '全部门店',
      source: '人工创建',
      creator: '当前用户',
      activeTime: form.dateRange.join(' ~ '),
      threshold: '¥' + form.threshold,
      giftIntegral: String(form.giftIntegral),
      tab: 'unpublished',
    })
    ElMessage.success('创建成功')
  }
  formVisible.value = false
}

function handleExport() {
  ElMessage.success('正在导出满额积分活动数据')
}
</script>

<style scoped>
.page-container {
  padding: 16px;
}

.filter-bar {
  background: #fff;
  padding: 16px;
  border-radius: 4px;
  margin-bottom: 16px;
}

.table-container {
  background: #fff;
  padding: 16px;
  border-radius: 4px;
}

.action-bar {
  margin-bottom: 16px;
}
</style>
