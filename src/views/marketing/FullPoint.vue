<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="活动时间">
          <el-date-picker
            v-model="filterActivityTime"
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
        <el-form-item label="区域">
          <el-select v-model="filterRegion" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="华南区" value="华南区" />
            <el-option label="华中区" value="华中区" />
            <el-option label="华北区" value="华北区" />
          </el-select>
        </el-form-item>
        <el-form-item label="门店">
          <el-select v-model="filterStore" placeholder="全部" style="width: 130px" clearable>
            <el-option label="全部" value="" />
            <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
            <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
            <el-option label="洋湖水街-罗森" value="洋湖水街-罗森" />
          </el-select>
        </el-form-item>
        <el-form-item label="业态">
          <el-select v-model="filterBusiness" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="购百" value="购百" />
            <el-option label="超市" value="超市" />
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
      <el-tab-pane label="待提交" name="待提交" />
      <el-tab-pane label="待审核" name="待审核" />
      <el-tab-pane label="待生效" name="待生效" />
      <el-tab-pane label="进行中" name="进行中" />
      <el-tab-pane label="已结束" name="已结束" />
      <el-tab-pane label="已驳回" name="已驳回" />
    </el-tabs>

    <div class="action-bar">
      <el-button type="primary" @click="handleCreate">新建活动</el-button>
      <el-button type="success" @click="handleExport">导出</el-button>
    </div>

    <div class="table-container">
      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="activityTime" label="活动时间" width="200" />
        <el-table-column prop="name" label="活动名称" min-width="180" show-overflow-tooltip />
        <el-table-column prop="store" label="活动门店" width="160" show-overflow-tooltip />
        <el-table-column prop="shop" label="活动店铺" width="120" show-overflow-tooltip />
        <el-table-column prop="code" label="活动编码" width="140" />
        <el-table-column prop="businessType" label="业态" width="100" align="center">
          <template #default="{ row }">
            <el-tag size="small">{{ row.businessType }}</el-tag>
          </template>
        </el-table-column>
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

const filterActivityTime = ref('')
const filterName = ref('')
const filterCode = ref('')
const filterRegion = ref('')
const filterStore = ref('')
const filterBusiness = ref('')

const activeTab = ref('all')

interface FullPointItem {
  id: number
  name: string
  code: string
  businessType: string
  store: string
  shop: string
  source: string
  creator: string
  activityTime: string
  status: string
}

const tableData = ref<FullPointItem[]>([
  { id: 1, name: '满100送50积分活动', code: 'MF202607001', businessType: '购百', store: '全部门店', shop: '全部店铺', source: '后台创建', creator: 'admin', activityTime: '2026-07-01 至 2026-07-31', status: '进行中' },
  { id: 2, name: '超市满200送100积分', code: 'MF202607002', businessType: '超市', store: '洋湖水街-瑞幸咖啡', shop: '超市', source: '后台创建', creator: '张三', activityTime: '2026-06-15 至 2026-08-15', status: '进行中' },
  { id: 3, name: '服装满500送300积分', code: 'MF202607003', businessType: '购百', store: '洋湖水街-麦当劳', shop: '服装', source: '后台创建', creator: '李四', activityTime: '2026-07-10 至 2026-09-10', status: '未开始' },
  { id: 4, name: '珠宝满1000送800积分', code: 'MF202607004', businessType: '购百', store: '全部门店', shop: '珠宝', source: '后台创建', creator: 'admin', activityTime: '2026-08-01 至 2026-08-31', status: '待发布' },
  { id: 5, name: '端午满300送200积分', code: 'MF202606001', businessType: '超市', store: '洋湖水街-罗森', shop: '超市', source: '抖音', creator: '王五', activityTime: '2026-06-01 至 2026-06-10', status: '已结束' },
  { id: 6, name: '五一满200送150积分', code: 'MF202605001', businessType: '购百', store: '全部门店', shop: '全部店铺', source: '后台创建', creator: 'admin', activityTime: '2026-05-01 至 2026-05-15', status: '已结束' },
  { id: 7, name: '母亲节满500送500积分', code: 'MF202605002', businessType: '购百', store: '洋湖水街-瑞幸咖啡', shop: '服装', source: '后台创建', creator: '赵六', activityTime: '2026-05-10 至 2026-05-20', status: '已结束' },
  { id: 8, name: '店庆满1000送1000积分', code: 'MF202604001', businessType: '购百', store: '全部门店', shop: '全部店铺', source: '后台创建', creator: 'admin', activityTime: '2026-04-01 至 2026-04-30', status: '已结束' },
  { id: 9, name: '新品上市满300送200积分', code: 'MF202607005', businessType: '购百', store: '洋湖水街-麦当劳', shop: '服装', source: '后台创建', creator: 'ces', activityTime: '2026-07-20 至 2026-08-20', status: '未开始' },
  { id: 10, name: '生鲜满88送30积分', code: 'MF202607006', businessType: '超市', store: '全部门店', shop: '超市', source: '后台创建', creator: 'admin', activityTime: '2026-07-25 至 2026-07-31', status: '待发布' },
])

function handleSearch() { loading.value = true; setTimeout(() => loading.value = false, 500) }
function handleReset() {
  filterActivityTime.value = ''; filterName.value = ''; filterCode.value = ''
  filterRegion.value = ''; filterStore.value = ''; filterBusiness.value = ''
}
function handleCreate() { router.push('/marketing/full-point-create') }
function handleExport() { ElMessage.success('正在导出满额积分数据') }
function handleView(row: FullPointItem) { ElMessage.info(`查看活动：${row.name}`) }
function handleEdit(row: FullPointItem) { router.push('/marketing/full-point-create') }
function handleStop(row: FullPointItem) {
  ElMessageBox.confirm(`确认停止活动【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = '已结束'; ElMessage.success('已停止') }).catch(() => {})
}
function handleCopy(row: FullPointItem) {
  tableData.value.unshift({ ...row, id: Date.now(), name: `${row.name}_副本`, code: `MF${Date.now()}` })
  ElMessage.success('已复制')
}
function handleDelete(row: FullPointItem) {
  ElMessageBox.confirm(`确认删除活动【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { tableData.value = tableData.value.filter(i => i.id !== row.id); ElMessage.success('删除成功') })
    .catch(() => {})
}
// 审核事件监听 —— 审核通过/驳回后自动更新本地mock数据
setupAuditListener(tableData, { moduleName: 'FullPoint' })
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
