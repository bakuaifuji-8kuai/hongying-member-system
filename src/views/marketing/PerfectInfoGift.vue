<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="活动时间">
          <el-date-picker
            v-model="filterDateRange"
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
        <el-form-item label="来源">
          <el-select v-model="filterSource" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="后台创建" value="后台创建" />
            <el-option label="抖音" value="抖音" />
          </el-select>
        </el-form-item>
        <el-form-item label="创建人">
          <el-select v-model="filterCreator" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="admin" value="admin" />
            <el-option label="张三" value="张三" />
            <el-option label="李四" value="李四" />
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
        <el-table-column prop="dateRange" label="活动时间" width="220" />
        <el-table-column prop="name" label="活动名称" min-width="180" show-overflow-tooltip />
        <el-table-column prop="code" label="活动编码" width="140" />
        <el-table-column prop="businessType" label="活动业态" width="100" align="center" />
        <el-table-column prop="store" label="活动门店" width="160" show-overflow-tooltip />
        <el-table-column prop="shop" label="活动店铺" width="120" show-overflow-tooltip />
        <el-table-column prop="source" label="来源" width="100" align="center" />
        <el-table-column prop="creator" label="创建人" width="100" />
        <el-table-column label="操作" width="260" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
            <el-button v-if="row.status === '进行中'" type="danger" link size="small" @click="handleStop(row as any)">停止</el-button>
            <el-button type="info" link size="small" @click="handleCopy(row as any)">复制</el-button>
            <el-button v-if="row.status !== '进行中'" type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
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

    <el-dialog v-model="detailVisible" title="完善资料活动详情" width="720px">
      <el-descriptions v-if="currentItem" :column="2" border>
        <el-descriptions-item label="活动名称" :span="2">{{ currentItem.name }}</el-descriptions-item>
        <el-descriptions-item label="活动编码">{{ currentItem.code }}</el-descriptions-item>
        <el-descriptions-item label="活动业态">{{ currentItem.businessType }}</el-descriptions-item>
        <el-descriptions-item label="活动门店" :span="2">{{ currentItem.store }}</el-descriptions-item>
        <el-descriptions-item label="活动店铺" :span="2">{{ currentItem.shop }}</el-descriptions-item>
        <el-descriptions-item label="来源">{{ currentItem.source }}</el-descriptions-item>
        <el-descriptions-item label="创建人">{{ currentItem.creator }}</el-descriptions-item>
        <el-descriptions-item label="活动时间" :span="2">{{ currentItem.dateRange }}</el-descriptions-item>
        <el-descriptions-item label="状态" :span="2">
          <el-tag :type="statusType(currentItem.status)" size="small">{{ currentItem.status }}</el-tag>
        </el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>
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
const total = ref(86)

const filterDateRange = ref('')
const filterName = ref('')
const filterCode = ref('')
const filterBusiness = ref('')
const filterStore = ref('')
const filterShop = ref('')
const filterSource = ref('')
const filterCreator = ref('')

const activeTab = ref('all')

const detailVisible = ref(false)
const currentItem = ref<PerfectInfoGiftItem | null>(null)

interface PerfectInfoGiftItem {
  id: number
  name: string
  code: string
  businessType: string
  store: string
  shop: string
  source: string
  creator: string
  dateRange: string
  status: string
}

const tableData = ref<PerfectInfoGiftItem[]>([
  { id: 1, name: '完善资料送100积分', code: 'PF202607001', businessType: '购百', store: '全部门店', shop: '全部店铺', source: '后台创建', creator: 'admin', dateRange: '2026-07-01 至 2026-07-31', status: '进行中' },
  { id: 2, name: '新会员完善资料送优惠券', code: 'PF202607002', businessType: '超市', store: '洋湖水街-瑞幸咖啡', shop: '超市', source: '后台创建', creator: '张三', dateRange: '2026-07-01 至 2026-07-31', status: '进行中' },
  { id: 3, name: '会员资料完善有礼', code: 'PF202607003', businessType: '购百', store: '洋湖水街-麦当劳', shop: '服装', source: '后台创建', creator: '李四', dateRange: '2026-07-15 至 2026-08-15', status: '未开始' },
  { id: 4, name: '生日资料完善送礼包', code: 'PF202606001', businessType: '购百', store: '全部门店', shop: '全部店铺', source: '后台创建', creator: 'admin', dateRange: '2026-08-18 至 2026-08-20', status: '待发布' },
  { id: 5, name: '中秋完善资料送券', code: 'PF202609001', businessType: '超市', store: '洋湖水街-罗森', shop: '超市', source: '抖音', creator: '王五', dateRange: '2026-09-15 至 2026-09-20', status: '未开始' },
  { id: 6, name: '春节完善资料送积分', code: 'PF202602001', businessType: '购百', store: '全部门店', shop: '全部店铺', source: '后台创建', creator: 'admin', dateRange: '2026-02-01 至 2026-02-15', status: '已结束' },
  { id: 7, name: '周年庆完善资料有礼', code: 'PF202606002', businessType: '购百', store: '洋湖水街-瑞幸咖啡', shop: '服装', source: '后台创建', creator: '赵六', dateRange: '2026-06-15 至 2026-06-30', status: '已结束' },
  { id: 8, name: '8月开学季完善资料', code: 'PF202608001', businessType: '超市', store: '全部门店', shop: '超市', source: '后台创建', creator: 'admin', dateRange: '2026-08-25 至 2026-09-10', status: '待发布' },
  { id: 9, name: '国庆完善资料送好礼', code: 'PF202610001', businessType: '购百', store: '洋湖水街-麦当劳', shop: '珠宝', source: '后台创建', creator: 'ces', dateRange: '2026-10-01 至 2026-10-07', status: '待发布' },
  { id: 10, name: '双11完善资料狂欢', code: 'PF202611001', businessType: '购百', store: '全部门店', shop: '全部店铺', source: '后台创建', creator: 'admin', dateRange: '2026-11-01 至 2026-11-11', status: '未开始' },
])

function statusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (status === '进行中') return 'success'
  if (status === '未开始') return 'primary'
  if (status === '已结束') return 'info'
  if (status === '待发布') return 'warning'
  return 'info'
}

function handleSearch() { loading.value = true; setTimeout(() => loading.value = false, 500) }
function handleReset() {
  filterDateRange.value = ''; filterName.value = ''; filterCode.value = ''; filterBusiness.value = ''
  filterStore.value = ''; filterShop.value = ''; filterSource.value = ''; filterCreator.value = ''
}
function handleCreate() { router.push('/marketing/perfect-info-gift-create') }
function handleExport() { ElMessage.success('正在导出完善资料有礼数据') }
function handleView(row: PerfectInfoGiftItem) { currentItem.value = row; detailVisible.value = true }
function handleEdit(row: PerfectInfoGiftItem) { router.push('/marketing/perfect-info-gift-create') }
function handleStop(row: PerfectInfoGiftItem) {
  ElMessageBox.confirm(`确认停止活动【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = '已结束'; ElMessage.success('已停止') }).catch(() => {})
}
function handleCopy(row: PerfectInfoGiftItem) {
  tableData.value.unshift({ ...row, id: Date.now(), name: `${row.name}_副本`, code: `PF${Date.now()}` })
  ElMessage.success('已复制')
}
function handleDelete(row: PerfectInfoGiftItem) {
  ElMessageBox.confirm(`确认删除活动【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { tableData.value = tableData.value.filter(i => i.id !== row.id); ElMessage.success('删除成功') })
    .catch(() => {})
}
// 审核事件监听 —— 审核通过/驳回后自动更新本地mock数据
setupAuditListener(tableData, { moduleName: 'PerfectInfoGift' })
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
