<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="统计时间">
          <el-date-picker v-model="filterForm.dateRange" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" value-format="YYYY-MM-DD" style="width: 240px" />
        </el-form-item>
        <el-form-item label="计费门店">
          <el-select v-model="filterForm.shop" placeholder="请选择计费门店" clearable style="width: 200px">
            <el-option label="洋湖水街总店" value="洋湖水街总店" />
            <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
            <el-option label="天心阁古玩城-CoCo都可茶饮" value="天心阁古玩城-CoCo都可茶饮" />
            <el-option label="洋湖水街-福田店" value="洋湖水街-福田店" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="table-container">
      <el-row :gutter="20" style="margin-bottom: 20px">
        <el-col :span="6">
          <el-card shadow="hover" style="text-align: center">
            <div class="card-title">总发送条数</div>
            <div class="card-value">{{ totalCount }}</div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card shadow="hover" style="text-align: center">
            <div class="card-title">成功条数</div>
            <div class="card-value success">{{ successCount }}</div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card shadow="hover" style="text-align: center">
            <div class="card-title">失败条数</div>
            <div class="card-value danger">{{ failCount }}</div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card shadow="hover" style="text-align: center">
            <div class="card-title">总费用(元)</div>
            <div class="card-value warning">{{ totalFee }}</div>
          </el-card>
        </el-col>
      </el-row>
      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="shop" label="计费门店" width="160" />
        <el-table-column prop="massName" label="短信群发" min-width="180" show-overflow-tooltip />
        <el-table-column prop="date" label="统计日期" width="120" />
        <el-table-column prop="sendCount" label="发送总数" width="120" align="center">
          <template #header>
            <el-tooltip content="短信消息发送的成功条数和失败条数总和，不包含待发送、发送中的条数" placement="top">
              <span>发送总数 <el-icon style="vertical-align: middle;"><component :is="'QuestionFilled'" /></el-icon></span>
            </el-tooltip>
          </template>
        </el-table-column>
        <el-table-column prop="successCount" label="成功条数" width="120" align="center">
          <template #header>
            <el-tooltip content="用门店的计费占比计算成功条数，四舍五入，因此汇总的总数可能大于实际的成功总数" placement="top">
              <span>成功条数 <el-icon style="vertical-align: middle;"><component :is="'QuestionFilled'" /></el-icon></span>
            </el-tooltip>
          </template>
        </el-table-column>
        <el-table-column prop="failCount" label="失败条数" width="120" align="center">
          <template #header>
            <el-tooltip content="用门店的计费占比计算失败条数，四舍五入，因此汇总的总数可能大于实际的失败总数" placement="top">
              <span>失败条数 <el-icon style="vertical-align: middle;"><component :is="'QuestionFilled'" /></el-icon></span>
            </el-tooltip>
          </template>
        </el-table-column>
        <el-table-column prop="successRate" label="成功率" width="120" align="center">
          <template #default="{ row }"><el-tag size="small">{{ row.successRate }}%</el-tag></template>
        </el-table-column>
        <el-table-column prop="fee" label="费用(元)" width="120" align="right" />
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
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'

const filterForm = reactive({ dateRange: [] as string[], shop: '' })
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(8)
const totalCount = ref(12560)
const successCount = ref(12380)
const failCount = ref(180)
const totalFee = ref('3,768.00')

interface SmsBillingItem { shop: string; massName: string; date: string; sendCount: number; successCount: number; failCount: number; successRate: string; fee: string }
const tableData = ref<SmsBillingItem[]>([
  { shop: '洋湖水街总店', massName: '夏季促销会员通知', date: '2026-07-24', sendCount: 4280, successCount: 4210, failCount: 70, successRate: '98.4', fee: '1,284.00' },
  { shop: '洋湖水街-瑞幸咖啡', massName: '夏季促销会员通知', date: '2026-07-24', sendCount: 2140, successCount: 2115, failCount: 25, successRate: '98.8', fee: '642.00' },
  { shop: '天心阁古玩城-CoCo都可茶饮', massName: '会员日提醒', date: '2026-07-23', sendCount: 3200, successCount: 3168, failCount: 32, successRate: '99.0', fee: '960.00' },
  { shop: '洋湖水街-福田店', massName: '会员日提醒', date: '2026-07-23', sendCount: 1850, successCount: 1828, failCount: 22, successRate: '98.8', fee: '555.00' },
  { shop: '洋湖水街总店', massName: '积分到期提醒', date: '2026-07-22', sendCount: 980, successCount: 965, failCount: 15, successRate: '98.5', fee: '294.00' },
  { shop: '洋湖水街-瑞幸咖啡', massName: '优惠券到账通知', date: '2026-07-21', sendCount: 560, successCount: 552, failCount: 8, successRate: '98.6', fee: '168.00' },
  { shop: '天心阁古玩城-CoCo都可茶饮', massName: '生日祝福群发', date: '2026-07-20', sendCount: 128, successCount: 126, failCount: 2, successRate: '98.4', fee: '38.40' },
  { shop: '洋湖水街-福田店', massName: '节日活动通知', date: '2026-07-19', sendCount: 460, successCount: 454, failCount: 6, successRate: '98.7', fee: '138.00' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (filterForm.shop) list = list.filter(i => i.shop === filterForm.shop)
  return list
})

function handleSearch() { ElMessage.success('查询成功') }
function handleReset() { filterForm.dateRange = []; filterForm.shop = '' }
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
  padding: 16px 20px;
  border-radius: 4px;
}
.card-title {
  font-size: 14px;
  color: #909399;
  margin-bottom: 8px;
}
.card-value {
  font-size: 24px;
  font-weight: 600;
  color: #303133;
}
.card-value.success { color: #67c23a; }
.card-value.danger { color: #f56c6c; }
.card-value.warning { color: #e6a23c; }
.pagination-container {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}
</style>
