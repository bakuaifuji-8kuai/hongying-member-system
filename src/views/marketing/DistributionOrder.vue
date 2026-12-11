<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="订单号">
          <el-input v-model="filterForm.orderNo" placeholder="请输入订单号" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="分销员">
          <el-input v-model="filterForm.distributor" placeholder="请输入分销员" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="日期">
          <el-date-picker v-model="filterForm.date" type="date" placeholder="请选择日期" value-format="YYYY-MM-DD" style="width: 180px" />
        </el-form-item>
        <el-form-item label="佣金状态">
          <el-select v-model="filterForm.status" placeholder="请选择状态" clearable style="width: 140px">
            <el-option label="待结算" value="待结算" />
            <el-option label="已结算" value="已结算" />
            <el-option label="已失效" value="已失效" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="table-container">
      <div class="action-bar">
        <el-button type="success" @click="handleExport">
          <el-icon><component :is="'Download'" /></el-icon>导出
        </el-button>
      </div>
      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="orderNo" label="订单号" width="180" />
        <el-table-column prop="goods" label="商品名称" min-width="200" show-overflow-tooltip />
        <el-table-column prop="amount" label="订单金额" width="120" align="right" />
        <el-table-column prop="distributor" label="分销员" width="120" />
        <el-table-column prop="commission" label="佣金金额" width="120" align="right" />
        <el-table-column prop="status" label="佣金状态" width="110" align="center">
          <template #default="{ row }">
            <el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="orderTime" label="下单时间" width="170" />
        <el-table-column label="操作" width="140" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button v-if="row.status === '待结算'" type="warning" link size="small" @click="handleSettle(row as any)">结算</el-button>
          </template>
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

    <el-dialog v-model="detailVisible" title="订单详情" width="640px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="订单号">{{ currentRow?.orderNo }}</el-descriptions-item>
        <el-descriptions-item label="佣金状态">{{ currentRow?.status }}</el-descriptions-item>
        <el-descriptions-item label="商品名称" :span="2">{{ currentRow?.goods }}</el-descriptions-item>
        <el-descriptions-item label="订单金额">{{ currentRow?.amount }}</el-descriptions-item>
        <el-descriptions-item label="佣金金额">{{ currentRow?.commission }}</el-descriptions-item>
        <el-descriptions-item label="分销员">{{ currentRow?.distributor }}</el-descriptions-item>
        <el-descriptions-item label="下单时间">{{ currentRow?.orderTime }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'

const filterForm = reactive({ orderNo: '', distributor: '', date: '', status: '' })

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(10)

interface DistributionOrderItem {
  orderNo: string
  goods: string
  amount: string
  distributor: string
  commission: string
  status: string
  orderTime: string
}

const tableData = ref<DistributionOrderItem[]>([
  { orderNo: 'TH20260724001', goods: '泓盈夏季女士连衣裙', amount: '328.00', distributor: '林小红', commission: '32.80', status: '待结算', orderTime: '2026-07-24 10:25:30' },
  { orderNo: 'TH20260724002', goods: '美妆护肤套装(夏季限定)', amount: '599.00', distributor: '陈志强', commission: '59.90', status: '待结算', orderTime: '2026-07-24 09:30:15' },
  { orderNo: 'TH20260723001', goods: '男士休闲短袖T恤', amount: '159.00', distributor: '黄丽萍', commission: '15.90', status: '已结算', orderTime: '2026-07-23 18:45:22' },
  { orderNo: 'TH20260723002', goods: '家电数码蓝牙耳机', amount: '899.00', distributor: '王晓明', commission: '89.90', status: '已结算', orderTime: '2026-07-23 14:30:18' },
  { orderNo: 'TH20260722001', goods: '儿童玩具积木套装', amount: '268.00', distributor: '赵敏', commission: '26.80', status: '已结算', orderTime: '2026-07-22 16:20:08' },
  { orderNo: 'TH20260722002', goods: '食品生鲜礼盒装', amount: '188.00', distributor: '周建华', commission: '18.80', status: '待结算', orderTime: '2026-07-22 11:25:18' },
  { orderNo: 'TH20260721001', goods: '家居用品四件套', amount: '459.00', distributor: '吴美玲', commission: '45.90', status: '已结算', orderTime: '2026-07-21 09:30:42' },
  { orderNo: 'TH20260720001', goods: '运动健身瑜伽垫', amount: '129.00', distributor: '郑文斌', commission: '12.90', status: '已失效', orderTime: '2026-07-20 15:40:30' },
  { orderNo: 'TH20260720002', goods: '泓盈夏季男士短裤', amount: '199.00', distributor: '孙丽', commission: '19.90', status: '已结算', orderTime: '2026-07-20 10:25:18' },
  { orderNo: 'TH20260719001', goods: '美妆口红限量版', amount: '329.00', distributor: '冯刚', commission: '32.90', status: '待结算', orderTime: '2026-07-19 13:20:33' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (filterForm.orderNo) list = list.filter(i => i.orderNo.includes(filterForm.orderNo))
  if (filterForm.distributor) list = list.filter(i => i.distributor.includes(filterForm.distributor))
  if (filterForm.status) list = list.filter(i => i.status === filterForm.status)
  return list
})

function statusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (status === '已结算') return 'success'
  if (status === '待结算') return 'warning'
  return 'info'
}

const detailVisible = ref(false)
const currentRow = ref<DistributionOrderItem>()

function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() { filterForm.orderNo = ''; filterForm.distributor = ''; filterForm.date = ''; filterForm.status = '' }
function handleExport() { ElMessage.success('正在导出分销订单数据') }
function handleView(row: DistributionOrderItem) {
  currentRow.value = row
  detailVisible.value = true
}
function handleSettle(row: DistributionOrderItem) {
  ElMessage.success(`订单 ${row.orderNo} 已结算，佣金 ${row.commission} 元`)
  row.status = '已结算'
}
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
.action-bar {
  padding: 12px 0;
  display: flex;
  gap: 10px;
}
.pagination-container {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}
</style>
