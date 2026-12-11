<template>
  <div class="page-container">
    <div class="page-header">
      <div class="header-title">扫码领券</div>
      <el-button type="primary" @click="handleCreate">新建扫码领券</el-button>
    </div>

    <!-- 筛选区域 -->
    <div class="filter-bar">
      <el-form :model="searchForm" inline label-width="80px">
        <el-form-item label="活动名称">
          <el-input v-model="searchForm.name" placeholder="请输入活动名称" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="活动状态">
          <el-select v-model="searchForm.status" placeholder="全部状态" clearable style="width: 140px">
            <el-option label="待发布" value="待发布" />
            <el-option label="进行中" value="进行中" />
            <el-option label="已结束" value="已结束" />
            <el-option label="已暂停" value="已暂停" />
          </el-select>
        </el-form-item>
        <el-form-item label="活动类型">
          <el-select v-model="searchForm.type" placeholder="全部类型" clearable style="width: 140px">
            <el-option label="门店发券" value="门店发券" />
            <el-option label="店铺发券" value="店铺发券" />
          </el-select>
        </el-form-item>
        <el-form-item label="活动">
          <el-select v-model="searchForm.activityId" placeholder="全部活动" style="width:200px" clearable>
            <el-option v-for="a in mockSrv.activities" :key="a.id" :label="a.name" :value="a.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="创建时间">
          <el-date-picker
            v-model="searchForm.dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            style="width: 240px"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 数据统计卡片 -->
    <div class="stat-cards">
      <el-card class="stat-card" shadow="hover">
        <div class="stat-content">
          <div class="stat-info">
            <div class="stat-value">{{ stats.total }}</div>
            <div class="stat-label">活动总数</div>
          </div>
          <div class="stat-icon total">
            <el-icon :size="32"><Tickets /></el-icon>
          </div>
        </div>
      </el-card>
      <el-card class="stat-card" shadow="hover">
        <div class="stat-content">
          <div class="stat-info">
            <div class="stat-value">{{ stats.ongoing }}</div>
            <div class="stat-label">进行中活动</div>
          </div>
          <div class="stat-icon ongoing">
            <el-icon :size="32"><Promotion /></el-icon>
          </div>
        </div>
      </el-card>
      <el-card class="stat-card" shadow="hover">
        <div class="stat-content">
          <div class="stat-info">
            <div class="stat-value">{{ stats.couponTotal }}</div>
            <div class="stat-label">累计发券数</div>
          </div>
          <div class="stat-icon coupon">
            <el-icon :size="32"><Present /></el-icon>
          </div>
        </div>
      </el-card>
      <el-card class="stat-card" shadow="hover">
        <div class="stat-content">
          <div class="stat-info">
            <div class="stat-value">{{ stats.receiveCount }}</div>
            <div class="stat-label">累计领取人数</div>
          </div>
          <div class="stat-icon receive">
            <el-icon :size="32"><User /></el-icon>
          </div>
        </div>
      </el-card>
    </div>

    <!-- 活动列表 -->
    <div class="table-container">
      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="code" label="活动编码" width="140" />
        <el-table-column prop="name" label="活动名称" min-width="180" show-overflow-tooltip />
        <el-table-column prop="type" label="活动类型" width="100" align="center">
          <template #default="{ row }">
            <el-tag size="small">{{ row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="couponName" label="优惠券" min-width="160" show-overflow-tooltip />
        <el-table-column prop="dateRange" label="活动时间" width="320">
          <template #default="{ row }">
            <span>{{ row.startTime }}</span>
            <span class="date-sep">至</span>
            <span>{{ row.endTime }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="receiveCount" label="领取/限领" width="120" align="center">
          <template #default="{ row }">
            <span>{{ row.receivedCount }}/{{ row.limitCount }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="280" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
            <el-button type="success" link size="small" @click="handleQrcode(row)">二维码</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button v-if="row.status === '进行中'" type="danger" link size="small" @click="handleStop(row)">停止</el-button>
            <el-button v-else-if="row.status === '已暂停'" type="success" link size="small" @click="handleResume(row)">恢复</el-button>
            <el-button type="info" link size="small" @click="handleCopy(row)">复制</el-button>
            <el-button v-if="row.status !== '进行中'" type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-container">
        <el-pagination
          v-model:current-page="pagination.current"
          v-model:page-size="pagination.pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="pagination.total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>

    <!-- 活动详情对话框 -->
    <el-dialog v-model="detailVisible" title="活动详情" width="700px">
      <div v-if="currentRow" class="detail-content">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="活动编码">{{ currentRow.code }}</el-descriptions-item>
          <el-descriptions-item label="活动名称">{{ currentRow.name }}</el-descriptions-item>
          <el-descriptions-item label="活动类型">
            <el-tag>{{ currentRow.type }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="活动状态">
            <el-tag :type="getStatusType(currentRow.status)">{{ currentRow.status }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="活动时间" :span="2">
            {{ currentRow.startTime }} 至 {{ currentRow.endTime }}
          </el-descriptions-item>
          <el-descriptions-item label="优惠券">{{ currentRow.couponName }}</el-descriptions-item>
          <el-descriptions-item label="每人限领">{{ currentRow.limitPerPerson }} 张</el-descriptions-item>
          <el-descriptions-item label="累计领取">{{ currentRow.receivedCount }} 人</el-descriptions-item>
          <el-descriptions-item label="累计发券">{{ currentRow.receiveCount }} 张</el-descriptions-item>
          <el-descriptions-item label="活动说明" :span="2">{{ currentRow.description || '无' }}</el-descriptions-item>
        </el-descriptions>
      </div>
      <template #footer>
        <el-button type="primary" @click="detailVisible = false">关闭</el-button>
        <el-button @click="handleQrcode(currentRow)">查看二维码</el-button>
      </template>
    </el-dialog>

    <!-- 二维码对话框（动态30s刷新） -->
    <el-dialog v-model="qrcodeVisible" title="扫码领券二维码" width="420px" align-center :close-on-click-modal="false">
      <div class="qrcode-content">
        <div class="qrcode-image">
          <canvas id="scan-qrcode-canvas" width="260" height="260" v-show="!qrcodeLoading"></canvas>
          <div v-if="qrcodeLoading" class="qrcode-loading">生成中...</div>
        </div>
        <div class="qrcode-countdown">
          <el-progress :percentage="Math.round(qrcodeCountdown / 30 * 100)" :stroke-width="6" :show-text="false" color="#6366f1" />
          <div class="countdown-text">
            <span v-if="qrcodeToken">剩余 <b>{{ qrcodeCountdown }}</b>s 自动刷新 · 转发无效</span>
            <span v-else>正在生成动态二维码...</span>
          </div>
        </div>
        <div class="qrcode-info" v-if="currentRow">
          <div class="qrcode-name">{{ currentRow.name }}</div>
          <div class="qrcode-tip">🎫 顾客扫码即可领取优惠券 · 30秒自动刷新防转发</div>
        </div>
        <div class="qrcode-actions">
          <el-button type="primary" :disabled="!qrcodeToken" @click="handleDownloadQrcode">下载</el-button>
          <el-button :disabled="!qrcodeToken" @click="handlePrintQrcode">打印</el-button>
          <el-button :disabled="!qrcodeToken" @click="refreshQrcodeToken(currentRow)">立即刷新</el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { setupAuditListener } from '@/utils/auditHelper'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Tickets, Promotion, Present, User } from '@element-plus/icons-vue'
import QRCode from 'qrcode'
import { useMockServerStore } from '@/stores/mockServer'

const mockSrv = useMockServerStore()
const router = useRouter()
const loading = ref(false)
const detailVisible = ref(false)
const qrcodeVisible = ref(false)
const qrcodeToken = ref('')
const qrcodeCountdown = ref(30)
const qrcodeLoading = ref(false)
let qrcodeTimer: any = null
const currentRow = ref<any>(null)

const searchForm = reactive({
  name: '',
  status: '',
  type: '',
  activityId: '' as string,
  dateRange: [] as any[],
})

const pagination = reactive({
  current: 1,
  pageSize: 10,
  total: 0,
})

const stats = reactive({
  total: 12,
  ongoing: 5,
  couponTotal: 8650,
  receiveCount: 3280,
})

const allData = ref([
  {
    code: 'SC202601001',
    name: '新店开业扫码领券',
    type: '门店发券',
    couponName: '10元无门槛商品券',
    startTime: '2026-09-01 00:00',
    endTime: '2026-09-30 23:59',
    receivedCount: 1280,
    receiveCount: 1280,
    limitCount: 5000,
    limitPerPerson: 1,
    status: '进行中',
    description: '新店开业扫码即享10元无门槛券',
  },
  {
    code: 'SC202601002',
    name: '中秋佳节扫码领券',
    type: '门店发券',
    couponName: '满200减50商品券',
    startTime: '2026-09-15 00:00',
    endTime: '2026-09-20 23:59',
    receivedCount: 520,
    receiveCount: 520,
    limitCount: 2000,
    limitPerPerson: 1,
    status: '进行中',
    description: '中秋佳节限时领券活动',
  },
  {
    code: 'SC202601003',
    name: '品牌日专属优惠',
    type: '店铺发券',
    couponName: '品牌专享8折券',
    startTime: '2026-10-01 00:00',
    endTime: '2026-10-07 23:59',
    receivedCount: 0,
    receiveCount: 0,
    limitCount: 300,
    limitPerPerson: 2,
    status: '待发布',
    description: '品牌日专属8折优惠',
  },
  {
    code: 'SC202601004',
    name: '会员专享扫码领',
    type: '门店发券',
    couponName: '会员专享9.5折券',
    startTime: '2026-08-01 00:00',
    endTime: '2026-08-31 23:59',
    receivedCount: 890,
    receiveCount: 890,
    limitCount: 1000,
    limitPerPerson: 1,
    status: '已结束',
    description: '会员专享折扣券领取活动',
  },
  {
    code: 'SC202601005',
    name: '周末惠顾扫码有礼',
    type: '店铺发券',
    couponName: '5元运费券',
    startTime: '2026-09-20 00:00',
    endTime: '2026-09-22 23:59',
    receivedCount: 260,
    receiveCount: 260,
    limitCount: 5000,
    limitPerPerson: 1,
    status: '已暂停',
    description: '周末限时扫码领运费券',
  },
  {
    code: 'SC202601006',
    name: '满500减100大促券',
    type: '门店发券',
    couponName: '满500减100商品券',
    startTime: '2026-11-01 00:00',
    endTime: '2026-11-11 23:59',
    receivedCount: 0,
    receiveCount: 0,
    limitCount: 500,
    limitPerPerson: 1,
    status: '待发布',
    description: '双11大促扫码领券',
  },
])

const filteredData = computed(() => {
  let list = allData.value
  if (searchForm.name) {
    list = list.filter(i => i.name.includes(searchForm.name))
  }
  if (searchForm.status) {
    list = list.filter(i => i.status === searchForm.status)
  }
  if (searchForm.type) {
    list = list.filter(i => i.type === searchForm.type)
  }
  if (searchForm.activityId) {
    const act = mockSrv.activities.find(a => a.id === searchForm.activityId)
    if (act) list = list.filter(i => i.name === act.name)
  }
  return list
})

const tableData = computed(() => {
  const start = (pagination.current - 1) * pagination.pageSize
  const end = start + pagination.pageSize
  return filteredData.value.slice(start, end)
})

pagination.total = computed(() => filteredData.value.length) as any

function getStatusType(status: string) {
  if (status === '待审核') return 'warning'
  if (status === '已驳回') return 'danger'
  const map: Record<string, string> = {
    '进行中': 'success',
    '待发布': 'warning',
    '已结束': 'info',
    '已暂停': 'danger',
  }
  return map[status] || ''
}

function handleCreate() {
  router.push('/marketing/scan-coupon-create')
}

function handleView(row: any) {
  currentRow.value = row
  detailVisible.value = true
}

async function handleQrcode(row: any) {
  currentRow.value = row
  detailVisible.value = false
  qrcodeVisible.value = true
  await nextTick()
  await refreshQrcodeToken(row)
}

async function refreshQrcodeToken(row: any) {
  qrcodeLoading.value = true
  try {
    const tokenObj = mockSrv.generateQRToken({
      activityId: row.code,
      couponIds: [],
      couponNames: row.couponName ? [row.couponName] : [],
      storeName: '全部门店',
      refreshSeconds: 30,
      maxPerPhone: row.limitPerPerson || 1,
      sourceType: 'scan_coupon',
    })
    qrcodeToken.value = tokenObj.token
    const url = `/#/scan-receive?token=${qrcodeToken.value}`
    const dataUrl = await QRCode.toDataURL(url, { width: 260, margin: 2 })
    const img = new Image()
    img.onload = () => {
      const canvas = document.querySelector('#scan-qrcode-canvas')
      if (canvas) {
        const ctx = canvas.getContext('2d')
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 260, 260)
        ctx.drawImage(img, 0, 0, 260, 260)
      }
    }
    img.src = dataUrl
    startCountdown()
  } catch (e) {
    ElMessage.error('二维码生成失败：' + (e?.message || ''))
  } finally { qrcodeLoading.value = false }
}

function startCountdown() {
  qrcodeCountdown.value = 30
  clearInterval(qrcodeTimer)
  qrcodeTimer = setInterval(() => {
    qrcodeCountdown.value--
    if (qrcodeCountdown.value <= 0) {
      clearInterval(qrcodeTimer)
      if (currentRow.value) refreshQrcodeToken(currentRow.value)
    }
  }, 1000)
}

watch(qrcodeVisible, (v) => {
  if (!v) { clearInterval(qrcodeTimer); qrcodeToken.value = '' }
})

onBeforeUnmount(() => { clearInterval(qrcodeTimer) })

function handleEdit(row: any) {
  router.push(`/marketing/scan-coupon-edit/${row.code}`)
}

function handleStop(row: any) {
  ElMessageBox.confirm(`确定要停止活动"${row.name}"吗？`, '停止活动', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    row.status = '已暂停'
    ElMessage.success('活动已停止')
  }).catch(() => {})
}

function handleResume(row: any) {
  ElMessageBox.confirm(`确定要恢复活动"${row.name}"吗？`, '恢复活动', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
  }).then(() => {
    row.status = '进行中'
    ElMessage.success('活动已恢复')
  }).catch(() => {})
}

function handleCopy(row: any) {
  ElMessageBox.confirm(`确定要复制活动"${row.name}"吗？`, '复制活动', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
  }).then(() => {
    const newRow = {
      ...row,
      code: 'SC' + Date.now(),
      name: row.name + '(副本)',
      status: '待发布',
      receivedCount: 0,
      receiveCount: 0,
    }
    allData.value.unshift(newRow)
    pagination.total = allData.value.length
    ElMessage.success('复制成功')
  }).catch(() => {})
}

function handleDelete(row: any) {
  ElMessageBox.confirm(`确定要删除活动"${row.name}"吗？删除后不可恢复！`, '删除活动', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    const index = allData.value.findIndex(i => i.code === row.code)
    if (index > -1) {
      allData.value.splice(index, 1)
      ElMessage.success('删除成功')
    }
  }).catch(() => {})
}

function handleSearch() {
  pagination.current = 1
}

function handleReset() {
  searchForm.name = ''
  searchForm.status = ''
  searchForm.type = ''
  searchForm.activityId = ''
  searchForm.dateRange = []
  pagination.current = 1
}

function handleSizeChange(size: number) {
  pagination.pageSize = size
}

function handleCurrentChange(current: number) {
  pagination.current = current
}

function handleDownloadQrcode() {
  if (!currentRow.value) return
  const canvas = document.querySelector('#scan-qrcode-canvas') as HTMLCanvasElement
  if (!canvas) { ElMessage.warning('二维码尚未生成'); return }
  const link = document.createElement('a')
  link.href = canvas.toDataURL('image/png')
  link.download = `${currentRow.value.name}_二维码.png`
  link.click()
  ElMessage.success('正在下载二维码...')
}

function handlePrintQrcode() {
  ElMessage.info('正在准备打印二维码...')
}
// 审核事件监听 —— 审核通过/驳回后自动更新本地mock数据
setupAuditListener(allData, { moduleName: 'ScanCoupon' })
</script>

<style scoped lang="scss">
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  .header-title {
    font-size: 18px;
    font-weight: 600;
    color: #303133;
  }
}

.filter-bar {
  background: #fff;
  padding: 16px 20px;
  border-radius: 4px;
  margin-bottom: 16px;
}

.stat-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 16px;
  
  .stat-card {
    .stat-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .stat-info {
      .stat-value {
        font-size: 28px;
        font-weight: 700;
        color: #303133;
      }
      .stat-label {
        font-size: 13px;
        color: #909399;
        margin-top: 4px;
      }
    }
    .stat-icon {
      width: 56px;
      height: 56px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      &.total {
        background: #ecf5ff;
        color: #409eff;
      }
      &.ongoing {
        background: #f0f9eb;
        color: #67c23a;
      }
      &.coupon {
        background: #fdf6ec;
        color: #e6a23c;
      }
      &.receive {
        background: #fef0f0;
        color: #f56c6c;
      }
    }
  }
}

.table-container {
  background: #fff;
  padding: 20px;
  border-radius: 4px;
}

.date-sep {
  margin: 0 4px;
  color: #909399;
}

.pagination-container {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}

.detail-content {
  padding: 10px 0;
}

.qrcode-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 0;
  .qrcode-image {
    width: 200px;
    height: 200px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f5f5f5;
    border-radius: 8px;
    padding: 10px;
    img {
      width: 100%;
      height: 100%;
    }
  }
  .qrcode-info {
    margin-top: 16px;
    text-align: center;
    .qrcode-name {
      font-size: 16px;
      font-weight: 600;
      color: #303133;
      margin-bottom: 4px;
    }
    .qrcode-tip {
      font-size: 13px;
      color: #909399;
    }
  }
  .qrcode-actions {
    display: flex;
    gap: 12px;
    margin-top: 20px;
  }
}
</style>


