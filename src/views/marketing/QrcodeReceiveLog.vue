<template>
  <div class="page-container receive-log">
    <div class="filter-bar">
      <el-form :inline="true" :model="filters" class="filter-form">
        <el-form-item label="手机号">
          <el-input v-model="filters.phone" placeholder="请输入手机号" clearable style="width: 160px" />
        </el-form-item>
        <el-form-item label="活动名称">
          <el-select v-model="filters.activityId" placeholder="全部" clearable style="width: 180px">
            <el-option v-for="a in activities" :key="a.id" :label="a.name" :value="a.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="来源方式">
          <el-select v-model="filters.sourceType" placeholder="全部" clearable style="width: 140px">
            <el-option label="扫码领券" value="scan_coupon" />
            <el-option label="会员码专属" value="member_code" />
          </el-select>
        </el-form-item>
        <el-form-item label="二维码Token">
          <el-input v-model="filters.token" placeholder="QRxxxxxx" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="loadData">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
          <el-button type="success" @click="handleExport">导出</el-button>
        </el-form-item>
      </el-form>
    </div>

    <el-table :data="list" border stripe v-loading="loading" style="width: 100%">
      <el-table-column type="index" label="#" width="60" align="center" />
      <el-table-column prop="phone" label="领取手机号" width="140">
        <template #default="{ row }">
          <span>{{ row.phone }}</span>
          <el-tag v-if="row.referrerPhone && row.referrerPhone !== row.phone" type="warning" size="small" style="margin-left: 6px">
            推荐码
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="couponName" label="领取的券" min-width="180" />
      <el-table-column label="活动" min-width="160">
        <template #default="{ row }">
          <span>{{ getActivityName(row.activityId) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="来源方式" width="120" align="center">
        <template #default="{ row }">
          <el-tag :type="row.sourceType === 'member_code' ? 'warning' : 'primary'" size="small" effect="plain" round>
            {{ row.sourceType === 'member_code' ? '会员码专属' : '扫码领券' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="专属码归属" width="140">
        <template #default="{ row }">
          <span v-if="row.referrerPhone">{{ row.referrerPhone }}</span>
          <span v-else style="color: #94a3b8">-</span>
        </template>
      </el-table-column>
      <el-table-column prop="receiveAt" label="领取时间" width="170" />
      <el-table-column prop="status" label="状态" width="100" align="center">
        <template #default="{ row }">
          <el-tag :type="row.status === 'success' ? 'success' : 'danger'" size="small">
            {{ row.status === 'success' ? '成功' : '失败' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="160" align="center" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" link size="small" @click="handleViewCoupon(row)">查看券</el-button>
          <el-button type="success" link size="small" @click="handleViewMember(row)">查看会员</el-button>
        </template>
      </el-table-column>
    </el-table>

    <div v-if="list.length === 0" class="empty-tip">暂无领取记录</div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useMockServerStore } from '@/stores/mockServer'
const mockSrv = useMockServerStore()
const route = useRoute()
interface ReceiveItem {
  id: string; phone: string; token: string; activityId: string;
  couponId: string; couponName: string; sourceType: string;
  referrerPhone?: string; receiveAt: string; status: string;
}
interface ActivityItem { id: string; name: string }

const list = ref<ReceiveItem[]>([])
const activities = ref<ActivityItem[]>([])
const loading = ref(false)
const filters = reactive({ phone: '', activityId: '', sourceType: '', token: '' })

async function loadData() {
  loading.value = true
  try {
    let data = mockSrv.getReceives()
    if (filters.phone) data = data.filter((r: any) => r.phone.includes(filters.phone))
    if (filters.activityId) data = data.filter((r: any) => r.activityId === filters.activityId)
    if (filters.sourceType) data = data.filter((r: any) => r.sourceType === filters.sourceType)
    if (filters.token) data = data.filter((r: any) => r.token?.includes(filters.token))
    list.value = data as any
  } finally { loading.value = false }
}
function loadActivities() {
  activities.value = mockSrv.getActivities()
}
function handleReset() {
  filters.phone = ''; filters.activityId = ''; filters.sourceType = ''; filters.token = ''
  loadData()
}
function handleExport() {
  if (!list.value.length) { ElMessage.warning('暂无数据可导出'); return }
  const header = ['手机号', '领取的券', '活动', '来源方式', '专属码归属', '领取时间', '状态']
  const rows = list.value.map(r => [
    r.phone, r.couponName, getActivityName(r.activityId),
    r.sourceType === 'member_code' ? '会员码专属' : '扫码领券',
    r.referrerPhone || '', r.receiveAt, r.status,
  ])
  const csv = '\uFEFF' + [header, ...rows].map(r => r.join(',')).join('\n')
  const a = document.createElement('a')
  a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv)
  a.download = `领取记录_${new Date().toISOString().slice(0, 10)}.csv`
  a.click()
  ElMessage.success('导出成功')
}
function getActivityName(id: string) { return activities.value.find(a => a.id === id)?.name || '-' }
function handleViewCoupon(row: ReceiveItem) { ElMessage.info(`查看券：${row.couponName}（ID: ${row.couponId}）`) }
function handleViewMember(row: ReceiveItem) { ElMessage.info(`查看会员：${row.phone}`) }

onMounted(() => {
  loadActivities()
  const q = route.query as any
  if (q.token) filters.token = String(q.token)
  loadData()
})
</script>

<style scoped lang="scss">
.receive-log { padding: 0; }
.filter-bar { background: #fff; padding: 14px 20px; border-radius: 4px; margin-bottom: 12px; border: 1px solid #f1f5f9; }
.empty-tip { padding: 60px; text-align: center; color: #94a3b8; background: #fff; border-radius: 4px; border: 1px dashed #e2e8f0; }
</style>
