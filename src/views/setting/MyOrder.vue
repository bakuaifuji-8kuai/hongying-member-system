<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="订单号">
          <el-input v-model="filterForm.orderNo" placeholder="请输入订单号" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="服务">
          <el-select v-model="filterForm.service" placeholder="请选择服务" clearable style="width: 180px">
            <el-option v-for="s in serviceOptions" :key="s.value" :label="s.label" :value="s.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filterForm.status" placeholder="请选择状态" clearable style="width: 140px">
            <el-option label="已支付" value="已支付" />
            <el-option label="待支付" value="待支付" />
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
        <el-table-column prop="service" label="服务名称" min-width="160" />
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
            <el-button type="primary" link size="small" @click="handleView(row as MyOrderItem)">查看</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'

interface MyOrderItem {
  id: number
  orderNo: string
  service: string
  amount: string
  payType: string
  status: string
  createTime: string
}

const filterForm = reactive({ orderNo: '', service: '', status: '', date: '' })

const serviceOptions = [
  { label: '会员营销系统', value: '会员营销系统' },
  { label: '门店收银系统', value: '门店收银系统' },
  { label: '数据分析大屏', value: '数据分析大屏' },
  { label: '智能客服机器人', value: '智能客服机器人' },
]

const tableData = ref<MyOrderItem[]>([
  { id: 1, orderNo: 'SVC20260724001', service: '会员营销系统', amount: '6999.00', payType: '微信支付', status: '已支付', createTime: '2026-07-24 10:25:30' },
  { id: 2, orderNo: 'SVC20260723001', service: '门店收银系统', amount: '4999.00', payType: '支付宝', status: '已支付', createTime: '2026-07-23 18:45:22' },
  { id: 3, orderNo: 'SVC20260722001', service: '数据分析大屏', amount: '2999.00', payType: '微信支付', status: '待支付', createTime: '2026-07-22 16:20:08' },
  { id: 4, orderNo: 'SVC20260721001', service: '智能客服机器人', amount: '3999.00', payType: '银行转账', status: '已支付', createTime: '2026-07-21 09:30:42' },
  { id: 5, orderNo: 'SVC20260720001', service: '会员营销系统', amount: '6999.00', payType: '微信支付', status: '已取消', createTime: '2026-07-20 15:40:30' },
  { id: 6, orderNo: 'SVC20260719001', service: '门店收银系统', amount: '4999.00', payType: '支付宝', status: '已支付', createTime: '2026-07-19 11:10:15' },
  { id: 7, orderNo: 'SVC20260718001', service: '数据分析大屏', amount: '2999.00', payType: '微信支付', status: '已支付', createTime: '2026-07-18 14:25:30' },
  { id: 8, orderNo: 'SVC20260717001', service: '智能客服机器人', amount: '3999.00', payType: '银行转账', status: '已支付', createTime: '2026-07-17 09:00:00' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (filterForm.orderNo) list = list.filter(i => i.orderNo.includes(filterForm.orderNo))
  if (filterForm.service) list = list.filter(i => i.service === filterForm.service)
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
function handleReset() { filterForm.orderNo = ''; filterForm.service = ''; filterForm.status = ''; filterForm.date = '' }
function handleView(row: MyOrderItem) { ElMessage.success(`查看订单：${row.orderNo}`) }
</script>
