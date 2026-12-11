<template>
  <div class="page-container">
    <div class="page-header">
      <div>
        <h2 class="page-title">摊位租用订单</h2>
        <p class="page-subtitle">古玩城摊位租用全流程：提交审核 → 待缴费 → 缴费租用 → 退租退款 / 续租</p>
      </div>
      <div class="header-actions">
        <el-button @click="handleSync()">同步商户端订单</el-button>
        <el-button type="primary" @click="openCreate">新建订单</el-button>
      </div>
    </div>

    <div class="stats-row">
      <div class="stat-card pending"><div class="stat-num">{{ statusCount('待审核') }}</div><div class="stat-label">待审核</div></div>
      <div class="stat-card unpaid"><div class="stat-num">{{ statusCount('待缴费') }}</div><div class="stat-label">待缴费</div></div>
      <div class="stat-card renting"><div class="stat-num">{{ statusCount('租用中') }}</div><div class="stat-label">租用中</div></div>
      <div class="stat-card debt"><div class="stat-num">{{ money(overdueAmount) }}</div><div class="stat-label">待收金额(元)</div></div>
    </div>

    <el-card shadow="never" class="main-card">
      <div class="filter-bar">
        <el-form :inline="true" :model="filter">
          <el-form-item label="关键词">
            <el-input v-model="filter.keyword" placeholder="订单号 / 摊主 / 手机号 / 摊位" style="width:230px" clearable />
          </el-form-item>
          <el-form-item label="档期">
            <el-select v-model="filter.sessionId" placeholder="全部档期" style="width:190px" clearable>
              <el-option v-for="s in booth.sessions" :key="s.id" :label="s.name" :value="s.id" />
            </el-select>
          </el-form-item>
          <el-form-item label="状态">
            <el-select v-model="filter.status" placeholder="全部状态" style="width:140px" clearable>
              <el-option v-for="s in ORDER_STATUSES" :key="s" :label="s" :value="s" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="page = 1">筛选</el-button>
            <el-button @click="resetFilter">重置</el-button>
          </el-form-item>
        </el-form>
      </div>

      <el-table :data="pagedData" stripe border>
        <el-table-column prop="orderNo" label="订单号" width="150" />
        <el-table-column prop="sessionName" label="档期" min-width="140" show-overflow-tooltip />
        <el-table-column prop="boothCode" label="摊位" width="80" align="center" />
        <el-table-column prop="tenantName" label="摊主" min-width="180" show-overflow-tooltip />
        <el-table-column label="租期" width="200">
          <template #default="{ row }">{{ row.startDate }} 至 {{ row.endDate }}</template>
        </el-table-column>
        <el-table-column label="应收 / 已收" width="130" align="right">
          <template #default="{ row }">
            <div>{{ money(row.receivable) }}</div>
            <div class="sub-text">已收 {{ money(row.paidAmount) }}</div>
          </template>
        </el-table-column>
        <el-table-column label="缴费方式" width="100" align="center">
          <template #default="{ row }">{{ row.payMethod || '-' }}</template>
        </el-table-column>
        <el-table-column label="状态" width="90" align="center">
          <template #default="{ row }">
            <el-tag :type="orderTag(row.status)" size="small" effect="dark">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="创建时间" width="170" />
        <el-table-column label="操作" width="240" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="openDetail(row)">详情</el-button>
            <el-button v-if="row.status === '待审核'" link type="success" size="small" @click="handleApprove(row)">通过</el-button>
            <el-button v-if="row.status === '待审核'" link type="danger" size="small" @click="openReject(row)">驳回</el-button>
            <el-button v-if="row.status === '待缴费'" link type="warning" size="small" @click="openPay(row)">缴费</el-button>
            <el-button v-if="row.status === '租用中'" link type="danger" size="small" @click="openRefund(row)">退租</el-button>
            <el-button v-if="['租用中', '已到期'].includes(row.status)" link type="primary" size="small" @click="handleRenew(row)">续租</el-button>
            <el-button v-if="row.status === '已驳回'" link type="warning" size="small" @click="handleResubmit(row)">重提</el-button>
            <el-button v-if="['待审核', '待缴费'].includes(row.status)" link type="info" size="small" @click="handleCancel(row)">取消</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-container">
        <el-pagination
          v-model:current-page="page"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50]"
          :total="filteredData.length"
          layout="total, sizes, prev, pager, next"
          background
        />
      </div>
    </el-card>

    <!-- 新建订单 -->
    <el-dialog v-model="createVisible" title="新建摊位租用订单" width="660px">
      <el-form ref="createFormRef" :model="createForm" :rules="createRules" label-width="90px">
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="档期" prop="sessionId">
              <el-select v-model="createForm.sessionId" style="width:100%" @change="onCreateSessionChange">
                <el-option
                  v-for="s in creatableSessions"
                  :key="s.id"
                  :label="`${s.name}（${s.startDate} 至 ${s.endDate}）`"
                  :value="s.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="摊位" prop="boothId">
              <el-select v-model="createForm.boothId" style="width:100%" placeholder="请选择空闲摊位" :disabled="!createForm.sessionId">
                <el-option
                  v-for="u in availableUnits"
                  :key="u.id"
                  :label="`${u.code} · ${u.zone}`"
                  :value="u.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="摊主" prop="tenantId">
              <el-select v-model="createForm.tenantId" style="width:100%" placeholder="请选择摊主档案" filterable>
                <el-option
                  v-for="t in selectableTenants"
                  :key="t.id"
                  :label="`${t.name}（${t.category}）`"
                  :value="t.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="优惠(元)">
              <el-input-number v-model="createForm.discountAmount" :min="0" :step="50" style="width:100%" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="费用预览">
              <div class="fee-preview">
                <span>租金 {{ money(selectedSession?.rentAmount || 0) }}</span>
                <span>押金 {{ money(selectedSession?.depositAmount || 0) }}</span>
                <span>优惠 -{{ money(createForm.discountAmount || 0) }}</span>
                <span class="fee-total">应收 {{ money(previewReceivable) }} 元</span>
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注">
              <el-input v-model="createForm.remark" type="textarea" :rows="2" placeholder="选填" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-alert type="info" :closable="false" title="提交后订单进入审核中心，审核通过后可缴费；同摊位同档期仅允许一张有效订单。" />
      </el-form>
      <template #footer>
        <el-button @click="createVisible = false">取消</el-button>
        <el-button type="primary" @click="submitCreate">提交审核</el-button>
      </template>
    </el-dialog>

    <!-- 详情 -->
    <el-dialog v-model="detailVisible" title="订单详情" width="820px">
      <template v-if="current">
        <el-descriptions :column="3" border>
          <el-descriptions-item label="订单号">{{ current.orderNo }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="orderTag(current.status)" size="small">{{ current.status }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="缴费方式">{{ current.payMethod || '-' }}</el-descriptions-item>
          <el-descriptions-item label="档期">{{ current.sessionName }}</el-descriptions-item>
          <el-descriptions-item label="摊位">{{ current.boothCode }}</el-descriptions-item>
          <el-descriptions-item label="摊主">{{ current.tenantName }}</el-descriptions-item>
          <el-descriptions-item label="租期" :span="2">{{ current.startDate }} 至 {{ current.endDate }}</el-descriptions-item>
          <el-descriptions-item label="经营品类">{{ current.category }}</el-descriptions-item>
          <el-descriptions-item label="租金">{{ money(current.rentAmount) }} 元</el-descriptions-item>
          <el-descriptions-item label="押金">{{ money(current.depositAmount) }} 元</el-descriptions-item>
          <el-descriptions-item label="优惠">{{ money(current.discountAmount) }} 元</el-descriptions-item>
          <el-descriptions-item label="应收">{{ money(current.receivable) }} 元</el-descriptions-item>
          <el-descriptions-item label="已收">{{ money(current.paidAmount) }} 元</el-descriptions-item>
          <el-descriptions-item label="退款金额">{{ current.refundAmount ? money(current.refundAmount) + ' 元' : '-' }}</el-descriptions-item>
          <el-descriptions-item label="审核时间">{{ current.auditTime || '-' }}</el-descriptions-item>
          <el-descriptions-item label="缴费时间">{{ current.payTime || '-' }}</el-descriptions-item>
          <el-descriptions-item label="审核意见" :span="3">{{ current.auditOpinion || '-' }}</el-descriptions-item>
          <el-descriptions-item label="备注" :span="3">{{ current.remark || '-' }}</el-descriptions-item>
        </el-descriptions>

        <div class="detail-title">收款 / 退款记录（{{ currentReceipts.length }} 笔）</div>
        <el-table :data="currentReceipts" size="small" border>
          <el-table-column prop="receiptNo" label="流水号" width="150" />
          <el-table-column prop="type" label="类型" width="80" align="center" />
          <el-table-column prop="amount" label="金额(元)" width="110" align="right" />
          <el-table-column prop="method" label="方式" width="100" align="center" />
          <el-table-column prop="status" label="状态" width="90" align="center" />
          <el-table-column prop="time" label="时间" width="170" />
          <el-table-column prop="operator" label="经办人" min-width="100" />
        </el-table>
      </template>
      <template #footer><el-button @click="detailVisible = false">关闭</el-button></template>
    </el-dialog>

    <!-- 驳回 -->
    <el-dialog v-model="rejectVisible" title="审核驳回" width="520px">
      <el-form label-width="80px">
        <el-form-item label="驳回原因">
          <el-radio-group v-model="rejectOpinion">
            <el-radio label="摊位与经营品类不符" value="摊位与经营品类不符" />
            <el-radio label="摊主资质不完整" value="摊主资质不完整" />
            <el-radio label="信用状态异常" value="信用状态异常" />
            <el-radio label="其他" value="其他" />
          </el-radio-group>
        </el-form-item>
        <el-form-item label="补充说明">
          <el-input v-model="rejectRemark" type="textarea" :rows="2" placeholder="选填" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="rejectVisible = false">取消</el-button>
        <el-button type="danger" @click="confirmReject">确认驳回</el-button>
      </template>
    </el-dialog>

    <!-- 缴费 -->
    <el-dialog v-model="payVisible" title="订单缴费" width="520px">
      <template v-if="current">
        <div class="pay-summary">
          <div>订单号：{{ current.orderNo }}</div>
          <div>摊主：{{ current.tenantName }}</div>
          <div>应收金额：<span class="fee-total">{{ money(current.receivable) }} 元</span></div>
        </div>
        <el-radio-group v-model="payMethod">
          <el-radio value="线下转账" label="线下转账">线下转账登记（财务确认到账后录入）</el-radio>
          <el-radio value="线上支付" label="线上支付">模拟线上支付（演示用，不接真实支付通道）</el-radio>
        </el-radio-group>
      </template>
      <template #footer>
        <el-button @click="payVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmPay">确认收款</el-button>
      </template>
    </el-dialog>

    <!-- 退租 -->
    <el-dialog v-model="refundVisible" title="退租退款" width="540px">
      <template v-if="current">
        <div class="pay-summary">
          <div>订单号：{{ current.orderNo }}</div>
          <div>押金：{{ money(current.depositAmount) }} 元</div>
        </div>
        <el-form label-width="90px">
          <el-form-item label="违约金(元)">
            <el-input-number v-model="penalty" :min="0" :max="current.depositAmount" :step="50" style="width:180px" />
          </el-form-item>
          <el-form-item label="应退押金">
            <span class="fee-total">{{ money(refundPreview) }} 元</span>
          </el-form-item>
          <el-form-item label="退租原因">
            <el-input v-model="refundReason" type="textarea" :rows="2" placeholder="如：档期冲突无法到场" />
          </el-form-item>
        </el-form>
        <el-alert type="warning" :closable="false" title="确认后退还押金并释放摊位，该订单转「已退款」，不可恢复。" />
      </template>
      <template #footer>
        <el-button @click="refundVisible = false">取消</el-button>
        <el-button type="danger" @click="confirmRefund">确认退租</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import { useBoothStore } from '@/stores/booth'
import {
  ORDER_STATUSES,
  money,
  type BoothOrder,
  type BoothOrderStatus,
  type PayMethod,
} from './data/boothData'

const booth = useBoothStore()

/* ============ 列表 ============ */

const page = ref(1)
const pageSize = ref(10)
const filter = reactive({ keyword: '', sessionId: '', status: '' as '' | BoothOrderStatus })

const filteredData = computed(() =>
  booth.orders.filter(o => {
    const kw = filter.keyword.trim()
    if (kw && ![o.orderNo, o.tenantName, o.phone, o.boothCode, o.sessionName].some(v => String(v || '').includes(kw))) return false
    if (filter.sessionId && o.sessionId !== filter.sessionId) return false
    if (filter.status && o.status !== filter.status) return false
    return true
  }),
)

const pagedData = computed(() => {
  const start = (page.value - 1) * pageSize.value
  return filteredData.value.slice(start, start + pageSize.value)
})

function resetFilter() {
  filter.keyword = ''
  filter.sessionId = ''
  filter.status = ''
  page.value = 1
}

function statusCount(status: BoothOrderStatus) {
  return booth.orders.filter(o => o.status === status).length
}

const overdueAmount = computed(() =>
  booth.orders
    .filter(o => ['待缴费'].includes(o.status))
    .reduce((sum, o) => sum + Math.max(0, o.receivable - o.paidAmount), 0),
)

function orderTag(status: BoothOrderStatus): 'success' | 'warning' | 'danger' | 'info' | 'primary' {
  return ({
    '待审核': 'warning',
    '已驳回': 'danger',
    '待缴费': 'warning',
    '租用中': 'success',
    '已到期': 'info',
    '已完成': 'success',
    '已取消': 'info',
    '退款中': 'warning',
    '已退款': 'danger',
  } as const)[status] as any
}

/* ============ 新建订单 ============ */

const createVisible = ref(false)
const createFormRef = ref<FormInstance>()
const createForm = reactive({
  sessionId: '',
  boothId: '',
  tenantId: '',
  discountAmount: 0,
  remark: '',
})

const createRules: FormRules = {
  sessionId: [{ required: true, message: '请选择档期', trigger: 'change' }],
  boothId: [{ required: true, message: '请选择摊位', trigger: 'change' }],
  tenantId: [{ required: true, message: '请选择摊主', trigger: 'change' }],
}

const creatableSessions = computed(() => booth.sessions.filter(s => s.status !== '已结束'))
const selectedSession = computed(() => booth.sessions.find(s => s.id === createForm.sessionId) || null)

const availableUnits = computed(() =>
  booth.units.filter(u => u.enabled && !booth.isOccupied(createForm.sessionId, u.id)),
)

const selectableTenants = computed(() => booth.tenants.filter(t => t.creditStatus !== '黑名单'))

const previewReceivable = computed(() => {
  const s = selectedSession.value
  if (!s) return 0
  return Math.max(0, Number(s.rentAmount) + Number(s.depositAmount) - Number(createForm.discountAmount || 0))
})

function openCreate() {
  Object.assign(createForm, {
    sessionId: booth.currentSession?.id || '',
    boothId: '',
    tenantId: '',
    discountAmount: 0,
    remark: '',
  })
  createVisible.value = true
}

function onCreateSessionChange() {
  createForm.boothId = ''
}

function submitCreate() {
  createFormRef.value?.validate(valid => {
    if (!valid) return
    try {
      const order = booth.createOrder({
        sessionId: createForm.sessionId,
        boothId: createForm.boothId,
        tenantId: createForm.tenantId,
        discountAmount: createForm.discountAmount,
        remark: createForm.remark,
      })
      ElMessage.success(`订单 ${order.orderNo} 已提交审核`)
      createVisible.value = false
      page.value = 1
    } catch (e) {
      ElMessage.error(e instanceof Error ? e.message : '创建失败')
    }
  })
}

/* ============ 操作 ============ */

function handleApprove(row: BoothOrder) {
  ElMessageBox.confirm(`确认审核通过订单【${row.orderNo}】？通过后转「待缴费」。`, '提示', { type: 'warning' })
    .then(() => {
      booth.approveOrder(row.id)
      ElMessage.success('审核通过，已转待缴费')
    }).catch(() => {})
}

const rejectVisible = ref(false)
const rejectOpinion = ref('摊位与经营品类不符')
const rejectRemark = ref('')

function openReject(row: BoothOrder) {
  current.value = row
  rejectOpinion.value = '摊位与经营品类不符'
  rejectRemark.value = ''
  rejectVisible.value = true
}

function confirmReject() {
  if (!current.value) return
  const opinion = rejectRemark.value.trim()
    ? `${rejectOpinion.value}：${rejectRemark.value.trim()}`
    : rejectOpinion.value
  booth.rejectOrder(current.value.id, opinion)
  rejectVisible.value = false
  ElMessage.success('已驳回')
}

function handleResubmit(row: BoothOrder) {
  ElMessageBox.confirm(`确认重新提交订单【${row.orderNo}】？提交后进入待审核。`, '提示', { type: 'warning' })
    .then(() => {
      booth.resubmitOrder(row.id)
      ElMessage.success('已重新提交')
    }).catch(() => {})
}

function handleCancel(row: BoothOrder) {
  ElMessageBox.confirm(`确认取消订单【${row.orderNo}】？取消后释放摊位。`, '提示', { type: 'warning' })
    .then(() => {
      try {
        booth.cancelOrder(row.id)
        ElMessage.success('订单已取消')
      } catch (e) {
        ElMessage.error(e instanceof Error ? e.message : '取消失败')
      }
    }).catch(() => {})
}

function handleRenew(row: BoothOrder) {
  ElMessageBox.confirm(
    `确认基于摊位【${row.boothCode}】续租下一档期？系统将生成新的待审核订单，原订单转为「已到期」。`,
    '续租确认',
    { type: 'warning' },
  ).then(() => {
    try {
      const created = booth.renewOrder(row.id)
      ElMessage.success(`续租订单 ${created.orderNo} 已生成，请到审核中心处理`)
    } catch (e) {
      ElMessage.error(e instanceof Error ? e.message : '续租失败')
    }
  }).catch(() => {})
}

/* ============ 缴费 ============ */

const payVisible = ref(false)
const payMethod = ref<PayMethod>('线下转账')

function openPay(row: BoothOrder) {
  current.value = row
  payMethod.value = '线下转账'
  payVisible.value = true
}

function confirmPay() {
  if (!current.value) return
  try {
    booth.payOrder(current.value.id, payMethod.value)
    payVisible.value = false
    ElMessage.success(`收款成功（${payMethod.value}），订单已转租用中`)
  } catch (e) {
    ElMessage.error(e instanceof Error ? e.message : '缴费失败')
  }
}

/* ============ 退租 ============ */

const refundVisible = ref(false)
const penalty = ref(0)
const refundReason = ref('')
const refundPreview = computed(() => Math.max(0, Number(current.value?.depositAmount || 0) - Number(penalty.value || 0)))

function openRefund(row: BoothOrder) {
  current.value = row
  penalty.value = 0
  refundReason.value = ''
  refundVisible.value = true
}

function confirmRefund() {
  if (!current.value) return
  try {
    booth.refundOrder(current.value.id, penalty.value, refundReason.value)
    refundVisible.value = false
    ElMessage.success('退租完成，押金已退还并释放摊位')
  } catch (e) {
    ElMessage.error(e instanceof Error ? e.message : '退租失败')
  }
}

/* ============ 详情 ============ */

const detailVisible = ref(false)
const current = ref<BoothOrder | null>(null)
const currentReceipts = computed(() => current.value ? booth.receiptsOfOrder(current.value.orderNo) : [])

function openDetail(row: BoothOrder) {
  current.value = row
  detailVisible.value = true
}

/* ============ 商户端同步 ============ */

async function handleSync(silent = false) {
  const count = await booth.syncFromServer()
  if (count > 0) {
    ElMessage.success(`已合并 ${count} 笔商户端订单`)
  } else if (!silent) {
    ElMessage.info('没有新的商户端订单（或 mock-server 未启动）')
  }
}

onMounted(() => {
  booth.markExpired()
  handleSync(true)
})
</script>

<style scoped>
.page-container { padding: 16px; background: #f5f7fa; min-height: 100% }
.page-header { display: flex; justify-content: space-between; align-items: flex-start; }
.page-title { font-size: 18px; font-weight: 600; color: #303133; margin: 0 0 4px }
.page-subtitle { font-size: 12px; color: #909399; margin: 0 0 16px }
.header-actions { display: flex; gap: 8px }
.stats-row { display: flex; gap: 12px; margin-bottom: 12px }
.stat-card { flex: 1; padding: 16px; border-radius: 8px; background: #fff; border: 1px solid #eef0f3; text-align: center }
.stat-num { font-size: 26px; font-weight: 700 }
.stat-label { font-size: 13px; color: #909399; margin-top: 4px }
.stat-card.pending .stat-num { color: #e6a23c }
.stat-card.unpaid .stat-num { color: #f59e0b }
.stat-card.renting .stat-num { color: #67c23a }
.stat-card.debt .stat-num { color: #f56c6c }
.main-card { border-radius: 8px }
.filter-bar { padding: 8px 12px 0; background: #fafbfc; border-radius: 6px; margin-bottom: 12px; border: 1px solid #eef0f3 }
.pagination-container { padding: 16px 0 0; display: flex; justify-content: flex-end }
.sub-text { font-size: 12px; color: #909399 }
.fee-preview { display: flex; gap: 18px; font-size: 13px; color: #606266; align-items: center }
.fee-total { font-size: 15px; font-weight: 700; color: #f56c6c }
.detail-title { font-size: 14px; font-weight: 600; color: #303133; margin: 18px 0 10px }
.pay-summary { background: #f8f9fb; border: 1px solid #eef0f3; border-radius: 6px; padding: 12px 16px; margin-bottom: 16px; line-height: 1.9; font-size: 13px; color: #606266 }
</style>
