<template>
  <div class="code-coupon-page">
    <div class="breadcrumb-bar">
      <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{ path: '/marketing/app-center' }">应用中心</el-breadcrumb-item>
        <el-breadcrumb-item>口令券</el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <div class="coupon-section">
      <div class="section-header">
        <h3 class="section-title">一人一码</h3>
        <el-button type="primary" @click="handleCreate('single')">立即新建</el-button>
      </div>
      <div class="filter-bar">
        <el-form :inline="true" class="filter-form">
          <el-form-item label="活动时间">
            <el-date-picker
              v-model="singleFilter.time"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="YYYY-MM-DD"
              style="width: 260px"
            />
          </el-form-item>
          <el-form-item label="活动名称">
            <el-input v-model="singleFilter.name" placeholder="活动名称" clearable style="width: 180px" />
          </el-form-item>
          <el-form-item label="活动编码">
            <el-input v-model="singleFilter.code" placeholder="活动编码" clearable style="width: 180px" />
          </el-form-item>
          <el-form-item label="兑换口令">
            <el-input v-model="singleFilter.password" placeholder="兑换口令" clearable style="width: 160px" />
          </el-form-item>
          <el-form-item label="活动类型">
            <el-select v-model="singleFilter.type" placeholder="全部" clearable style="width: 140px">
              <el-option label="全部" value="" />
              <el-option label="代金券" value="cash" />
              <el-option label="满减券" value="full" />
              <el-option label="折扣券" value="discount" />
            </el-select>
          </el-form-item>
          <el-form-item label="创建人">
            <el-select v-model="singleFilter.creator" placeholder="全部" clearable style="width: 140px">
              <el-option label="全部" value="" />
              <el-option label="管理员" value="admin" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSingleSearch">筛选</el-button>
            <el-button @click="handleSingleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      <el-tabs v-model="singleActiveTab" class="status-tabs">
        <el-tab-pane label="全部" name="all" />
        <el-tab-pane label="待发布" name="pending" />
        <el-tab-pane label="未开始" name="not_started" />
        <el-tab-pane label="进行中" name="ongoing" />
        <el-tab-pane label="已结束" name="ended" />
      </el-tabs>
      <div class="action-bar">
        <el-button @click="handleViewExportHistory">查看导出历史</el-button>
        <el-button @click="handleExport">导出</el-button>
      </div>
      <el-table :data="filteredSingleData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="name" label="活动名称" min-width="200" />
        <el-table-column prop="code" label="活动编码" width="160" />
        <el-table-column prop="password" label="兑换口令" width="140">
          <template #default="{ row }">
            <el-tag type="warning" effect="plain" size="small">{{ row.password }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="type" label="活动类型" width="100" align="center" />
        <el-table-column prop="total" label="发行总量" width="100" align="center" />
        <el-table-column prop="received" label="已领取" width="100" align="center" />
        <el-table-column prop="used" label="已使用" width="100" align="center" />
        <el-table-column prop="validity" label="有效期" min-width="200" />
        <el-table-column prop="creator" label="创建人" width="100" align="center" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)" size="small" effect="dark">{{ row.statusText }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="220" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
            <el-button type="info" link size="small" @click="handleCopy(row as any)">复制</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination">
        <el-pagination
          v-model:current-page="singlePage"
          v-model:page-size="singlePageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="filteredSingleData.length"
          layout="total, sizes, prev, pager, next, jumper"
        />
      </div>
    </div>

    <div class="coupon-section">
      <div class="section-header">
        <h3 class="section-title">多人一码</h3>
        <el-button type="primary" @click="handleCreate('multi')">立即新建</el-button>
      </div>
      <div class="filter-bar">
        <el-form :inline="true" class="filter-form">
          <el-form-item label="活动时间">
            <el-date-picker
              v-model="multiFilter.time"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="YYYY-MM-DD"
              style="width: 260px"
            />
          </el-form-item>
          <el-form-item label="活动名称">
            <el-input v-model="multiFilter.name" placeholder="活动名称" clearable style="width: 180px" />
          </el-form-item>
          <el-form-item label="活动编码">
            <el-input v-model="multiFilter.code" placeholder="活动编码" clearable style="width: 180px" />
          </el-form-item>
          <el-form-item label="兑换口令">
            <el-input v-model="multiFilter.password" placeholder="兑换口令" clearable style="width: 160px" />
          </el-form-item>
          <el-form-item label="活动类型">
            <el-select v-model="multiFilter.type" placeholder="全部" clearable style="width: 140px">
              <el-option label="全部" value="" />
              <el-option label="代金券" value="cash" />
              <el-option label="满减券" value="full" />
              <el-option label="折扣券" value="discount" />
            </el-select>
          </el-form-item>
          <el-form-item label="创建人">
            <el-select v-model="multiFilter.creator" placeholder="全部" clearable style="width: 140px">
              <el-option label="全部" value="" />
              <el-option label="管理员" value="admin" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleMultiSearch">筛选</el-button>
            <el-button @click="handleMultiReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      <el-tabs v-model="multiActiveTab" class="status-tabs">
        <el-tab-pane label="全部" name="all" />
        <el-tab-pane label="待发布" name="pending" />
        <el-tab-pane label="未开始" name="not_started" />
        <el-tab-pane label="进行中" name="ongoing" />
        <el-tab-pane label="已结束" name="ended" />
      </el-tabs>
      <div class="action-bar">
        <el-button @click="handleViewExportHistory">查看导出历史</el-button>
        <el-button @click="handleExport">导出</el-button>
      </div>
      <el-table :data="filteredMultiData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="name" label="活动名称" min-width="200" />
        <el-table-column prop="code" label="活动编码" width="160" />
        <el-table-column prop="password" label="兑换口令" width="140">
          <template #default="{ row }">
            <el-tag type="success" effect="plain" size="small">{{ row.password }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="type" label="活动类型" width="100" align="center" />
        <el-table-column prop="total" label="发行总量" width="100" align="center" />
        <el-table-column prop="received" label="已领取" width="100" align="center" />
        <el-table-column prop="used" label="已使用" width="100" align="center" />
        <el-table-column prop="validity" label="有效期" min-width="200" />
        <el-table-column prop="creator" label="创建人" width="100" align="center" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)" size="small" effect="dark">{{ row.statusText }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="220" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
            <el-button type="info" link size="small" @click="handleCopy(row as any)">复制</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination">
        <el-pagination
          v-model:current-page="multiPage"
          v-model:page-size="multiPageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="filteredMultiData.length"
          layout="total, sizes, prev, pager, next, jumper"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { setupAuditListener } from '@/utils/auditHelper'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()

interface CodeCouponItem {
  id: number
  name: string
  code: string
  password: string
  type: string
  total: number
  received: number
  used: number
  validity: string
  creator: string
  status: string
  statusText: string
  mode: 'single' | 'multi'
}

const singleFilter = reactive({
  time: [] as string[],
  name: '',
  code: '',
  password: '',
  type: '',
  creator: '',
})

const multiFilter = reactive({
  time: [] as string[],
  name: '',
  code: '',
  password: '',
  type: '',
  creator: '',
})

const singleActiveTab = ref('all')
const multiActiveTab = ref('all')
const singlePage = ref(1)
const singlePageSize = ref(10)
const multiPage = ref(1)
const multiPageSize = ref(10)

const singleData = ref<CodeCouponItem[]>([
  { id: 1, name: '夏日清凉一人一码', code: 'SINGLE001', password: 'XIARE2026', type: '满减券', total: 5000, received: 3456, used: 2134, validity: '2026-07-01 至 2026-07-31', creator: '管理员', status: 'ongoing', statusText: '进行中', mode: 'single' },
  { id: 2, name: '新会员专享', code: 'SINGLE002', password: 'NEWVIP2026', type: '代金券', total: 3000, received: 1890, used: 1234, validity: '2026-07-01 至 2026-12-31', creator: '管理员', status: 'ongoing', statusText: '进行中', mode: 'single' },
  { id: 3, name: '周末特惠', code: 'SINGLE003', password: 'WEEKEND', type: '折扣券', total: 2000, received: 567, used: 345, validity: '2026-07-15 至 2026-08-15', creator: '管理员', status: 'ongoing', statusText: '进行中', mode: 'single' },
  { id: 4, name: '618大促口令', code: 'SINGLE004', password: 'MIDYEAR618', type: '满减券', total: 1000, received: 0, used: 0, validity: '2026-08-18 至 2026-08-20', creator: '管理员', status: 'not_started', statusText: '未开始', mode: 'single' },
  { id: 5, name: '限时秒杀口令', code: 'SINGLE005', password: 'SECKILL2026', type: '满减券', total: 500, received: 0, used: 0, validity: '2026-09-01 至 2026-09-30', creator: '管理员', status: 'pending', statusText: '待发布', mode: 'single' },
  { id: 6, name: '春节口令', code: 'SINGLE006', password: 'SPRING2026', type: '代金券', total: 3000, received: 3000, used: 2412, validity: '2026-02-01 至 2026-02-15', creator: '管理员', status: 'ended', statusText: '已结束', mode: 'single' },
])

const multiData = ref<CodeCouponItem[]>([
  { id: 7, name: '开业盛典多人一码', code: 'MULTI001', password: 'OPEN2026', type: '满减券', total: 10000, received: 8765, used: 6543, validity: '2026-07-01 至 2026-07-31', creator: '管理员', status: 'ongoing', statusText: '进行中', mode: 'multi' },
  { id: 8, name: '会员日专享', code: 'MULTI002', password: 'VIPDAY', type: '折扣券', total: 5000, received: 3210, used: 2345, validity: '2026-07-01 至 2026-12-31', creator: '管理员', status: 'ongoing', statusText: '进行中', mode: 'multi' },
  { id: 9, name: '双11预热', code: 'MULTI003', password: '1111BIG', type: '满减券', total: 20000, received: 0, used: 0, validity: '2026-11-01 至 2026-11-11', creator: '管理员', status: 'not_started', statusText: '未开始', mode: 'multi' },
  { id: 10, name: '年终回馈', code: 'MULTI004', password: 'YEAREND', type: '代金券', total: 8000, received: 0, used: 0, validity: '2026-12-20 至 2026-12-31', creator: '管理员', status: 'pending', statusText: '待发布', mode: 'multi' },
  { id: 11, name: '周年庆口令', code: 'MULTI005', password: 'TENYEARS', type: '折扣券', total: 10000, received: 10000, used: 8765, validity: '2026-06-15 至 2026-06-30', creator: '管理员', status: 'ended', statusText: '已结束', mode: 'multi' },
])

const filteredSingleData = computed(() => {
  let result = singleData.value
  if (singleActiveTab.value !== 'all') {
    result = result.filter(i => i.status === singleActiveTab.value)
  }
  if (singleFilter.name) {
    result = result.filter(i => i.name.includes(singleFilter.name))
  }
  if (singleFilter.code) {
    result = result.filter(i => i.code.includes(singleFilter.code))
  }
  if (singleFilter.password) {
    result = result.filter(i => i.password.includes(singleFilter.password))
  }
  return result
})

const filteredMultiData = computed(() => {
  let result = multiData.value
  if (multiActiveTab.value !== 'all') {
    result = result.filter(i => i.status === multiActiveTab.value)
  }
  if (multiFilter.name) {
    result = result.filter(i => i.name.includes(multiFilter.name))
  }
  if (multiFilter.code) {
    result = result.filter(i => i.code.includes(multiFilter.code))
  }
  if (multiFilter.password) {
    result = result.filter(i => i.password.includes(multiFilter.password))
  }
  return result
})

function getStatusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (status === '待审核') return 'warning'
  if (status === '已驳回') return 'danger'
  if (status === 'ongoing') return 'success'
  if (status === 'not_started') return 'primary'
  if (status === 'pending') return 'warning'
  return 'info'
}

function handleCreate(mode: string) {
  router.push(`/marketing/code-coupon-create?mode=${mode}`)
}
function handleView(row: CodeCouponItem) { ElMessage.info('查看活动：' + row.name) }
function handleEdit(row: CodeCouponItem) {
  router.push(`/marketing/code-coupon-create?mode=${row.mode}&id=${row.id}`)
}
function handleCopy(row: CodeCouponItem) {
  const newItem = { ...row, id: Date.now(), name: row.name + '_副本', code: row.code + '_COPY' }
  if (row.mode === 'single') {
    singleData.value.unshift(newItem)
  } else {
    multiData.value.unshift(newItem)
  }
  ElMessage.success('已复制')
}
function handleDelete(row: CodeCouponItem) {
  ElMessageBox.confirm(`确认删除活动【${row.name}】吗？`, '提示', { type: 'warning' })
    .then(() => {
      if (row.mode === 'single') {
        singleData.value = singleData.value.filter(i => i.id !== row.id)
      } else {
        multiData.value = multiData.value.filter(i => i.id !== row.id)
      }
      ElMessage.success('删除成功')
    }).catch(() => {})
}
function handleSingleSearch() { ElMessage.success('筛选成功') }
function handleSingleReset() {
  singleFilter.time = []
  singleFilter.name = ''
  singleFilter.code = ''
  singleFilter.password = ''
  singleFilter.type = ''
  singleFilter.creator = ''
}
function handleMultiSearch() { ElMessage.success('筛选成功') }
function handleMultiReset() {
  multiFilter.time = []
  multiFilter.name = ''
  multiFilter.code = ''
  multiFilter.password = ''
  multiFilter.type = ''
  multiFilter.creator = ''
}
function handleExport() { ElMessage.success('正在导出数据') }
function handleViewExportHistory() { ElMessage.info('查看导出历史') }
// 审核事件监听 —— 审核通过/驳回后自动更新本地mock数据
setupAuditListener(singleData, { moduleName: 'CodeCoupon' })
setupAuditListener(multiData, { moduleName: 'CodeCoupon' })
</script>

<style scoped lang="scss">
.code-coupon-page {
  padding: 16px;
}
.breadcrumb-bar {
  margin-bottom: 16px;
  padding: 12px 16px;
  background: #fff;
  border-radius: 4px;
}
.coupon-section {
  background: #fff;
  padding: 20px;
  border-radius: 4px;
  margin-bottom: 20px;
}
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}
.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
  margin: 0;
}
.filter-bar {
  padding: 12px 0;
  border-bottom: 1px solid #ebeef5;
}
.filter-form {
  margin: 0;
}
.status-tabs {
  margin-top: 16px;
}
.action-bar {
  padding: 12px 0;
  text-align: left;
}
.pagination {
  margin-top: 16px;
  text-align: right;
}
</style>
