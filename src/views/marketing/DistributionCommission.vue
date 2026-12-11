<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="分销员姓名">
          <el-input v-model="filterForm.name" placeholder="请输入分销员姓名" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="时间范围">
          <el-date-picker v-model="filterForm.dateRange" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" value-format="YYYY-MM-DD" style="width: 240px" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="table-container">
      <el-table :data="tableData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="distributorName" label="分销员姓名" width="120" />
        <el-table-column prop="phone" label="手机号" width="140" />
        <el-table-column prop="orderNo" label="订单编号" width="160" />
        <el-table-column prop="goodsName" label="商品名称" min-width="180" />
        <el-table-column prop="orderAmount" label="订单金额" width="120" align="right" />
        <el-table-column prop="commissionRate" label="佣金比例" width="100" align="center">
          <template #default="{ row }"><el-tag size="small">{{ row.commissionRate }}%</el-tag></template>
        </el-table-column>
        <el-table-column prop="commissionAmount" label="佣金金额" width="120" align="right">
          <template #default="{ row }"><el-tag type="warning" size="small">{{ row.commissionAmount }}</el-tag></template>
        </el-table-column>
        <el-table-column prop="level" label="佣金级别" width="120" align="center">
          <template #default="{ row }"><el-tag size="small">{{ row.level }}</el-tag></template>
        </el-table-column>
        <el-table-column prop="createTime" label="产生时间" width="170" />
        <el-table-column prop="status" label="状态" width="110" align="center">
          <template #default="{ row }"><el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag></template>
        </el-table-column>
      </el-table>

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
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const filterForm = reactive({ name: '', dateRange: [] })
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(3)

interface DistributionCommissionItem { distributorName: string; phone: string; orderNo: string; goodsName: string; orderAmount: string; commissionRate: string; commissionAmount: string; level: string; createTime: string; status: string }
const tableData = ref<DistributionCommissionItem[]>([
  { distributorName: '林小红', phone: '13900139001', orderNo: 'DD20260724001', goodsName: '夏季新款连衣裙', orderAmount: '399.00', commissionRate: '15', commissionAmount: '59.85', level: '一级佣金', createTime: '2026-07-24 10:30:15', status: '待结算' },
  { distributorName: '陈志强', phone: '13900139002', orderNo: 'DD20260724002', goodsName: '男士休闲T恤', orderAmount: '199.00', commissionRate: '10', commissionAmount: '19.90', level: '一级佣金', createTime: '2026-07-24 09:25:30', status: '已结算' },
  { distributorName: '黄丽萍', phone: '13900139003', orderNo: 'DD20260723003', goodsName: '夏季防晒衣', orderAmount: '299.00', commissionRate: '12', commissionAmount: '35.88', level: '二级佣金', createTime: '2026-07-23 14:45:22', status: '待结算' },
])

function statusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' { return status === '已结算' ? 'success' : 'warning' }
function handleSearch() { ElMessage.success('查询成功') }
function handleReset() { filterForm.name = ''; filterForm.dateRange = [] }
</script>

<style scoped lang="scss">
.filter-bar {
  background: #fff;
  padding: 16px 20px 0;
  border-radius: 4px;
  margin-bottom: 12px;
}
.table-container {
  background: #fff;
  padding: 0 20px 16px;
  border-radius: 4px;
}
.pagination-container {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}
</style>