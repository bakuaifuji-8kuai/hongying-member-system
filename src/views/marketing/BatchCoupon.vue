<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="创建时间">
          <el-date-picker
            v-model="filterCreateTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            style="width: 260px"
          />
        </el-form-item>
        <el-form-item label="活动名称">
          <el-input v-model="filterActivityName" placeholder="请输入活动名称" style="width: 160px" clearable />
        </el-form-item>
        <el-form-item label="活动编码">
          <el-input v-model="filterActivityCode" placeholder="请输入活动编码" style="width: 160px" clearable />
        </el-form-item>
        <el-form-item label="活动类型">
          <el-select v-model="filterActivityType" placeholder="全部" style="width: 130px" clearable>
            <el-option label="全部" value="" />
            <el-option label="活动发券" value="活动发券" />
            <el-option label="客诉补偿" value="客诉补偿" />
          </el-select>
        </el-form-item>
        <el-form-item label="发券方式">
          <el-select v-model="filterSendType" placeholder="全部" style="width: 150px" clearable>
            <el-option label="全部" value="" />
            <el-option label="发布后立即发券" value="发布后立即发券" />
            <el-option label="定时发券" value="定时发券" />
          </el-select>
        </el-form-item>
        <el-form-item label="创建人">
          <el-select v-model="filterCreator" placeholder="全部" style="width: 130px" clearable>
            <el-option label="全部" value="" />
            <el-option label="admin" value="admin" />
            <el-option label="张三" value="张三" />
            <el-option label="李四" value="李四" />
            <el-option label="王五" value="王五" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <el-tabs v-model="activeTab" class="content-tabs">
      <el-tab-pane label="全部" name="all" />
      <el-tab-pane label="待发布" name="待发布" />
      <el-tab-pane label="待执行" name="待执行" />
      <el-tab-pane label="执行中" name="执行中" />
      <el-tab-pane label="已执行" name="已执行" />
      <el-tab-pane label="已结束" name="已结束" />
    </el-tabs>

    <div class="action-bar">
      <el-button type="primary" @click="handleCreate">新建活动</el-button>
      <el-button type="info" @click="handleViewExportHistory">查看导出历史</el-button>
      <el-button type="success" @click="handleExport">导出</el-button>
    </div>

    <div class="table-container">
      <el-table :data="filteredData" v-loading="loading" stripe>
        <el-table-column prop="createTime" label="创建时间" width="170" />
        <el-table-column prop="activityName" label="活动名称" min-width="180" show-overflow-tooltip />
        <el-table-column prop="activityCode" label="活动编码" width="160" />
        <el-table-column prop="activityType" label="活动类型" width="110" align="center">
          <template #default="{ row }">
            <el-tag :type="row.activityType === '活动发券' ? 'primary' : 'warning'" size="small">{{ row.activityType }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="sendType" label="发券方式" width="140" align="center" />
        <el-table-column prop="creator" label="创建人" width="100" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)" size="small" effect="dark">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="300" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
            <el-button v-if="row.status === '待发布'" type="success" link size="small" @click="handleSend(row as any)">发送</el-button>
            <el-button type="info" link size="small" @click="handleCopy(row as any)">复制</el-button>
            <el-button type="success" link size="small" @click="handleListToPointMall(row as any)">上架积分商城</el-button>
            <el-button v-if="row.status !== '执行中'" type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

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

    <el-dialog v-model="detailVisible" title="批量发券详情" width="720px">
      <el-descriptions v-if="currentItem" :column="2" border>
        <el-descriptions-item label="活动名称" :span="2">{{ currentItem.activityName }}</el-descriptions-item>
        <el-descriptions-item label="活动编码">{{ currentItem.activityCode }}</el-descriptions-item>
        <el-descriptions-item label="活动类型">{{ currentItem.activityType }}</el-descriptions-item>
        <el-descriptions-item label="发券方式">{{ currentItem.sendType }}</el-descriptions-item>
        <el-descriptions-item label="发行总量">{{ currentItem.totalCount }}张</el-descriptions-item>
        <el-descriptions-item label="活动对象">{{ currentItem.targetType }}</el-descriptions-item>
        <el-descriptions-item label="优惠券">{{ currentItem.couponName }}</el-descriptions-item>
        <el-descriptions-item label="到账通知">{{ currentItem.notifyType }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="getStatusType(currentItem.status)" size="small" effect="dark">{{ currentItem.status }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="创建人">{{ currentItem.creator }}</el-descriptions-item>
        <el-descriptions-item label="创建时间" :span="2">{{ currentItem.createTime }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>

    <el-dialog v-model="listDialogVisible" title="上架到积分商城" width="550px">
      <div v-if="listTarget" class="list-dialog-content">
        <div class="dialog-info">
          <span class="label">券名称：</span>{{ listTarget.couponName || listTarget.activityName }}
        </div>
        <el-form :model="listForm" label-width="110px" style="margin-top: 16px">
          <el-form-item label="兑换模式">
            <el-radio-group v-model="listForm.exchangeMode">
              <el-radio-button label="纯积分" />
              <el-radio-button label="积分+现金" />
            </el-radio-group>
          </el-form-item>
          <el-form-item label="所需积分" required>
            <el-input-number v-model="listForm.points" :min="1" :max="999999" :controls="false" style="width: 200px" />
            <span class="unit">积分</span>
          </el-form-item>
          <el-form-item v-if="listForm.exchangeMode === '积分+现金'" label="应付现金" required>
            <el-input-number v-model="listForm.cashAmount" :min="0.01" :max="99999" :precision="2" :controls="false" style="width: 200px" />
            <span class="unit">元</span>
          </el-form-item>
          <el-form-item label="积分库存" required>
            <el-input-number v-model="listForm.stock" :min="1" :max="9999999" :controls="false" style="width: 200px" />
            <span class="unit">件</span>
          </el-form-item>
          <el-form-item label="发放券张数">
            <el-input-number v-model="listForm.couponCount" :min="1" :max="10" :controls="false" style="width: 200px" />
            <span class="unit">张/每次兑换</span>
          </el-form-item>
          <el-form-item label="每人限购">
            <el-input-number v-model="listForm.perLimit" :min="0" :max="99" :controls="false" style="width: 200px" />
            <span class="unit">件（0表示不限）</span>
          </el-form-item>
        </el-form>
      </div>
      <template #footer>
        <el-button @click="listDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmListToPointMall">确认上架</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { setupAuditListener } from '@/utils/auditHelper'
import { ElMessage, ElMessageBox } from 'element-plus'
import api from '@/utils/api'

const router = useRouter()

const loading = ref(false)
const currentPage = ref(1)
const pageSize = ref(10)

const filterCreateTime = ref('')
const filterActivityName = ref('')
const filterActivityCode = ref('')
const filterActivityType = ref('')
const filterSendType = ref('')
const filterCreator = ref('')

const activeTab = ref('all')

interface BatchCouponItem {
  id: number
  activityName: string
  activityCode: string
  activityType: string
  sendType: string
  totalCount: number
  targetType: string
  couponName: string
  notifyType: string
  creator: string
  createTime: string
  status: string
}

const tableData = ref<BatchCouponItem[]>([])

async function fetchData() {
  loading.value = true
  try {
    const data = await api.get<any[]>(`/v1/coupon/templates?page=1&pageSize=1000`)
    const list = Array.isArray(data) ? data : (data.list || [])
    tableData.value = list.map((item: any) => ({
      id: item.id,
      activityName: item.activityName || '',
      activityCode: item.activityCode || '',
      activityType: item.activityType || '',
      sendType: item.sendType || '',
      totalCount: item.totalCount || 0,
      targetType: item.targetType || '',
      couponName: item.couponName || '',
      notifyType: item.notifyType || '',
      creator: item.creator || '',
      createTime: item.createdAt || '',
      status: item.status || '',
    }))
  } catch (err) {
    ElMessage.error(err instanceof Error ? err.message : '数据加载失败')
  } finally {
    loading.value = false
  }
}

const filteredData = computed(() => {
  let result = tableData.value
  if (activeTab.value !== 'all') {
    result = result.filter(i => i.status === activeTab.value)
  }
  if (filterActivityName.value) {
    result = result.filter(i => i.activityName.includes(filterActivityName.value))
  }
  if (filterActivityCode.value) {
    result = result.filter(i => i.activityCode.includes(filterActivityCode.value))
  }
  if (filterActivityType.value) {
    result = result.filter(i => i.activityType === filterActivityType.value)
  }
  if (filterSendType.value) {
    result = result.filter(i => i.sendType === filterSendType.value)
  }
  if (filterCreator.value) {
    result = result.filter(i => i.creator === filterCreator.value)
  }
  return result
})

const total = computed(() => filteredData.value.length)

function handleSearch() { currentPage.value = 1 }
function handleReset() {
  filterCreateTime.value = ''
  filterActivityName.value = ''
  filterActivityCode.value = ''
  filterActivityType.value = ''
  filterSendType.value = ''
  filterCreator.value = ''
  currentPage.value = 1
}
function handleCreate() { router.push('/marketing/batch-coupon-create') }
function handleViewExportHistory() { ElMessage.info('查看导出历史') }
function handleExport() { ElMessage.success('正在导出批量发券数据') }
function getStatusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (status === '待审核') return 'warning'
  if (status === '已驳回') return 'danger'
  if (status === '已执行' || status === '已结束') return 'success'
  if (status === '执行中') return 'primary'
  if (status === '待执行' || status === '待发布') return 'warning'
  return 'info'
}

const detailVisible = ref(false)
const currentItem = ref<BatchCouponItem | null>(null)
function handleView(row: BatchCouponItem) { currentItem.value = row; detailVisible.value = true }
function handleEdit(row: BatchCouponItem) { router.push('/marketing/batch-coupon-create') }
async function handleSend(row: BatchCouponItem) {
  ElMessageBox.confirm(`确认发布并发送批量发券活动【${row.activityName}】吗?`, '提示', { type: 'warning' })
    .then(async () => {
      try {
        const newStatus = row.sendType === '发布后立即发券' ? '执行中' : '待执行'
        await api.put(`/v1/coupon/templates/${row.id}`, { status: newStatus })
        ElMessage.success('已发布')
        fetchData()
      } catch (err) {
        ElMessage.error(err instanceof Error ? err.message : '操作失败')
      }
    }).catch(() => {})
}
async function handleCopy(row: BatchCouponItem) {
  try {
    await api.post('/v1/coupon/templates', {
      ...row,
      id: undefined,
      activityName: `${row.activityName}_副本`,
      activityCode: `PC${Date.now()}`,
      status: '待发布',
    })
    ElMessage.success('已复制')
    fetchData()
  } catch (err) {
    ElMessage.error(err instanceof Error ? err.message : '复制失败')
  }
}
function handleDelete(row: BatchCouponItem) {
  ElMessageBox.confirm(`确认删除批量发券活动【${row.activityName}】吗?`, '提示', { type: 'warning' })
    .then(async () => {
      try {
        await api.delete(`/v1/coupon/templates/${row.id}`)
        ElMessage.success('删除成功')
        fetchData()
      } catch (err) {
        ElMessage.error(err instanceof Error ? err.message : '删除失败')
      }
    }).catch(() => {})
}

const listDialogVisible = ref(false)
const listTarget = ref<BatchCouponItem | null>(null)
const listForm = ref({
  exchangeMode: '纯积分',
  points: 500,
  cashAmount: 0,
  stock: 100,
  couponCount: 1,
  perLimit: 0,
})

function handleListToPointMall(row: BatchCouponItem) {
  listTarget.value = row
  listForm.value = { exchangeMode: '纯积分', points: 500, cashAmount: 0, stock: 100, couponCount: 1, perLimit: 0 }
  listDialogVisible.value = true
}

function confirmListToPointMall() {
  if (!listForm.value.points || listForm.value.points < 1) {
    ElMessage.warning('请设置所需积分')
    return
  }
  ElMessage.success(`已将【${listTarget.value?.couponName || listTarget.value?.activityName}】上架到积分商城`)
  listDialogVisible.value = false
}

onMounted(() => {
  fetchData()
})
// 审核事件监听 —— 审核通过/驳回后自动更新本地mock数据
setupAuditListener(tableData, { moduleName: 'BatchCoupon' })
</script>

<style scoped lang="scss">
.filter-bar {
  background: #fff;
  padding: 16px 20px 0;
  border-radius: 4px;
  margin-bottom: 12px;
}
.content-tabs {
  background: #fff;
  padding: 0 20px;
  border-radius: 4px 4px 0 0;
  :deep(.el-tabs__header) { margin-bottom: 0; }
}
.action-bar {
  background: #fff;
  padding: 12px 20px;
  display: flex;
  gap: 10px;
}
.table-container {
  background: #fff;
  padding: 0 20px 16px;
  border-radius: 0 0 4px 4px;
}
.pagination-container {
  background: #fff;
  padding: 16px 20px;
  margin-top: 12px;
  border-radius: 4px;
  display: flex;
  justify-content: flex-end;
}
</style>
