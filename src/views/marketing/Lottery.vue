<template>
  <div class="page-container">
    <!-- 抽奖类型卡片 -->
    <div class="type-cards">
      <div class="type-card" v-for="item in lotteryTypes" :key="item.type">
        <div class="type-icon" :style="{ background: item.color }">
          <span>{{ item.icon }}</span>
        </div>
        <div class="type-info">
          <div class="type-name">{{ item.name }}</div>
          <div class="type-desc">{{ item.desc }}</div>
        </div>
        <el-button type="primary" size="small" @click="handleCreate(item.type)">立即新建</el-button>
      </div>
    </div>

    <!-- 筛选条件 -->
    <div class="filter-bar">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="活动时间">
          <el-date-picker
            v-model="filterTime"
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
        <el-form-item label="活动门店">
          <el-select v-model="filterStore" placeholder="全部" style="width: 130px" clearable>
            <el-option label="全部" value="" />
            <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
            <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
            <el-option label="洋湖水街-罗森" value="洋湖水街-罗森" />
          </el-select>
        </el-form-item>
        <el-form-item label="活动类型">
          <el-select v-model="filterType" placeholder="全部" style="width: 130px" clearable>
            <el-option label="全部" value="" />
            <el-option label="免费抽奖" value="免费抽奖" />
            <el-option label="积分抽奖" value="积分抽奖" />
            <el-option label="满额抽奖" value="满额抽奖" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 状态Tab -->
    <el-tabs v-model="activeTab" class="content-tabs">
      <el-tab-pane label="全部" name="all" />
      <el-tab-pane label="待发布" name="待发布" />
      <el-tab-pane label="未开始" name="未开始" />
      <el-tab-pane label="进行中" name="进行中" />
      <el-tab-pane label="已结束" name="已结束" />
    </el-tabs>

    <!-- 操作栏 -->
    <div class="action-bar">
      <el-button type="info" @click="handleViewExportHistory">查看导出历史</el-button>
      <el-button type="success" @click="handleExport">导出</el-button>
    </div>

    <!-- 表格 -->
    <div class="table-container">
      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="activityTime" label="活动时间" width="220" />
        <el-table-column prop="name" label="活动名称" min-width="180" show-overflow-tooltip />
        <el-table-column prop="code" label="活动编码" width="140" />
        <el-table-column prop="store" label="活动门店" width="160" show-overflow-tooltip />
        <el-table-column prop="creator" label="创建人" width="100" />
        <el-table-column prop="type" label="活动类型" width="120" align="center">
          <template #default="{ row }">
            <el-tag size="small" :type="row.type === '免费抽奖' ? 'success' : row.type === '积分抽奖' ? 'warning' : 'danger'">{{ row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
            <el-button type="info" link size="small" @click="handleCopy(row as any)">复制</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 分页 -->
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
const total = ref(334)

const filterTime = ref('')
const filterName = ref('')
const filterCode = ref('')
const filterStore = ref('')
const filterType = ref('')

const activeTab = ref('all')

const lotteryTypes = [
  { type: 1, name: '免费抽奖', desc: '商城内会员即可参与抽奖', icon: '🎁', color: '#409eff' },
  { type: 2, name: '积分抽奖', desc: '用户使用积分参与抽奖', icon: '💰', color: '#67c23a' },
  { type: 3, name: '满额抽奖', desc: '用户消费达标参与抽奖', icon: '🏷️', color: '#e6a23c' },
]

interface LotteryItem {
  id: number
  name: string
  code: string
  store: string
  creator: string
  activityTime: string
  type: string
  status: string
}

const tableData = ref<LotteryItem[]>([
  { id: 1, name: '夏日大转盘抽奖活动', code: 'CJ202607001', store: '全部门店', creator: 'admin', activityTime: '2026-07-15 至 2026-07-31', type: '免费抽奖', status: '进行中' },
  { id: 2, name: '会员日刮刮卡抽奖', code: 'CJ202607002', store: '洋湖水街-瑞幸咖啡', creator: '张三', activityTime: '2026-07-22 至 2026-07-26', type: '积分抽奖', status: '进行中' },
  { id: 3, name: '周年庆砸金蛋活动', code: 'CJ202607003', store: '洋湖水街-麦当劳', creator: '李四', activityTime: '2026-07-10 至 2026-09-10', type: '满额抽奖', status: '未开始' },
  { id: 4, name: '新会员注册抽奖', code: 'CJ202607004', store: '全部门店', creator: 'admin', activityTime: '2026-08-01 至 2026-08-31', type: '免费抽奖', status: '待发布' },
  { id: 5, name: '中秋抽奖活动', code: 'CJ202606001', store: '洋湖水街-罗森', creator: '王五', activityTime: '2026-06-01 至 2026-06-10', type: '积分抽奖', status: '已结束' },
])

function handleSearch() { loading.value = true; setTimeout(() => loading.value = false, 500) }
function handleReset() {
  filterTime.value = ''; filterName.value = ''; filterCode.value = ''
  filterStore.value = ''; filterType.value = ''
}
function handleCreate(type: number) { router.push(`/marketing/lottery-create?type=${type}`) }
function handleExport() { ElMessage.success('正在导出抽奖活动数据') }
function handleViewExportHistory() { ElMessage.info('查看导出历史') }
function handleView(row: LotteryItem) { ElMessage.info(`查看抽奖活动：${row.name}`) }
function handleEdit(row: LotteryItem) { router.push('/marketing/lottery-create') }
function handleCopy(row: LotteryItem) {
  tableData.value.unshift({ ...row, id: Date.now(), name: `${row.name}_副本`, code: `CJ${Date.now()}`, status: '待发布' })
  ElMessage.success('已复制')
}
// 审核事件监听 —— 审核通过/驳回后自动更新本地mock数据
setupAuditListener(tableData, { moduleName: 'Lottery' })
</script>

<style scoped lang="scss">
.type-cards {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}
.type-card {
  flex: 1;
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  .type-icon {
    width: 48px;
    height: 48px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
  }
  .type-info {
    flex: 1;
    .type-name {
      font-size: 16px;
      font-weight: 600;
      color: #303133;
      margin-bottom: 4px;
    }
    .type-desc {
      font-size: 13px;
      color: #909399;
    }
  }
}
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
