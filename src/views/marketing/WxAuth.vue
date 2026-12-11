<template>
  <div class="page-container">
    <div class="table-container">
      <div class="filter-bar">
        <el-form :inline="true" class="filter-form">
          <el-form-item label="更新时间">
            <el-date-picker
              v-model="filterDateRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              style="width: 320px"
            />
          </el-form-item>
          <el-form-item label="会员卡号">
            <el-input v-model="filterCardNo" placeholder="会员卡号" style="width: 180px" />
          </el-form-item>
          <el-form-item label="会员手机号">
            <el-input v-model="filterPhone" placeholder="会员手机号" style="width: 160px" />
          </el-form-item>
          <el-form-item label="授权状态">
            <el-select v-model="filterStatus" placeholder="全部" style="width: 120px">
              <el-option label="全部" value="" />
              <el-option label="已授权" value="已授权" />
              <el-option label="已取消" value="已取消" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">筛选</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>

      <div class="action-bar">
        <el-link type="primary" :underline="false" @click="handleExportHistory">查看导出历史</el-link>
        <el-button type="success" @click="handleExport">导出</el-button>
      </div>

      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column prop="updateTime" label="更新时间" width="180" />
        <el-table-column prop="cardNo" label="会员卡号" width="180" />
        <el-table-column prop="phone" label="会员手机号" width="140" />
        <el-table-column prop="status" label="授权状态" width="120" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === '已授权' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="filteredData.length"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'

const filterDateRange = ref<[Date, Date] | null>(null)
const filterCardNo = ref('')
const filterPhone = ref('')
const filterStatus = ref('')
const currentPage = ref(1)
const pageSize = ref(10)

interface WxAuthItem {
  updateTime: string
  cardNo: string
  phone: string
  status: string
}

const tableData = ref<WxAuthItem[]>([
  { updateTime: '2026-07-24 10:25:30', cardNo: '888800000001', phone: '13900139001', status: '已授权' },
  { updateTime: '2026-07-24 09:30:15', cardNo: '888800000002', phone: '13900139002', status: '已授权' },
  { updateTime: '2026-07-23 18:45:22', cardNo: '888800000003', phone: '13900139003', status: '已授权' },
  { updateTime: '2026-07-23 14:30:18', cardNo: '888800000004', phone: '13900139004', status: '已取消' },
  { updateTime: '2026-07-22 16:20:08', cardNo: '888800000005', phone: '13900139005', status: '已授权' },
  { updateTime: '2026-07-22 11:25:18', cardNo: '888800000006', phone: '13900139006', status: '已授权' },
  { updateTime: '2026-07-21 09:15:42', cardNo: '888800000007', phone: '13900139007', status: '已取消' },
  { updateTime: '2026-07-20 15:40:30', cardNo: '888800000008', phone: '13900139008', status: '已授权' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (filterCardNo.value) list = list.filter(i => i.cardNo.includes(filterCardNo.value))
  if (filterPhone.value) list = list.filter(i => i.phone.includes(filterPhone.value))
  if (filterStatus.value) list = list.filter(i => i.status === filterStatus.value)
  return list
})

function handleSearch() {
  currentPage.value = 1
  ElMessage.success('筛选成功')
}

function handleReset() {
  filterDateRange.value = null
  filterCardNo.value = ''
  filterPhone.value = ''
  filterStatus.value = ''
  currentPage.value = 1
  ElMessage.info('已重置筛选条件')
}

function handleExport() {
  ElMessage.success('正在导出数据')
}

function handleExportHistory() {
  ElMessage.info('查看导出历史')
}

function handleSizeChange(val: number) {
  pageSize.value = val
}

function handleCurrentChange(val: number) {
  currentPage.value = val
}
</script>

<style scoped lang="scss">
.filter-bar {
  margin-bottom: 16px;
}

.action-bar {
  margin-bottom: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
