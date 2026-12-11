<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="活动展示时间">
          <el-date-picker
            v-model="filterDisplayTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            style="width: 260px"
          />
        </el-form-item>
        <el-form-item label="预约日期">
          <el-date-picker
            v-model="filterBookingDate"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            style="width: 260px"
          />
        </el-form-item>
        <el-form-item label="活动名称">
          <el-input v-model="filterName" placeholder="请输入活动名称" style="width: 160px" clearable />
        </el-form-item>
        <el-form-item label="活动编码">
          <el-input v-model="filterCode" placeholder="请输入活动编码" style="width: 160px" clearable />
        </el-form-item>
        <el-form-item label="活动业态">
          <el-select v-model="filterBusiness" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="购百" value="购百" />
            <el-option label="超市" value="超市" />
          </el-select>
        </el-form-item>
        <el-form-item label="活动门店">
          <el-select v-model="filterStore" placeholder="全部" style="width: 130px" clearable>
            <el-option label="全部" value="" />
            <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
            <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
            <el-option label="洋湖水街-罗森" value="洋湖水街-罗森" />
          </el-select>
        </el-form-item>
        <el-form-item label="活动店铺">
          <el-select v-model="filterShop" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="超市" value="超市" />
            <el-option label="服装" value="服装" />
            <el-option label="珠宝" value="珠宝" />
          </el-select>
        </el-form-item>
        <el-form-item label="创建人">
          <el-select v-model="filterCreator" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="admin" value="admin" />
            <el-option label="张三" value="张三" />
            <el-option label="李四" value="李四" />
            <el-option label="王五" value="王五" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <el-tabs v-model="activeTab" class="content-tabs">
      <el-tab-pane label="全部" name="all" />
      <el-tab-pane label="待发布" name="待发布" />
      <el-tab-pane label="未开始" name="未开始" />
      <el-tab-pane label="进行中" name="进行中" />
      <el-tab-pane label="已结束" name="已结束" />
    </el-tabs>

    <div class="action-bar">
      <el-button type="primary" @click="handleCreate">新建活动</el-button>
      <el-button type="success" @click="handleExport">导出</el-button>
    </div>

    <div class="table-container">
      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="displayTime" label="活动展示时间" width="200" />
        <el-table-column prop="name" label="活动名称" min-width="180" show-overflow-tooltip />
        <el-table-column prop="bookingDate" label="预约日期" width="140" />
        <el-table-column prop="code" label="活动编码" width="140" />
        <el-table-column prop="businessType" label="活动业态" width="100" align="center">
          <template #default="{ row }">
            <el-tag size="small">{{ row.businessType }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="store" label="活动门店" width="160" show-overflow-tooltip />
        <el-table-column prop="shop" label="活动店铺" width="120" show-overflow-tooltip />
        <el-table-column prop="creator" label="创建人" width="100" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
            <el-button v-if="row.status === '进行中'" type="danger" link size="small" @click="handleStop(row as any)">停止</el-button>
            <el-button type="info" link size="small" @click="handleCopy(row as any)">复制</el-button>
            <el-button v-if="row.status === '待发布'" type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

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
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { setupAuditListener } from '@/utils/auditHelper'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()

const loading = ref(false)
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(128)

const filterDisplayTime = ref('')
const filterBookingDate = ref('')
const filterName = ref('')
const filterCode = ref('')
const filterBusiness = ref('')
const filterStore = ref('')
const filterShop = ref('')
const filterCreator = ref('')

const activeTab = ref('all')

interface AppointmentItem {
  id: number
  name: string
  code: string
  businessType: string
  store: string
  shop: string
  creator: string
  displayTime: string
  bookingDate: string
  status: string
}

const tableData = ref<AppointmentItem[]>([
  { id: 1, name: '深圳首届泼水节活动', code: '89070594', businessType: '购百', store: '洋湖水街-瑞幸咖啡', shop: '全部店铺', creator: 'admin', displayTime: '2026-07-01 至 2026-07-31', bookingDate: '2026-07-15', status: '进行中' },
  { id: 2, name: '超市生鲜预约', code: 'YY202607002', businessType: '超市', store: '洋湖水街-瑞幸咖啡', shop: '超市', creator: '张三', displayTime: '2026-06-15 至 2026-08-15', bookingDate: '2026-07-20', status: '进行中' },
  { id: 3, name: '珠宝品鉴会预约', code: 'YY202607003', businessType: '购百', store: '洋湖水街-麦当劳', shop: '珠宝', creator: '李四', displayTime: '2026-07-10 至 2026-09-10', bookingDate: '2026-07-25', status: '未开始' },
  { id: 4, name: '服装新品预售', code: 'YY202607004', businessType: '购百', store: '全部门店', shop: '服装', creator: 'admin', displayTime: '2026-08-01 至 2026-08-31', bookingDate: '2026-08-05', status: '待发布' },
  { id: 5, name: '端午粽子预约', code: 'YY202606001', businessType: '超市', store: '洋湖水街-罗森', shop: '超市', creator: '王五', displayTime: '2026-06-01 至 2026-06-10', bookingDate: '2026-06-05', status: '已结束' },
])

function handleSearch() { loading.value = true; setTimeout(() => loading.value = false, 500) }
function handleReset() {
  filterDisplayTime.value = ''; filterBookingDate.value = ''; filterName.value = ''
  filterCode.value = ''; filterBusiness.value = ''; filterStore.value = ''
  filterShop.value = ''; filterCreator.value = ''
}
function handleCreate() { router.push('/marketing/appointment-create') }
function handleExport() { ElMessage.success('正在导出预约活动数据') }
function handleView(row: AppointmentItem) { ElMessage.info(`查看活动：${row.name}`) }
function handleEdit(row: AppointmentItem) { router.push('/marketing/appointment-create') }
function handleStop(row: AppointmentItem) {
  ElMessageBox.confirm(`确认停止活动【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = '已结束'; ElMessage.success('已停止') }).catch(() => {})
}
function handleCopy(row: AppointmentItem) {
  tableData.value.unshift({ ...row, id: Date.now(), name: `${row.name}_副本`, code: `YY${Date.now()}` })
  ElMessage.success('已复制')
}
function handleDelete(row: AppointmentItem) {
  ElMessageBox.confirm(`确认删除活动【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { tableData.value = tableData.value.filter(i => i.id !== row.id); ElMessage.success('删除成功') })
    .catch(() => {})
}
// 审核事件监听 —— 审核通过/驳回后自动更新本地mock数据
setupAuditListener(tableData, { moduleName: 'Appointment' })
</script>

<style scoped lang="scss">
.filter-bar {
  background: #fff;
  padding: 16px 20px 0;
  border-radius: 4px;
  margin-bottom: 12px;
}
.content-tabs {
  background: #fff;
  padding: 0 20px;
  border-radius: 4px 4px 0 0;
  :deep(.el-tabs__header) { margin-bottom: 0; }
}
.action-bar {
  background: #fff;
  padding: 12px 20px;
  display: flex;
  gap: 10px;
}
.table-container {
  background: #fff;
  padding: 0 20px 16px;
  border-radius: 0 0 4px 4px;
}
.pagination-container {
  background: #fff;
  padding: 16px 20px;
  margin-top: 12px;
  border-radius: 4px;
  display: flex;
  justify-content: flex-end;
}
</style>
