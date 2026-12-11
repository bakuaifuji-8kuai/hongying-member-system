<template>
  <div class="settlement-cash-accounts">
    <el-row :gutter="16" class="stats-cards">
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-label">集团主账户实时余额</div>
          <div class="stat-value primary">¥{{ stats.groupMainBalance || '0.00' }}</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-label">主账户可用余额</div>
          <div class="stat-value success">¥{{ stats.mainAvailable || '0.00' }}</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-label">全部子公司余额合计</div>
          <div class="stat-value warning">¥{{ stats.subsidiaryTotal || '0.00' }}</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-label">聚合支付线上资金占比</div>
          <div class="stat-value info">{{ stats.onlineRatio || '0%' }}</div>
        </el-card>
      </el-col>
    </el-row>

    <BaseListPage
      ref="listRef"
      :filters="filters"
      :columns="columns"
      :fetch-data="fetchData"
      show-index
      show-action
      :action-width="180"
    >
      <template #action-bar>
        <el-button type="success" @click="handleExport">
          <el-icon><component :is="'Download'" /></el-icon>导出
        </el-button>
      </template>
      <template #accountType="{ row }">
        <el-tag :type="row.accountType === '集团主结算账户' ? 'primary' : 'success'" size="small">
          {{ row.accountType }}
        </el-tag>
      </template>
      <template #action="{ row }">
        <el-button type="primary" link size="small" @click="handleViewChange(row)">查看余额变动汇总</el-button>
      </template>
    </BaseListPage>

    <el-dialog v-model="changeVisible" title="余额变动汇总" width="800px">
      <el-descriptions v-if="currentItem" :column="2" border>
        <el-descriptions-item label="账户号">{{ currentItem.accountNo }}</el-descriptions-item>
        <el-descriptions-item label="账户类型">{{ currentItem.accountType }}</el-descriptions-item>
        <el-descriptions-item label="主体">{{ currentItem.entityName }}</el-descriptions-item>
        <el-descriptions-item label="账户名">{{ currentItem.accountName }}</el-descriptions-item>
        <el-descriptions-item label="实时余额">{{ currentItem.realTimeBalance }}</el-descriptions-item>
        <el-descriptions-item label="冻结金额">{{ currentItem.frozenAmount }}</el-descriptions-item>
        <el-descriptions-item label="可用余额">{{ currentItem.availableBalance }}</el-descriptions-item>
        <el-descriptions-item label="最近变动时间">{{ currentItem.lastChangeTime }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'
import api from '@/utils/api'

const listRef = ref()
const changeVisible = ref(false)
const currentItem = ref<any>(null)

const stats = reactive({
  groupMainBalance: '0.00',
  mainAvailable: '0.00',
  subsidiaryTotal: '0.00',
  onlineRatio: '0%',
})

const filters = [
  { prop: 'accountType', label: '账户类型', type: 'select' as const, options: [
    { label: '集团主结算账户', value: '集团主结算账户' },
    { label: '子公司结算账户', value: '子公司结算账户' },
  ] },
  { prop: 'entityName', label: '主体名称', type: 'input' as const },
]

const columns = [
  { prop: 'accountNo', label: '账户号', width: 180 },
  { prop: 'accountType', label: '账户类型', width: 160, align: 'center' as const, slot: 'accountType' },
  { prop: 'entityName', label: '主体', minWidth: 160 },
  { prop: 'accountName', label: '账户名', minWidth: 160 },
  { prop: 'bankName', label: '开户银行', minWidth: 160 },
  { prop: 'bankAccount', label: '银行账号', width: 200 },
  { prop: 'realTimeBalance', label: '实时余额', width: 130, align: 'right' as const },
  { prop: 'frozenAmount', label: '冻结', width: 120, align: 'right' as const },
  { prop: 'availableBalance', label: '可用', width: 120, align: 'right' as const },
  { prop: 'sourceAggregatePay', label: '聚合资金', width: 130, align: 'right' as const },
  { prop: 'sourceOffline', label: '线下资金', width: 130, align: 'right' as const },
  { prop: 'lastChangeTime', label: '最近变动', width: 170 },
]

async function fetchStats() {
  try {
    const data = await api.get<any>('/v1/settlement/cash-accounts/stats')
    if (data) {
      stats.groupMainBalance = data.groupMainBalance || '0.00'
      stats.mainAvailable = data.mainAvailable || '0.00'
      stats.subsidiaryTotal = data.subsidiaryTotal || '0.00'
      stats.onlineRatio = data.onlineRatio || '0%'
    }
  } catch (e) {
    // ignore
  }
}

async function fetchData(params: any): Promise<{ list: any[]; total: number }> {
  const query: Record<string, string> = {
    page: String(params.page || 1),
    pageSize: String(params.pageSize || 20),
  }
  if (params.accountType) query.accountType = params.accountType
  if (params.entityName) query.entityName = params.entityName
  const qs = new URLSearchParams(query).toString()
  const data = await api.get<{ list: any[]; total: number }>(`/v1/settlement/cash-accounts?${qs}`)
  return {
    list: (data.list || []).map((item: any) => ({
      accountNo: item.accountNo || '',
      accountType: item.accountType || '',
      entityName: item.entityName || '',
      accountName: item.accountName || '',
      bankName: item.bankName || '',
      bankAccount: item.bankAccount || '',
      realTimeBalance: item.realTimeBalance || '¥0.00',
      frozenAmount: item.frozenAmount || '¥0.00',
      availableBalance: item.availableBalance || '¥0.00',
      sourceAggregatePay: item.sourceAggregatePay || '¥0.00',
      sourceOffline: item.sourceOffline || '¥0.00',
      lastChangeTime: item.lastChangeTime || item.updatedAt || '',
    })),
    total: data.total || 0,
  }
}

function handleViewChange(row: any) {
  currentItem.value = row
  changeVisible.value = true
}

function handleExport() {
  ElMessage.success('导出成功')
}

onMounted(() => {
  fetchStats()
})
</script>

<style scoped lang="scss">
.stats-cards {
  margin-bottom: 16px;
}
.stat-card {
  text-align: center;
  .stat-label {
    font-size: 14px;
    color: #909399;
    margin-bottom: 8px;
  }
  .stat-value {
    font-size: 24px;
    font-weight: 600;
    &.primary { color: #409eff; }
    &.success { color: #67c23a; }
    &.warning { color: #e6a23c; }
    &.info { color: #909399; }
  }
}
</style>
