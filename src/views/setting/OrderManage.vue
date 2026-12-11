<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="订单号">
          <el-input v-model="filterForm.orderNo" placeholder="请输入订单号" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="套餐">
          <el-select v-model="filterForm.plan" placeholder="请选择套餐" clearable style="width: 160px">
            <el-option label="基础版" value="基础版" />
            <el-option label="专业版" value="专业版" />
            <el-option label="企业版" value="企业版" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filterForm.status" placeholder="请选择状态" clearable style="width: 140px">
            <el-option label="待支付" value="待支付" />
            <el-option label="已支付" value="已支付" />
            <el-option label="已取消" value="已取消" />
          </el-select>
        </el-form-item>
        <el-form-item label="日期">
          <el-date-picker v-model="filterForm.date" type="date" placeholder="请选择日期" value-format="YYYY-MM-DD" style="width: 180px" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">
            <el-icon><component :is="'Search'" /></el-icon>筛选
          </el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="table-container">
      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="orderNo" label="订单号" width="170" />
        <el-table-column prop="plan" label="套餐名称" width="120" />
        <el-table-column prop="quantity" label="购买数量" width="100" align="center" />
        <el-table-column prop="amount" label="金额" width="120" align="right" />
        <el-table-column prop="payType" label="支付方式" width="120" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="170" />
        <el-table-column label="操作" width="120" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as OrderItem)">查看</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'

interface OrderItem {
  id: number
  orderNo: string
  plan: string
  quantity: number
  amount: string
  payType: string
  status: string
  createTime: string
}

const filterForm = reactive({ orderNo: '', plan: '', status: '', date: '' })

const tableData = ref<OrderItem[]>([
  { id: 1, orderNo: 'ORD20260724001', plan: '专业版', quantity: 2, amount: '13998.00', payType: '微信支付', status: '已支付', createTime: '2026-07-24 10:25:30' },
  { id: 2, orderNo: 'ORD20260724002', plan: '基础版', quantity: 1, amount: '2999.00', payType: '支付宝', status: '已支付', createTime: '2026-07-24 09:30:15' },
  { id: 3, orderNo: 'ORD20260723001', plan: '企业版', quantity: 1, amount: '19999.00', payType: '银行转账', status: '待支付', createTime: '2026-07-23 18:45:22' },
  { id: 4, orderNo: 'ORD20260723002', plan: '专业版', quantity: 3, amount: '20997.00', payType: '微信支付', status: '已支付', createTime: '2026-07-23 14:30:18' },
  { id: 5, orderNo: 'ORD20260722001', plan: '基础版', quantity: 2, amount: '5998.00', payType: '支付宝', status: '已取消', createTime: '2026-07-22 16:20:08' },
  { id: 6, orderNo: 'ORD20260722002', plan: '专业版', quantity: 1, amount: '6999.00', payType: '微信支付', status: '已支付', createTime: '2026-07-22 11:25:18' },
  { id: 7, orderNo: 'ORD20260721001', plan: '企业版', quantity: 2, amount: '39998.00', payType: '银行转账', status: '已支付', createTime: '2026-07-21 09:30:42' },
  { id: 8, orderNo: 'ORD20260720001', plan: '基础版', quantity: 1, amount: '2999.00', payType: '微信支付', status: '待支付', createTime: '2026-07-20 15:40:30' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (filterForm.orderNo) list = list.filter(i => i.orderNo.includes(filterForm.orderNo))
  if (filterForm.plan) list = list.filter(i => i.plan === filterForm.plan)
  if (filterForm.status) list = list.filter(i => i.status === filterForm.status)
  if (filterForm.date) list = list.filter(i => i.createTime.startsWith(filterForm.date))
  return list
})

function statusType(status: string) {
  if (status === '已支付') return 'success'
  if (status === '待支付') return 'warning'
  return 'info'
}

function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() { filterForm.orderNo = ''; filterForm.plan = ''; filterForm.status = ''; filterForm.date = '' }
function handleView(row: OrderItem) { ElMessage.success(`查看订单：${row.orderNo}`) }
</script>
