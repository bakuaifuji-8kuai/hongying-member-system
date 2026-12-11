<template>
  <div class="douyin-group-page">
    <!-- 顶部操作栏 -->
    <div class="page-toolbar">
      <el-button type="primary" @click="handleAdd">新建活动</el-button>
      <div class="toolbar-right">
        <el-button @click="handleViewExportHistory">查看导出历史</el-button>
        <el-button type="success" @click="handleExport">导出</el-button>
      </div>
    </div>

    <!-- 状态Tab -->
    <el-tabs v-model="activeTab" @tab-change="handleTabChange">
      <el-tab-pane label="全部" name="all" />
      <el-tab-pane label="待提交" name="pending" />
      <el-tab-pane label="待内部审核" name="inner_review" />
      <el-tab-pane label="待抖音审核" name="douyin_review" />
      <el-tab-pane label="已发布" name="published" />
      <el-tab-pane label="进行中" name="running" />
      <el-tab-pane label="已驳回" name="rejected" />
      <el-tab-pane label="已结束" name="ended" />
    </el-tabs>

    <!-- 筛选区 -->
    <div class="filter-section">
      <el-form :inline="true" :model="filterForm" class="filter-form">
        <el-form-item label="活动时间">
          <el-date-picker
            v-model="filterForm.dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
            style="width: 260px"
          />
        </el-form-item>
        <el-form-item label="活动编码">
          <el-input v-model="filterForm.activityCode" placeholder="活动编码" clearable style="width: 160px" />
        </el-form-item>
        <el-form-item label="活动名称">
          <el-input v-model="filterForm.activityName" placeholder="活动名称" clearable style="width: 160px" />
        </el-form-item>
        <el-form-item label="优惠券编码">
          <el-input v-model="filterForm.couponCode" placeholder="优惠券编码" clearable style="width: 160px" />
        </el-form-item>
        <el-form-item label="抖音团购ID">
          <el-input v-model="filterForm.douyinId" placeholder="抖音团购ID" clearable style="width: 160px" />
        </el-form-item>
        <el-form-item label="抖音团购状态">
          <el-select v-model="filterForm.status" placeholder="全部" clearable style="width: 140px">
            <el-option label="待提交" value="pending" />
            <el-option label="待内部审核" value="inner_review" />
            <el-option label="待抖音审核" value="douyin_review" />
            <el-option label="已发布" value="published" />
            <el-option label="进行中" value="running" />
            <el-option label="已驳回" value="rejected" />
            <el-option label="已结束" value="ended" />
          </el-select>
        </el-form-item>
        <el-form-item label="创建人">
          <el-input v-model="filterForm.creator" placeholder="创建人" clearable style="width: 140px" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleFilter">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 表格 -->
    <el-table :data="tableData" border style="width: 100%">
      <el-table-column prop="activityCode" label="活动编码" min-width="150" />
      <el-table-column prop="activityName" label="活动名称" min-width="180" />
      <el-table-column prop="couponName" label="优惠券" min-width="180" />
      <el-table-column label="操作" width="240" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
          <el-button type="primary" link size="small" @click="handleCopy(row as any)">复制</el-button>
          <el-button type="primary" link size="small" @click="handleActivityData(row as any)">活动数据</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <div class="pagination-wrapper">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :total="total"
        :page-sizes="[10, 20, 50]"
        layout="total, prev, pager, next, jumper, sizes"
        background
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const router = useRouter()

const activeTab = ref('all')
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(17)

const filterForm = reactive({
  dateRange: [],
  activityCode: '',
  activityName: '',
  couponCode: '',
  douyinId: '',
  status: '',
  creator: '',
})

function handleTabChange() {
  ElMessage.info(`切换到: ${activeTab.value}`)
}

function handleFilter() {
  ElMessage.success('筛选成功')
}

function handleReset() {
  Object.assign(filterForm, {
    dateRange: [],
    activityCode: '',
    activityName: '',
    couponCode: '',
    douyinId: '',
    status: '',
    creator: '',
  })
}

function handleAdd() {
  router.push('/marketing/douyin-group-create')
}

function handleView(row: any) {
  ElMessage.info(`查看活动: ${row.activityName}`)
}

function handleCopy(row: any) {
  ElMessage.info(`复制活动: ${row.activityName}`)
}

function handleActivityData(row: any) {
  ElMessage.info(`活动数据: ${row.activityName}`)
}

function handleExport() {
  ElMessage.success('正在导出数据')
}

function handleViewExportHistory() {
  ElMessage.info('查看导出历史')
}

interface DouyinGroupItem {
  activityCode: string
  activityName: string
  couponName: string
}

const tableData = ref<DouyinGroupItem[]>([
  { activityCode: 'DY202607001', activityName: '夏季抖音团购活动', couponName: '满100减20券' },
  { activityCode: 'DY202607002', activityName: '周末特惠团购', couponName: '满200减50券' },
  { activityCode: 'DY202607003', activityName: '端午节团购活动', couponName: '9折优惠券' },
  { activityCode: 'DY202607004', activityName: '七夕节团购', couponName: '满300减80券' },
  { activityCode: 'DY202607005', activityName: '暑期亲子套餐', couponName: '8.5折优惠券' },
])
</script>

<style scoped lang="scss">
.douyin-group-page {
  .page-toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
    .toolbar-right {
      display: flex;
      gap: 8px;
    }
  }
  .filter-section {
    background: #fff;
    padding: 16px 20px;
    border-radius: 4px;
    margin-bottom: 16px;
    .filter-form {
      display: flex;
      flex-wrap: wrap;
      gap: 0;
    }
  }
  .pagination-wrapper {
    display: flex;
    justify-content: flex-end;
    margin-top: 16px;
  }
}
</style>
