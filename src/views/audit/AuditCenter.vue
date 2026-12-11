<template>
  <div class="page-container">
    <div class="page-header">
      <div class="page-header-left">
        <h2 class="page-title">审核中心</h2>
        <p class="page-subtitle">集中审核所有待审核的券与活动，支持通过 / 驳回 / 重新提交</p>
      </div>
      <div class="page-header-right">
        <el-button v-if="!midAutumnSeeded" type="warning" plain @click="seedMidAutumnData">
          🌕 注入中秋演示数据
        </el-button>
        <span v-else class="seed-tag">🌕 中秋数据已就绪</span>
      </div>
    </div>

    <el-alert type="info" :closable="false" class="perm-tip" v-if="!isAuditor">
      <template #title>当前账号无审核权限，仅可查看待审核数据（审核操作仅限特定角色）</template>
    </el-alert>

    <!-- 统计卡片 -->
    <div class="stats-row">
      <div class="stat-card pending" @click="onStatClick('待审核')">
        <div class="stat-num">{{ audit.pendingCount }}</div>
        <div class="stat-label">待审核</div>
      </div>
      <div class="stat-card passed" @click="onStatClick('审核通过')">
        <div class="stat-num">{{ audit.passedCount }}</div>
        <div class="stat-label">审核通过</div>
      </div>
      <div class="stat-card rejected" @click="onStatClick('已驳回')">
        <div class="stat-num">{{ audit.rejectedCount }}</div>
        <div class="stat-label">已驳回</div>
      </div>
      <div class="stat-card total" @click="onStatClick('all')">
        <div class="stat-num">{{ audit.records.length }}</div>
        <div class="stat-label">全部单据</div>
      </div>
    </div>

    <el-card shadow="never" class="main-card">
      <el-tabs v-model="activeTab" @tab-change="onTabChange">
        <el-tab-pane name="all">
          <template #label>
            <span>全部</span>
            <el-badge :value="audit.records.length" class="tab-badge" />
          </template>
        </el-tab-pane>
        <el-tab-pane name="待审核">
          <template #label>
            <span>待审核</span>
            <el-badge v-if="audit.pendingCount > 0" :value="audit.pendingCount" class="tab-badge" />
          </template>
        </el-tab-pane>
        <el-tab-pane name="审核通过">
          <template #label>
            <span>审核通过</span>
            <el-badge :value="audit.passedCount" class="tab-badge" />
          </template>
        </el-tab-pane>
        <el-tab-pane name="已驳回">
          <template #label>
            <span>已驳回</span>
            <el-badge :value="audit.rejectedCount" class="tab-badge" />
          </template>
        </el-tab-pane>
      </el-tabs>

      <div class="filter-bar">
        <el-form :inline="true" :model="filter">
          <el-form-item label="业务类型">
            <el-select v-model="filter.bizType" placeholder="全部类型" style="width:160px" clearable>
              <el-option v-for="t in bizTypes" :key="t" :label="t" :value="t" />
            </el-select>
          </el-form-item>
          <el-form-item label="名称">
            <el-input v-model="filter.name" placeholder="请输入名称" style="width:200px" clearable />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">筛选</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>

      <el-table :data="filteredData" v-loading="loading" stripe border>
        <el-table-column type="index" label="#" width="55" align="center" />
        <el-table-column prop="bizType" label="业务类型" min-width="120" show-overflow-tooltip>
          <template #default="{ row }"><el-tag size="small">{{ row.bizType }}</el-tag></template>
        </el-table-column>
        <el-table-column prop="name" label="名称" min-width="180" show-overflow-tooltip />
        <el-table-column prop="applyer" label="提交人" min-width="100" show-overflow-tooltip />
        <el-table-column prop="applyTime" label="提交时间" min-width="170" show-overflow-tooltip />
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="statusTag(row.status)" size="small" effect="dark">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="auditTime" label="审核时间" min-width="170" show-overflow-tooltip>
          <template #default="{ row }">{{ row.auditTime || '-' }}</template>
        </el-table-column>
        <el-table-column prop="auditOpinion" label="审核意见" min-width="160" show-overflow-tooltip>
          <template #default="{ row }">{{ row.auditOpinion || '-' }}</template>
        </el-table-column>
        <el-table-column label="操作" width="220" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
            <template v-if="isAuditor">
              <el-button v-if="row.status === '待审核'" type="success" link size="small" @click="handleApprove(row)">通过</el-button>
              <el-button v-if="row.status === '待审核'" type="danger" link size="small" @click="handleReject(row)">驳回</el-button>
              <el-button v-if="row.status === '已驳回'" type="warning" link size="small" @click="handleResubmit(row)">重新提交</el-button>
            </template>
          </template>
        </el-table-column>
        <template #empty>
          <div style="padding: 40px 0; text-align: center; color: #909399">
            <el-icon :size="48" color="#c0c4cc"><Document /></el-icon>
            <div style="margin-top: 12px">
              {{ audit.records.length === 0 ? '暂无审核数据，请先到营销活动创建页提交活动' : '当前筛选条件下无匹配记录' }}
            </div>
          </div>
        </template>
      </el-table>

      <div class="pagination-container">
        <el-pagination
          v-model:current-page="page"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50]"
          :total="filteredData.length"
          layout="total, sizes, prev, pager, next, jumper"
          background
        />
      </div>
    </el-card>

    <!-- 详情 -->
    <el-dialog v-model="detailVisible" title="审核详情" width="640px">
      <el-descriptions v-if="currentRow" :column="2" border>
        <el-descriptions-item label="业务类型">{{ currentRow.bizType }}</el-descriptions-item>
        <el-descriptions-item label="名称">{{ currentRow.name }}</el-descriptions-item>
        <el-descriptions-item label="编码">{{ currentRow.code || '-' }}</el-descriptions-item>
        <el-descriptions-item label="提交人">{{ currentRow.applyer }}</el-descriptions-item>
        <el-descriptions-item label="提交时间">{{ currentRow.applyTime }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="statusTag(currentRow.status)" size="small">{{ currentRow.status }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="审核时间">{{ currentRow.auditTime || '-' }}</el-descriptions-item>
        <el-descriptions-item label="审核意见">{{ currentRow.auditOpinion || '-' }}</el-descriptions-item>
        <el-descriptions-item label="关联模块">{{ currentRow.targetModule || '-' }}</el-descriptions-item>
        <el-descriptions-item label="关联业务ID">{{ currentRow.targetId || '-' }}</el-descriptions-item>
        <el-descriptions-item v-if="currentRow.payload" label="提交数据" :span="2">
          <pre class="payload-json">{{ JSON.stringify(currentRow.payload, null, 2) }}</pre>
        </el-descriptions-item>
      </el-descriptions>
      <template #footer><el-button @click="detailVisible = false">关闭</el-button></template>
    </el-dialog>

    <!-- 驳回意见 -->
    <el-dialog v-model="rejectVisible" title="审核驳回" width="520px">
      <div class="reject-tip">请选择驳回原因：</div>
      <el-checkbox-group v-model="rejectReasons" class="reject-checkbox-group">
        <el-checkbox v-for="r in rejectReasonList" :key="r" :label="r" :value="r" class="reject-checkbox">{{ r }}</el-checkbox>
      </el-checkbox-group>
      <template #footer>
        <el-button @click="rejectVisible = false">取消</el-button>
        <el-button type="danger" @click="confirmReject">确认驳回</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Document } from '@element-plus/icons-vue'
import { useAuditStore, type AuditRecord } from '@/stores/audit'
import { useBoothStore } from '@/stores/booth'
import { useQueryFilter } from '@/stores/queryFilter'

const audit = useAuditStore()
const booth = useBoothStore()
const route = useRoute()
const queryFilter = useQueryFilter()

// ---- 中秋演示数据注入 ----
const midAutumnSeeded = ref(false)

function seedMidAutumnData() {
  // 1. 审核记录（3券 + 2活动，全部审核通过）
  const AUDIT_RECORDS_V1 = 'audit_records_v1'
  const currentRecords: any[] = JSON.parse(localStorage.getItem(AUDIT_RECORDS_V1) || '[]')
  const exists = currentRecords.some((r: any) => r.id?.startsWith('AUD-MID-'))
  if (!exists) {
    const MID_AUTUMN_RECORDS = [
      { id: 'AUD-MID-001', bizType: '优惠券', name: '中秋团圆满减券', code: 'C-MID-001', applyer: '运营-小美', applyTime: '2026-09-10 09:00:00', status: '审核通过' as const, auditTime: '2026-09-10 10:30:00', auditOpinion: '活动设置合理，同意上线', targetId: 'C-MID-001', targetModule: 'BatchCoupon', payload: { type: '满减券', value: 30, minSpend: 299, startTime: '2026-09-15', endTime: '2026-09-30', storeScope: '全部门店' } },
      { id: 'AUD-MID-002', bizType: '优惠券', name: '月饼礼盒抵扣券', code: 'C-MID-002', applyer: '运营-小美', applyTime: '2026-09-10 09:05:00', status: '审核通过' as const, auditTime: '2026-09-10 10:31:00', auditOpinion: '同意上线', targetId: 'C-MID-002', targetModule: 'GoodsCoupon', payload: { type: '无门槛券', value: 50, startTime: '2026-09-15', endTime: '2026-09-30' } },
      { id: 'AUD-MID-003', bizType: '优惠券', name: '中秋停车免费券', code: 'C-MID-003', applyer: '运营-阿强', applyTime: '2026-09-10 10:00:00', status: '审核通过' as const, auditTime: '2026-09-10 11:00:00', auditOpinion: '停车券设置合理', targetId: 'C-MID-003', targetModule: 'ParkingCoupon', payload: { type: '停车券', hours: 4, startTime: '2026-09-15', endTime: '2026-10-07' } },
      { id: 'AUD-MID-004', bizType: '互动活动', name: '中秋月圆·扫码领券', code: 'A-MID-001', applyer: '运营-小美', applyTime: '2026-09-10 14:00:00', status: '审核通过' as const, auditTime: '2026-09-10 15:20:00', auditOpinion: '扫码领券活动设置合理', targetId: 'A-MID-001', targetModule: 'ScanCoupon', payload: { type: '扫码领券防转发', storeScope: '全部门店', startTime: '2026-09-15', endTime: '2026-09-30', perLimit: 1 } },
      { id: 'AUD-MID-005', bizType: '拉新活动', name: '玉兔奔月·会员码专属', code: 'A-MID-002', applyer: '运营-阿强', applyTime: '2026-09-10 15:00:00', status: '审核通过' as const, auditTime: '2026-09-10 16:00:00', auditOpinion: '老带新活动设置合理', targetId: 'A-MID-002', targetModule: 'MemberCode', payload: { type: '会员码专属·老带新', startTime: '2026-09-15', endTime: '2026-10-15' } },
    ]
    const merged = [...currentRecords, ...MID_AUTUMN_RECORDS]
    localStorage.setItem(AUDIT_RECORDS_V1, JSON.stringify(merged))
    audit.records = merged as any
  }

  // 标记已注入
  midAutumnSeeded.value = true
  ElMessage.success('🌕 中秋演示数据注入成功！审核中心已更新')
}

// 审核权限：模拟角色判断（审核中心仅特定角色可见可操作）
const isAuditor = ref(true)

const loading = ref(false)
const page = ref(1)
const pageSize = ref(10)

const bizTypes = ['优惠券', '互动活动', '拉新活动', '积分活动', '支付有礼', '会员福利', '批量发券', '积分商城', '古玩城摊位预定', '其他']
const activeTab = ref('all')

const filter = reactive({ bizType: '', name: '' })

const filteredData = computed(() => {
  return audit.records.filter((r: AuditRecord) => {
    if (activeTab.value !== 'all' && r.status !== activeTab.value) return false
    if (filter.bizType && r.bizType !== filter.bizType) return false
    if (filter.name && !String(r.name).includes(filter.name)) return false
    return true
  })
})

const detailVisible = ref(false)
const currentRow = ref<AuditRecord | null>(null)

const rejectVisible = ref(false)
const rejectReasons = ref<string[]>([])
const rejectReasonList = ['内容不完整', '优惠力度不合理', '存在违规内容', '与现有活动冲突', '适用门店配置错误', '其他']

function statusTag(s: string): 'success' | 'warning' | 'danger' | 'info' | 'primary' {
  return ({ '待审核': 'warning', '审核通过': 'success', '已驳回': 'danger' } as any)[s] || 'info'
}

function onTabChange() { page.value = 1 }
function onStatClick(status: string) {
  activeTab.value = status
  filter.bizType = ''
  filter.name = ''
  page.value = 1
}
function handleSearch() { loading.value = true; setTimeout(() => (loading.value = false), 200); page.value = 1 }
function handleReset() { filter.bizType = ''; filter.name = ''; handleSearch() }
function handleView(r: AuditRecord) { currentRow.value = r; detailVisible.value = true }

function handleApprove(r: AuditRecord) {
  ElMessageBox.confirm(`确认审核通过【${r.name}】吗？通过后可上架生效。`, '提示', { type: 'warning' })
    .then(() => {
      audit.approve(r.id, '审核通过')
      if (r.targetModule === 'BoothOrder') {
        booth.approveOrder(r.targetId, '审核通过')
      }
      ElMessage.success('审核通过，已自动通知业务页面生效')
    }).catch(() => {})
}

function handleReject(r: AuditRecord) {
  currentRow.value = r
  rejectReasons.value = []
  rejectVisible.value = true
}

function confirmReject() {
  if (rejectReasons.value.length === 0) { ElMessage.warning('请选择驳回原因'); return }
  if (currentRow.value) {
    const opinion = rejectReasons.value.join('；')
    audit.reject(currentRow.value.id, opinion)
    if (currentRow.value.targetModule === 'BoothOrder') {
      booth.rejectOrder(currentRow.value.targetId, opinion)
    }
    ElMessage.success('已驳回')
  }
  rejectVisible.value = false
}

function handleResubmit(r: AuditRecord) {
  ElMessageBox.confirm(`确认重新提交【${r.name}】？提交后将进入待审核状态。`, '提示', { type: 'warning' })
    .then(() => {
      audit.resubmit(r.id)
      if (r.targetModule === 'BoothOrder') {
        booth.resubmitOrder(r.targetId)
      }
      ElMessage.success('已重新提交，进入待审核')
    }).catch(() => {})
}

// 初始化：如果 auditStore 为空，seed 几条示例数据方便演示
onMounted(() => {
  if (audit.records.length === 0) {
    // 不自动 seed，保持真实空白。但可以放个 debug 按钮让管理员手动 seed
  }

  // === 从 Dashboard 跳转过来时，自动应用筛选 ===
  // 优先级：route.query > queryFilter store
  const filters = queryFilter.isFrom('welcome/dashboard') ? queryFilter.state.filters : {}
  const tabFromQuery = (route.query.tab as string) || (filters.tab as string)
  if (tabFromQuery) {
    const validTabs = ['all', '待审核', '审核通过', '已驳回']
    activeTab.value = validTabs.includes(tabFromQuery) ? tabFromQuery : 'all'
    page.value = 1
    // 读走后清理 store，避免下次残留
    queryFilter.clear()
  }
})
</script>

<style scoped>
.page-container { padding: 16px; background: #f5f7fa; min-height: 100% }
.page-title { font-size: 18px; font-weight: 600; color: #303133; margin: 0 0 4px }
.page-subtitle { font-size: 12px; color: #909399; margin: 0 0 16px }
.perm-tip { margin-bottom: 12px }

.stats-row { display: flex; gap: 12px; margin-bottom: 12px }
.stat-card { flex: 1; padding: 16px; border-radius: 8px; background: #fff; border: 1px solid #eef0f3; cursor: pointer; transition: all .2s; text-align: center }
.stat-card:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,.08) }
.stat-num { font-size: 28px; font-weight: 700 }
.stat-label { font-size: 13px; color: #909399; margin-top: 4px }
.stat-card.pending .stat-num { color: #e6a23c }
.stat-card.passed .stat-num { color: #67c23a }
.stat-card.rejected .stat-num { color: #f56c6c }
.stat-card.total .stat-num { color: #409eff }

.tab-badge { margin-left: 6px }
.main-card { border-radius: 8px }
.filter-bar { padding: 8px 12px 0; background: #fafbfc; border-radius: 6px; margin-bottom: 12px; border: 1px solid #eef0f3 }
.pagination-container { padding: 16px 0 0; display: flex; justify-content: flex-end }
.reject-tip { font-size: 14px; color: #303133; margin-bottom: 12px }
.reject-checkbox-group { display: flex; flex-direction: column; gap: 8px }
.reject-checkbox { margin-right: 0 }
.payload-json { background: #f5f7fa; padding: 10px; border-radius: 4px; font-size: 12px; max-height: 300px; overflow: auto; margin: 0; white-space: pre-wrap }

/* 中秋注入按钮 */
.page-header { display: flex; justify-content: space-between; align-items: flex-start; }
.page-header-left { flex: 1; }
.page-header-right { display: flex; align-items: center; gap: 8px; }
.seed-tag { font-size: 13px; color: #b45309; background: #fef3c7; padding: 4px 12px; border-radius: 14px; }
</style>
