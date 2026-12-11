<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="结算时间">
          <el-date-picker
            v-model="filter.settleTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
            style="width: 260px"
          />
        </el-form-item>
        <el-form-item label="分销员">
          <el-input v-model="filter.staffName" placeholder="请输入分销员姓名" style="width: 180px" />
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model="filter.phone" placeholder="请输入手机号" style="width: 180px" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filter.status" placeholder="全部" style="width: 140px" clearable>
            <el-option label="待结算" value="pending" />
            <el-option label="已结算" value="settled" />
            <el-option label="已取消" value="cancelled" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="action-bar">
      <el-button type="success" @click="handleExport">导出</el-button>
    </div>

    <div class="table-container">
      <el-table :data="tableData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="settleNo" label="结算单号" width="180" />
        <el-table-column prop="staffName" label="分销员" width="120" />
        <el-table-column prop="phone" label="手机号" width="130" />
        <el-table-column prop="orderCount" label="订单数" width="100" align="center" />
        <el-table-column prop="amount" label="结算金额" width="120" align="center">
          <template #default="{ row }">
            <span style="color: #f56c6c; font-weight: 600">¥{{ row.amount }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="settleTime" label="结算时间" width="170" />
        <el-table-column prop="createTime" label="创建时间" width="170" />
        <el-table-column label="操作" width="150" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看详情</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <div class="pagination-container">
      <el-pagination
        v-model:current-page="pagination.currentPage"
        v-model:page-size="pagination.pageSize"
        :page-sizes="[10, 20, 50, 100]"
        :total="pagination.total"
        layout="total, sizes, prev, pager, next, jumper"
        background
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const filter = reactive({
  settleTime: [],
  staffName: '',
  phone: '',
  status: '',
})

const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 25,
})

const tableData = ref([
  { id: 1, settleNo: 'JS202401150001', staffName: '张三', phone: '13800138001', orderCount: 5, amount: '258.00', status: '已结算', settleTime: '2024-01-15 14:30:00', createTime: '2024-01-15 10:00:00' },
  { id: 2, settleNo: 'JS202401150002', staffName: '李四', phone: '13800138002', orderCount: 3, amount: '156.50', status: '待结算', settleTime: '-', createTime: '2024-01-15 11:00:00' },
  { id: 3, settleNo: 'JS202401140003', staffName: '王五', phone: '13800138003', orderCount: 8, amount: '420.00', status: '已结算', settleTime: '2024-01-14 16:00:00', createTime: '2024-01-14 09:00:00' },
  { id: 4, settleNo: 'JS202401140004', staffName: '赵六', phone: '13800138004', orderCount: 2, amount: '89.00', status: '已取消', settleTime: '-', createTime: '2024-01-14 10:30:00' },
  { id: 5, settleNo: 'JS202401130005', staffName: '钱七', phone: '13800138005', orderCount: 10, amount: '680.00', status: '已结算', settleTime: '2024-01-13 15:00:00', createTime: '2024-01-13 08:00:00' },
])

const getStatusType = (status: string) => {
  const map: Record<string, 'primary' | 'success' | 'info' | 'warning' | 'danger'> = {
    '待结算': 'warning',
    '已结算': 'success',
    '已取消': 'info',
  }
  return map[status] || 'info'
}

const handleSearch = () => {
  ElMessage.success('筛选成功')
}

const handleReset = () => {
  filter.settleTime = []
  filter.staffName = ''
  filter.phone = ''
  filter.status = ''
  ElMessage.info('已重置筛选条件')
}

const handleExport = () => {
  ElMessage.success('导出成功')
}

const handleView = (row: any) => {
  ElMessage.info(`查看结算单：${row.settleNo}`)
}
</script>

<style scoped lang="scss">
.page-container {
  padding: 16px;
}

.filter-bar {
  background: #fff;
  padding: 16px;
  border-radius: 4px;
  margin-bottom: 12px;
}

.filter-form {
  margin: 0;
}

.action-bar {
  background: #fff;
  padding: 12px 16px;
  border-radius: 4px;
  margin-bottom: 12px;
  display: flex;
  justify-content: flex-start;
}

.table-container {
  background: #fff;
  padding: 16px;
  border-radius: 4px;
  margin-bottom: 12px;
}

.pagination-container {
  background: #fff;
  padding: 16px;
  border-radius: 4px;
  display: flex;
  justify-content: flex-end;
}
</style>
