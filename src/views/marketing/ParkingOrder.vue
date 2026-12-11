<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="车牌号">
          <el-input v-model="filterForm.plate" placeholder="请输入车牌号" clearable style="width: 160px" />
        </el-form-item>
        <el-form-item label="订单号">
          <el-input v-model="filterForm.orderNo" placeholder="请输入订单号" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="门店">
          <el-select v-model="filterForm.shop" placeholder="请选择门店" clearable style="width: 180px">
            <el-option label="洋湖水街库迪咖啡" value="洋湖水街库迪咖啡" />
            <el-option label="洋湖水街瑞幸咖啡" value="洋湖水街瑞幸咖啡" />
            <el-option label="洋湖水街海底捞火锅" value="洋湖水街海底捞火锅" />
            <el-option label="洋湖水街吉野家" value="洋湖水街吉野家" />
          </el-select>
        </el-form-item>
        <el-form-item label="日期">
          <el-date-picker v-model="filterForm.date" type="date" placeholder="请选择日期" value-format="YYYY-MM-DD" style="width: 180px" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filterForm.status" placeholder="请选择状态" clearable style="width: 140px">
            <el-option label="已支付" value="已支付" />
            <el-option label="待支付" value="待支付" />
            <el-option label="已退款" value="已退款" />
            <el-option label="已欠费" value="已欠费" />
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
        <el-table-column prop="plate" label="车牌号" width="120" align="center" />
        <el-table-column prop="parking" label="停车场" min-width="160" />
        <el-table-column prop="inTime" label="入场时间" width="170" />
        <el-table-column prop="outTime" label="出场时间" width="170" />
        <el-table-column prop="duration" label="停车时长" width="120" align="center" />
        <el-table-column prop="amount" label="金额(元)" width="100" align="right" />
        <el-table-column prop="discount" label="优惠金额" width="100" align="right" />
        <el-table-column prop="paid" label="实付(元)" width="100" align="right" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="160" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button v-if="row.status === '已支付'" type="warning" link size="small" @click="handleRefund(row as any)">退款</el-button>
            <el-button v-if="row.status === '待支付'" type="success" link size="small" @click="handlePay(row as any)">催缴</el-button>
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
        <el-descriptions-item label="状态">{{ currentRow?.status }}</el-descriptions-item>
        <el-descriptions-item label="车牌号">{{ currentRow?.plate }}</el-descriptions-item>
        <el-descriptions-item label="停车场">{{ currentRow?.parking }}</el-descriptions-item>
        <el-descriptions-item label="入场时间">{{ currentRow?.inTime }}</el-descriptions-item>
        <el-descriptions-item label="出场时间">{{ currentRow?.outTime }}</el-descriptions-item>
        <el-descriptions-item label="停车时长">{{ currentRow?.duration }}</el-descriptions-item>
        <el-descriptions-item label="金额">{{ currentRow?.amount }} 元</el-descriptions-item>
        <el-descriptions-item label="优惠金额">{{ currentRow?.discount }} 元</el-descriptions-item>
        <el-descriptions-item label="实付">{{ currentRow?.paid }} 元</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const filterForm = reactive({ plate: '', orderNo: '', shop: '', date: '', status: '' })
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(12)

interface ParkingOrderItem {
  orderNo: string
  plate: string
  parking: string
  shop: string
  inTime: string
  outTime: string
  duration: string
  amount: string
  discount: string
  paid: string
  status: string
}

const tableData = ref<ParkingOrderItem[]>([
  { orderNo: 'PO20260724001', plate: '粤B12345', parking: '库迪咖啡地下停车场', shop: '洋湖水街库迪咖啡', inTime: '2026-07-24 09:25:30', outTime: '2026-07-24 14:10:15', duration: '4小时45分', amount: '25.00', discount: '10.00', paid: '15.00', status: '已支付' },
  { orderNo: 'PO20260724002', plate: '粤B67890', parking: '瑞幸咖啡地面停车场', shop: '洋湖水街瑞幸咖啡', inTime: '2026-07-24 10:30:18', outTime: '2026-07-24 12:05:22', duration: '1小时35分', amount: '6.00', discount: '6.00', paid: '0.00', status: '已支付' },
  { orderNo: 'PO20260724003', plate: '粤A88988', parking: '海底捞火锅地下停车场', shop: '洋湖水街海底捞火锅', inTime: '2026-07-24 08:15:42', outTime: '2026-07-24 16:20:08', duration: '8小时5分', amount: '28.00', discount: '5.00', paid: '23.00', status: '已支付' },
  { orderNo: 'PO20260724004', plate: '粤B55678', parking: '吉野家屋顶停车场', shop: '洋湖水街吉野家', inTime: '2026-07-24 13:20:33', outTime: '2026-07-24 14:45:18', duration: '1小时25分', amount: '8.00', discount: '0.00', paid: '8.00', status: '已支付' },
  { orderNo: 'PO20260724005', plate: '粤S33221', parking: '库迪咖啡VIP停车场', shop: '洋湖水街库迪咖啡', inTime: '2026-07-24 11:10:55', outTime: '', duration: '停车中', amount: '0.00', discount: '0.00', paid: '0.00', status: '待支付' },
  { orderNo: 'PO20260723001', plate: '粤B99876', parking: '库迪咖啡地下停车场', shop: '洋湖水街库迪咖啡', inTime: '2026-07-23 19:30:42', outTime: '2026-07-24 09:20:15', duration: '13小时50分', amount: '50.00', discount: '0.00', paid: '50.00', status: '已支付' },
  { orderNo: 'PO20260723002', plate: '粤B12567', parking: '瑞幸咖啡地面停车场', shop: '洋湖水街瑞幸咖啡', inTime: '2026-07-23 15:45:18', outTime: '2026-07-23 18:25:30', duration: '2小时40分', amount: '12.00', discount: '0.00', paid: '12.00', status: '已支付' },
  { orderNo: 'PO20260722001', plate: '粤A77655', parking: '海底捞火锅地下停车场', shop: '洋湖水街海底捞火锅', inTime: '2026-07-22 10:05:22', outTime: '2026-07-22 11:30:08', duration: '1小时25分', amount: '4.00', discount: '4.00', paid: '0.00', status: '已退款' },
  { orderNo: 'PO20260722002', plate: '粤B44556', parking: '吉野家屋顶停车场', shop: '洋湖水街吉野家', inTime: '2026-07-22 14:25:18', outTime: '', duration: '欠费未出场', amount: '45.00', discount: '0.00', paid: '0.00', status: '已欠费' },
  { orderNo: 'PO20260721001', plate: '粤B33214', parking: '库迪咖啡地下停车场', shop: '洋湖水街库迪咖啡', inTime: '2026-07-21 09:30:55', outTime: '2026-07-21 12:10:20', duration: '2小时40分', amount: '15.00', discount: '5.00', paid: '10.00', status: '已支付' },
  { orderNo: 'PO20260721002', plate: '粤G55678', parking: '瑞幸咖啡地面停车场', shop: '洋湖水街瑞幸咖啡', inTime: '2026-07-21 16:20:33', outTime: '2026-07-21 19:15:42', duration: '2小时55分', amount: '9.00', discount: '3.00', paid: '6.00', status: '已支付' },
  { orderNo: 'PO20260720001', plate: '粤B11223', parking: '海底捞火锅地下停车场', shop: '洋湖水街海底捞火锅', inTime: '2026-07-20 11:45:08', outTime: '2026-07-20 15:30:18', duration: '3小时45分', amount: '14.00', discount: '0.00', paid: '14.00', status: '已支付' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (filterForm.plate) list = list.filter(i => i.plate.includes(filterForm.plate))
  if (filterForm.orderNo) list = list.filter(i => i.orderNo.includes(filterForm.orderNo))
  if (filterForm.shop) list = list.filter(i => i.shop === filterForm.shop)
  if (filterForm.date) list = list.filter(i => i.inTime.startsWith(filterForm.date))
  if (filterForm.status) list = list.filter(i => i.status === filterForm.status)
  return list
})

function statusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (status === '已支付') return 'success'
  if (status === '待支付') return 'warning'
  if (status === '已退款') return 'info'
  return 'danger'
}

const detailVisible = ref(false)
const currentRow = ref<ParkingOrderItem>()

function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() {
  filterForm.plate = ''
  filterForm.orderNo = ''
  filterForm.shop = ''
  filterForm.date = ''
  filterForm.status = ''
}
function handleView(row: ParkingOrderItem) {
  currentRow.value = row
  detailVisible.value = true
}
function handleRefund(row: ParkingOrderItem) {
  ElMessageBox.confirm(`确认对订单【${row.orderNo}】进行退款吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = '已退款'; ElMessage.success('退款成功') })
    .catch(() => {})
}
function handlePay(row: ParkingOrderItem) {
  ElMessage.success(`已向车牌【${row.plate}】发送催缴短信`)
}
function handleExport() {
  ElMessage.success('正在导出停车订单数据')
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
