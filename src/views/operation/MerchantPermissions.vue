<template>
  <div class="page-container">
    <el-alert
      type="info"
      :closable="false"
      show-icon
      class="tip-alert"
    >
      <template #title>
        商户权限管理：默认商家<b>不能发券</b>，只能核销券。可在此页面为商户开通发券、发停车券等功能权限。
      </template>
    </el-alert>

    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm" class="filter-form">
        <el-form-item label="商户名称">
          <el-input v-model="filterForm.merchantName" placeholder="请输入商户名称" clearable style="width: 200px" @keyup.enter="handleSearch" />
        </el-form-item>
        <el-form-item label="经营分类">
          <el-select v-model="filterForm.category" placeholder="请选择分类" clearable style="width: 160px">
            <el-option v-for="c in categoryOptions" :key="c" :label="c" :value="c" />
          </el-select>
        </el-form-item>
        <el-form-item label="发券权限">
          <el-select v-model="filterForm.canIssueCoupon" placeholder="全部" clearable style="width: 120px">
            <el-option label="已开通" :value="1" />
            <el-option label="未开通" :value="0" />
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
        <el-button type="primary" @click="handleBatchDialog">批量设置权限</el-button>
        <div class="action-right">
          <el-button @click="fetchData">刷新</el-button>
        </div>
      </div>

      <el-table :data="pagedData" border stripe v-loading="loading" style="width: 100%" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="50" />
        <el-table-column prop="merchantName" label="商户名称" min-width="140" />
        <el-table-column prop="category" label="经营分类" width="100" align="center" />
        <el-table-column label="发券权限" width="110" align="center">
          <template #default="{ row }">
            <el-switch
              v-model="row.canIssueCoupon"
              :active-value="true"
              :inactive-value="false"
              @change="(val: string | number | boolean) => handleTogglePerm(row, 'canIssueCoupon', val as boolean)"
            />
          </template>
        </el-table-column>
        <el-table-column label="发停车券" width="110" align="center">
          <template #default="{ row }">
            <el-switch
              v-model="row.canIssueParking"
              :active-value="true"
              :inactive-value="false"
              @change="(val: string | number | boolean) => handleTogglePerm(row, 'canIssueParking', val as boolean)"
            />
          </template>
        </el-table-column>
        <el-table-column label="店铺管理" width="100" align="center">
          <template #default="{ row }">
            <el-switch
              v-model="row.canManageShop"
              :active-value="true"
              :inactive-value="false"
              @change="(val: string | number | boolean) => handleTogglePerm(row, 'canManageShop', val as boolean)"
            />
          </template>
        </el-table-column>
        <el-table-column label="查看统计" width="100" align="center">
          <template #default="{ row }">
            <el-switch
              v-model="row.canViewStats"
              :active-value="true"
              :inactive-value="false"
              @change="(val: string | number | boolean) => handleTogglePerm(row, 'canViewStats', val as boolean)"
            />
          </template>
        </el-table-column>
        <el-table-column label="积分台账" width="100" align="center">
          <template #default="{ row }">
            <el-switch
              v-model="row.canViewPoints"
              :active-value="true"
              :inactive-value="false"
              @change="(val: string | number | boolean) => handleTogglePerm(row, 'canViewPoints', val as boolean)"
            />
          </template>
        </el-table-column>
        <el-table-column label="订单核销" width="100" align="center">
          <template #default="{ row }">
            <el-switch
              v-model="row.canOrderVerify"
              :active-value="true"
              :inactive-value="false"
              @change="(val: string | number | boolean) => handleTogglePerm(row, 'canOrderVerify', val as boolean)"
            />
          </template>
        </el-table-column>
        <el-table-column label="拼团核销" width="100" align="center">
          <template #default="{ row }">
            <el-switch
              v-model="row.canGroupVerify"
              :active-value="true"
              :inactive-value="false"
              @change="(val: string | number | boolean) => handleTogglePerm(row, 'canGroupVerify', val as boolean)"
            />
          </template>
        </el-table-column>
        <el-table-column label="活动核销" width="100" align="center">
          <template #default="{ row }">
            <el-switch
              v-model="row.canActivityVerify"
              :active-value="true"
              :inactive-value="false"
              @change="(val: string | number | boolean) => handleTogglePerm(row, 'canActivityVerify', val as boolean)"
            />
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="90" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === 'enabled' ? 'success' : 'info'" size="small">
              {{ row.status === 'enabled' ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-wrap">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :total="filteredData.length"
          :page-sizes="[10, 20, 50]"
          layout="total, sizes, prev, pager, next"
          @size-change="() => currentPage = 1"
          @current-change="() => {}"
        />
      </div>
    </div>

    <!-- 批量设置对话框 -->
    <el-dialog v-model="batchDialogVisible" title="批量设置商户权限" width="520px">
      <el-alert type="warning" :closable="false" show-icon style="margin-bottom: 16px">
        <template #title>将对已选 {{ selectedRows.length }} 个商户批量设置权限</template>
      </el-alert>
      <el-form :model="batchForm" label-width="120px">
        <el-form-item label="发券权限">
          <el-switch v-model="batchForm.canIssueCoupon" />
          <span class="form-tip">关闭后商家只能核销券</span>
        </el-form-item>
        <el-form-item label="发停车券">
          <el-switch v-model="batchForm.canIssueParking" />
        </el-form-item>
        <el-form-item label="店铺管理">
          <el-switch v-model="batchForm.canManageShop" />
        </el-form-item>
        <el-form-item label="查看统计">
          <el-switch v-model="batchForm.canViewStats" />
        </el-form-item>
        <el-form-item label="积分台账">
          <el-switch v-model="batchForm.canViewPoints" />
        </el-form-item>
        <el-form-item label="订单核销">
          <el-switch v-model="batchForm.canOrderVerify" />
        </el-form-item>
        <el-form-item label="拼团核销">
          <el-switch v-model="batchForm.canGroupVerify" />
        </el-form-item>
        <el-form-item label="活动核销">
          <el-switch v-model="batchForm.canActivityVerify" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="batchDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="batchSaving" @click="handleConfirmBatch">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import api from '@/utils/api'

interface MerchantPerm {
  id: number
  shopId: number
  merchantName: string
  category: string
  canIssueCoupon: boolean
  canIssueParking: boolean
  canManageShop: boolean
  canViewStats: boolean
  canViewPoints: boolean
  canOrderVerify: boolean
  canGroupVerify: boolean
  canActivityVerify: boolean
  status: string
}

interface ListResponse {
  list: MerchantPerm[]
  total: number
}

const loading = ref(false)
const tableData = ref<MerchantPerm[]>([])
const currentPage = ref(1)
const pageSize = ref(20)
const selectedRows = ref<MerchantPerm[]>([])

const filterForm = reactive({
  merchantName: '',
  category: '',
  canIssueCoupon: '' as '' | 0 | 1,
})

const categoryOptions = computed(() => {
  const set = new Set(tableData.value.map(r => r.category).filter(Boolean))
  return Array.from(set)
})

const filteredData = computed(() => {
  return tableData.value.filter(item => {
    if (filterForm.merchantName && !item.merchantName.includes(filterForm.merchantName)) return false
    if (filterForm.category && item.category !== filterForm.category) return false
    if (filterForm.canIssueCoupon !== '' && (item.canIssueCoupon ? 1 : 0) !== filterForm.canIssueCoupon) return false
    return true
  })
})

const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredData.value.slice(start, start + pageSize.value)
})

async function fetchData() {
  loading.value = true
  try {
    const data = await api.get<ListResponse>('/v1/merchant/permissions')
    tableData.value = data.list || []
  } catch (err) {
    ElMessage.error(err instanceof Error ? err.message : '数据加载失败')
  } finally {
    loading.value = false
  }
}

function handleSearch() {
  currentPage.value = 1
}

function handleReset() {
  filterForm.merchantName = ''
  filterForm.category = ''
  filterForm.canIssueCoupon = ''
  currentPage.value = 1
}

function handleSelectionChange(selection: MerchantPerm[]) {
  selectedRows.value = selection
}

/** 单个权限切换 */
async function handleTogglePerm(row: MerchantPerm, _field: string, _val: boolean) {
  try {
    await api.put(`/v1/merchant/permissions/${row.id}`, {
      canIssueCoupon: row.canIssueCoupon,
      canIssueParking: row.canIssueParking,
      canManageShop: row.canManageShop,
      canViewStats: row.canViewStats,
      canViewPoints: row.canViewPoints,
      canOrderVerify: row.canOrderVerify,
      canGroupVerify: row.canGroupVerify,
      canActivityVerify: row.canActivityVerify,
    })
    ElMessage.success(`已更新【${row.merchantName}】的权限配置`)
  } catch (err) {
    ElMessage.error(err instanceof Error ? err.message : '保存失败')
    fetchData()
  }
}

// 批量设置
const batchDialogVisible = ref(false)
const batchSaving = ref(false)
const batchForm = reactive({
  canIssueCoupon: false,
  canIssueParking: false,
  canManageShop: true,
  canViewStats: true,
  canViewPoints: true,
  canOrderVerify: true,
  canGroupVerify: true,
  canActivityVerify: true,
})

function handleBatchDialog() {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请先选择商户')
    return
  }
  batchForm.canIssueCoupon = false
  batchForm.canIssueParking = false
  batchForm.canManageShop = true
  batchForm.canViewStats = true
  batchForm.canViewPoints = true
  batchForm.canOrderVerify = true
  batchForm.canGroupVerify = true
  batchForm.canActivityVerify = true
  batchDialogVisible.value = true
}

async function handleConfirmBatch() {
  batchSaving.value = true
  try {
    await Promise.all(
      selectedRows.value.map(row =>
        api.put(`/v1/merchant/permissions/${row.id}`, { ...batchForm }),
      ),
    )
    ElMessage.success(`已批量更新 ${selectedRows.value.length} 个商户权限`)
    batchDialogVisible.value = false
    fetchData()
  } catch (err) {
    ElMessage.error(err instanceof Error ? err.message : '批量设置失败')
  } finally {
    batchSaving.value = false
  }
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped lang="scss">
.tip-alert {
  margin-bottom: 16px;
}

.filter-bar {
  background: #fff;
  padding: 16px;
  border-radius: 4px;
  margin-bottom: 16px;
}

.filter-form {
  display: flex;
  flex-wrap: wrap;
}

.table-container {
  background: #fff;
  padding: 16px;
  border-radius: 4px;
}

.action-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;

  .action-right {
    margin-left: auto;
    display: flex;
    gap: 12px;
    align-items: center;
  }
}

.pagination-wrap {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}

.form-tip {
  margin-left: 12px;
  color: #909399;
  font-size: 13px;
}
</style>
