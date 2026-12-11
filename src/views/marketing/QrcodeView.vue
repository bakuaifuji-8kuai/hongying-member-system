<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">二维码管理</h2>
      <p class="page-subtitle">查看所有已生成的二维码，监控扫描数据，支持批量下载和失效管理</p>
    </div>

    <!-- 统计概览 -->
    <el-row :gutter="12" class="stat-row">
      <el-col :span="6">
        <el-card shadow="never" class="stat-card primary">
          <div class="stat-card-content">
            <el-icon :size="28"><QrCode /></el-icon>
            <div class="stat-info">
              <div class="stat-num">{{ stats.total }}</div>
              <div class="stat-label">二维码总数</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card success">
          <div class="stat-card-content">
            <el-icon :size="28"><CircleCheck /></el-icon>
            <div class="stat-info">
              <div class="stat-num">{{ stats.active }}</div>
              <div class="stat-label">生效中</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card warning">
          <div class="stat-card-content">
            <el-icon :size="28"><View /></el-icon>
            <div class="stat-info">
              <div class="stat-num">{{ stats.scanned }}</div>
              <div class="stat-label">累计扫描次数</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card danger">
          <div class="stat-card-content">
            <el-icon :size="28"><UserFilled /></el-icon>
            <div class="stat-info">
              <div class="stat-num">{{ stats.newMember }}</div>
              <div class="stat-label">拉新会员数</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 筛选 + 表格 -->
    <el-card shadow="never" class="main-card">
      <!-- 筛选栏 -->
      <div class="filter-bar">
        <el-form :inline="true" :model="filterForm">
          <el-form-item label="二维码类型">
            <el-select v-model="filterForm.type" placeholder="全部" clearable style="width: 140px">
              <el-option label="活动二维码" value="activity" />
              <el-option label="门店二维码" value="store" />
              <el-option label="会员专属码" value="member" />
              <el-option label="优惠券码" value="coupon" />
            </el-select>
          </el-form-item>
          <el-form-item label="关联对象">
            <el-input v-model="filterForm.target" placeholder="请输入名称/编码" style="width: 180px" clearable />
          </el-form-item>
          <el-form-item label="商业体">
            <el-select v-model="filterForm.mall" placeholder="全部" clearable style="width: 120px">
              <el-option label="洋湖水街" value="洋湖水街" />
              <el-option label="天心阁古玩城" value="天心阁古玩城" />
            </el-select>
          </el-form-item>
          <el-form-item label="状态">
            <el-select v-model="filterForm.status" placeholder="全部" clearable style="width: 120px">
              <el-option label="生效中" value="active" />
              <el-option label="已失效" value="expired" />
            </el-select>
          </el-form-item>
          <el-form-item label="生成日期">
            <el-date-picker v-model="filterForm.dateRange" type="daterange" range-separator="至" start-placeholder="开始" end-placeholder="结束" value-format="YYYY-MM-DD" style="width: 240px" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">筛选</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>

      <!-- 操作栏 -->
      <div class="action-bar">
        <el-button type="primary" @click="goGenerate">
          <el-icon><Plus /></el-icon>新建二维码
        </el-button>
        <el-button type="success" @click="handleBatchDownload">
          <el-icon><Download /></el-icon>批量下载
        </el-button>
        <el-button @click="handleExportList">
          <el-icon><Upload /></el-icon>导出清单
        </el-button>
        <div class="spacer"></div>
        <el-input v-model="keyword" placeholder="搜索二维码编码 / 名称" style="width: 240px" clearable>
          <template #prefix><el-icon><Search /></el-icon></template>
        </el-input>
      </div>

      <!-- 表格 -->
      <el-table :data="filteredData" v-loading="loading" stripe border>
        <el-table-column type="selection" width="50" align="center" />
        <el-table-column type="index" label="#" width="55" align="center" />
        <el-table-column label="二维码预览" width="100" align="center">
          <template #default="{ row }">
            <div class="qr-thumb" :style="{ background: row.status === 'expired' ? '#f5f5f5' : '#fff' }">
              <div class="qr-thumb-inner" :style="{ opacity: row.status === 'expired' ? 0.3 : 1 }"></div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="code" label="二维码编码" width="160">
          <template #default="{ row }">
            <el-tag size="small" type="info" effect="plain">{{ row.code }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="name" label="名称" min-width="180" show-overflow-tooltip />
        <el-table-column prop="type" label="类型" width="110" align="center">
          <template #default="{ row }">
            <el-tag :type="typeTag(row.type)" size="small">{{ typeLabel(row.type) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="target" label="关联对象" min-width="180" show-overflow-tooltip />
        <el-table-column prop="mall" label="商业体" width="100" />
        <el-table-column label="有效期" width="200">
          <template #default="{ row }">
            <span>{{ row.createdAt }}</span>
            <span class="text-muted"> ~ </span>
            <span :class="{ 'text-danger': row.status === 'expired' }">{{ row.expireAt }}</span>
          </template>
        </el-table-column>
        <el-table-column label="扫描数据" width="160" align="center">
          <template #default="{ row }">
            <div class="scan-data">
              <div><span class="scan-num">{{ row.scanned }}</span><span class="text-muted"> 次</span></div>
              <div class="text-muted small">今日 +{{ row.todayScan }}</div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="90" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === 'active' ? 'success' : 'info'" size="small">
              {{ row.status === 'active' ? '生效中' : '已失效' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
            <el-button type="success" link size="small" @click="handleDownload(row)">下载</el-button>
            <el-button v-if="row.status === 'active'" type="warning" link size="small" @click="handleDisable(row)">失效</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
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
    </el-card>

    <!-- 查看弹窗 -->
    <el-dialog v-model="detailVisible" title="二维码详情" width="720px">
      <div class="detail-wrap" v-if="currentRow">
        <div class="detail-qr">
          <div class="qr-large">
            <div class="qr-large-inner"></div>
          </div>
          <el-button type="success" @click="handleDownload(currentRow)" style="margin-top: 12px">
            <el-icon><Download /></el-icon>下载二维码
          </el-button>
        </div>
        <div class="detail-info">
          <el-descriptions :column="1" border>
            <el-descriptions-item label="二维码编码">{{ currentRow.code }}</el-descriptions-item>
            <el-descriptions-item label="名称">{{ currentRow.name }}</el-descriptions-item>
            <el-descriptions-item label="类型">{{ typeLabel(currentRow.type) }}</el-descriptions-item>
            <el-descriptions-item label="关联对象">{{ currentRow.target }}</el-descriptions-item>
            <el-descriptions-item label="商业体">{{ currentRow.mall }}</el-descriptions-item>
            <el-descriptions-item label="有效期">{{ currentRow.createdAt }} ~ {{ currentRow.expireAt }}</el-descriptions-item>
            <el-descriptions-item label="累计扫描">{{ currentRow.scanned }} 次</el-descriptions-item>
            <el-descriptions-item label="今日扫描">{{ currentRow.todayScan }} 次</el-descriptions-item>
          </el-descriptions>
        </div>
      </div>
      <template #footer><el-button @click="detailVisible = false">关闭</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()
const loading = ref(false)
const keyword = ref('')
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(48)

const filterForm = reactive({ type: '', target: '', mall: '', status: '', dateRange: [] as string[] })

interface QrcodeItem {
  id: number; code: string; name: string; type: string; target: string; mall: string
  createdAt: string; expireAt: string; scanned: number; todayScan: number; status: 'active' | 'expired'
}

const allData = ref<QrcodeItem[]>([
  { id: 1, code: 'QR2026070001', name: '满100送50积分活动-微信', type: 'activity', target: '满100送50积分活动', mall: '洋湖水街', createdAt: '2026-07-01', expireAt: '2026-07-31', scanned: 2486, todayScan: 48, status: 'active' },
  { id: 2, code: 'QR2026070002', name: '会员日5倍积分-抖音', type: 'activity', target: '会员日5倍积分', mall: '全部门店', createdAt: '2026-07-01', expireAt: '2026-12-31', scanned: 5230, todayScan: 126, status: 'active' },
  { id: 3, code: 'QR2026070003', name: '瑞幸咖啡门店码', type: 'store', target: '洋湖水街-瑞幸咖啡', mall: '洋湖水街', createdAt: '2026-06-15', expireAt: '2026-12-31', scanned: 8920, todayScan: 210, status: 'active' },
  { id: 4, code: 'QR2026070004', name: '麦当劳门店码', type: 'store', target: '洋湖水街-麦当劳', mall: '洋湖水街', createdAt: '2026-06-15', expireAt: '2026-12-31', scanned: 6780, todayScan: 185, status: 'active' },
  { id: 5, code: 'QR2026070005', name: '茶颜悦色门店码', type: 'store', target: '天心阁古玩城-茶颜悦色', mall: '天心阁古玩城', createdAt: '2026-06-20', expireAt: '2026-12-31', scanned: 4520, todayScan: 98, status: 'active' },
  { id: 6, code: 'QR2026070006', name: '会员注册通用码', type: 'member', target: '会员注册入口', mall: '全部门店', createdAt: '2026-01-01', expireAt: '-', scanned: 15620, todayScan: 320, status: 'active' },
  { id: 7, code: 'QR2026070007', name: '新人50元券领取码', type: 'coupon', target: '新人专享50元券', mall: '全部门店', createdAt: '2026-07-01', expireAt: '2026-08-31', scanned: 3280, todayScan: 76, status: 'active' },
  { id: 8, code: 'QR2026070008', name: '满200减30券', type: 'coupon', target: '满200减30券', mall: '洋湖水街', createdAt: '2026-05-01', expireAt: '2026-07-31', scanned: 1890, todayScan: 0, status: 'expired' },
  { id: 9, code: 'QR2026070009', name: '春节3倍积分活动', type: 'activity', target: '春节3倍积分', mall: '全部门店', createdAt: '2026-02-01', expireAt: '2026-02-15', scanned: 890, todayScan: 0, status: 'expired' },
  { id: 10, code: 'QR2026070010', name: '生日礼包券', type: 'coupon', target: '生日礼包券', mall: '全部门店', createdAt: '2026-07-10', expireAt: '-', scanned: 560, todayScan: 12, status: 'active' },
])

const filteredData = computed(() => {
  let list = allData.value
  if (filterForm.type) list = list.filter(i => i.type === filterForm.type)
  if (filterForm.mall) list = list.filter(i => i.mall.includes(filterForm.mall))
  if (filterForm.status) list = list.filter(i => i.status === filterForm.status)
  if (filterForm.target) list = list.filter(i => i.target.includes(filterForm.target) || i.code.includes(filterForm.target))
  if (keyword.value) list = list.filter(i => i.name.includes(keyword.value) || i.code.includes(keyword.value))
  total.value = list.length
  return list
})

const stats = reactive({
  total: 48, active: 35, scanned: 46176, newMember: 8920
})

const detailVisible = ref(false)
const currentRow = ref<QrcodeItem | null>(null)

function typeLabel(t: string) {
  return { activity: '活动', store: '门店', member: '会员', coupon: '优惠券' }[t] || t
}
function typeTag(t: string): 'primary' | 'success' | 'warning' | 'info' {
  return { activity: 'primary', store: 'success', member: 'warning', coupon: 'info' }[t] || 'info'
}

function handleSearch() { loading.value = true; setTimeout(() => loading.value = false, 300) }
function handleReset() {
  Object.assign(filterForm, { type: '', target: '', mall: '', status: '', dateRange: [] })
  keyword.value = ''
}
function goGenerate() { router.push('/marketing/qrcode-generate') }
function handleBatchDownload() { ElMessage.success('已批量下载选中二维码') }
function handleExportList() { ElMessage.success('二维码清单已导出 Excel') }

function handleView(row: QrcodeItem) { currentRow.value = row; detailVisible.value = true }
function handleDownload(row: QrcodeItem) { ElMessage.success(`已下载：${row.code}.png`) }
function handleDisable(row: QrcodeItem) {
  ElMessageBox.confirm(`确认将二维码【${row.name}】置为失效吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = 'expired'; ElMessage.success('已置为失效') }).catch(() => {})
}
function handleDelete(row: QrcodeItem) {
  ElMessageBox.confirm(`确认删除二维码【${row.name}】吗?删除后不可恢复。`, '提示', { type: 'error' })
    .then(() => {
      allData.value = allData.value.filter(i => i.id !== row.id)
      ElMessage.success('删除成功')
    }).catch(() => {})
}
</script>

<style scoped lang="scss">
.page-container { padding: 20px; background: #f5f7fa; min-height: 100%; }
.page-title { font-size: 20px; font-weight: 600; color: #303133; margin: 0 0 4px; }
.page-subtitle { font-size: 13px; color: #909399; margin: 0 0 16px; }

.stat-row { margin-bottom: 12px; }
.stat-card { border-radius: 8px; overflow: hidden; }
.stat-card :deep(.el-card__body) { padding: 0; }
.stat-card-content { display: flex; align-items: center; gap: 14px; padding: 18px 20px; }
.stat-card.primary { background: linear-gradient(135deg, #eef2ff, #e0e7ff); }
.stat-card.success { background: linear-gradient(135deg, #ecfdf5, #d1fae5); }
.stat-card.warning { background: linear-gradient(135deg, #fffbeb, #fef3c7); }
.stat-card.danger { background: linear-gradient(135deg, #fef2f2, #fee2e2); }
.stat-num { font-size: 22px; font-weight: 700; color: #303133; }
.stat-label { font-size: 12px; color: #606266; margin-top: 2px; }

.main-card { border-radius: 8px; }
.filter-bar { padding: 8px 12px 0; background: #fafbfc; border-radius: 6px; margin-bottom: 12px; border: 1px solid #eef0f3; }
.action-bar { display: flex; align-items: center; gap: 10px; padding: 12px 0; }
.spacer { flex: 1; }

.qr-thumb { width: 50px; height: 50px; border-radius: 6px; border: 1px solid #e4e7ed; display: flex; align-items: center; justify-content: center; margin: 0 auto; }
.qr-thumb-inner { width: 36px; height: 36px; background: repeating-linear-gradient(45deg, #303133 0, #303133 3px, transparent 3px, transparent 6px), repeating-linear-gradient(-45deg, #303133 0, #303133 3px, transparent 3px, transparent 6px); background-size: 8px 8px; opacity: 0.85; }

.scan-num { font-weight: 600; color: #6366f1; }
.text-muted { color: #909399; }
.text-danger { color: #ef4444; font-weight: 500; }
.small { font-size: 12px; }

.pagination-container { padding: 16px 0 0; display: flex; justify-content: flex-end; }

.detail-wrap { display: flex; gap: 24px; }
.detail-qr { display: flex; flex-direction: column; align-items: center; flex-shrink: 0; }
.qr-large { width: 200px; height: 200px; border: 1px solid #e4e7ed; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: #fff; }
.qr-large-inner { width: 160px; height: 160px; background: repeating-linear-gradient(45deg, #303133 0, #303133 4px, transparent 4px, transparent 8px), repeating-linear-gradient(-45deg, #303133 0, #303133 4px, transparent 4px, transparent 8px); background-size: 10px 10px; opacity: 0.9; }
.detail-info { flex: 1; }
</style>
