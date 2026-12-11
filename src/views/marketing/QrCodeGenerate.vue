<template>
  <div class="page-container qrcode-page">
    <!-- ============ 第 1 步：选择活动 ============ -->
    <el-card class="step-card" shadow="never">
      <template #header>
        <div class="step-header">
          <span class="step-num">1</span>
          <span class="step-title">选择活动</span>
          <el-tag v-if="currentActivity" type="success" size="small" effect="light" round>
            {{ currentActivity.status }}
          </el-tag>
        </div>
      </template>

      <div class="step-body">
        <div class="row">
          <div class="label">活动名称</div>
          <el-select
            v-model="activityId"
            placeholder="请先选择一个已审核通过的活动"
            style="flex: 1; max-width: 480px"
            clearable
          >
            <el-option v-for="a in activities" :key="a.id" :label="a.name" :value="a.id">
              <div style="display:flex;justify-content:space-between">
                <span>{{ a.name }}</span>
                <span style="color:#94a3b8;font-size:12px;margin-left:12px">
                  {{ a.type === 'member_code' ? '会员码' : '扫码领券' }} · {{ a.store }}
                </span>
              </div>
            </el-option>
          </el-select>
          <el-button type="primary" plain @click="showCreateDialog = true">
            <el-icon><Plus /></el-icon>
            新建活动
          </el-button>
        </div>

        <el-alert
          v-if="!currentActivity"
          type="info"
          :closable="false"
          show-icon
          style="margin-top: 12px"
        >
          <template #title>
            暂无活动可选，请先在营销模块创建活动，并在「审核中心」审核通过后再来这里选择。
          </template>
        </el-alert>

        <!-- 活动摘要 -->
        <div v-if="currentActivity" class="activity-summary">
          <span class="summary-item">
            <el-icon><OfficeBuilding /></el-icon>
            {{ currentActivity.store }}
          </span>
          <span class="summary-divider">·</span>
          <span class="summary-item">
            <el-icon><User /></el-icon>
            {{ currentActivity.type === 'member_code' ? '会员码专属' : '扫码领券' }}
          </span>
          <span class="summary-divider">·</span>
          <span class="summary-item">
            <el-icon><Clock /></el-icon>
            {{ currentActivity.startDate || '-' }} 至 {{ currentActivity.endDate || '-' }}
          </span>
        </div>
      </div>
    </el-card>

    <!-- ============ 第 2 步：选择优惠券 ============ -->
    <el-card class="step-card" shadow="never">
      <template #header>
        <div class="step-header">
          <span class="step-num">2</span>
          <span class="step-title">选择发放优惠券</span>
          <el-tag v-if="activityType === 'member_code'" type="info" size="small" effect="light" round>
            会员码模式可跳过选券
          </el-tag>
        </div>
      </template>

      <div class="step-body">
        <el-alert
          v-if="activityType !== 'member_code' && coupons.length === 0"
          type="warning"
          :closable="false"
          show-icon
          style="margin-bottom: 12px"
        >
          <template #title>
            暂无可用优惠券，请先创建优惠券并通过审核。
          </template>
        </el-alert>

        <el-checkbox-group v-model="selectedCouponIds" class="coupon-list">
          <el-checkbox
            v-for="c in coupons"
            :key="c.id"
            :value="c.id"
            :disabled="activityType === 'member_code'"
          >
            <div class="coupon-card">
              <div class="coupon-name">{{ c.name }}</div>
              <div class="coupon-meta">
                <el-tag size="small" effect="plain" type="info">{{ c.type }}</el-tag>
                <span class="coupon-value">
                  {{ c.discount ? c.discount + '折' : (c.threshold ? '满' + c.threshold : '无门槛') + ' ¥' + c.faceValue }}
                </span>
              </div>
            </div>
          </el-checkbox>
        </el-checkbox-group>

        <div v-if="selectedCoupons.length > 0" class="coupon-summary">
          已选 <b>{{ selectedCoupons.length }}</b> 张券
        </div>
      </div>
    </el-card>

    <!-- ============ 第 3 步：参数配置 ============ -->
    <el-card class="step-card" shadow="never">
      <template #header>
        <div class="step-header">
          <span class="step-num">3</span>
          <span class="step-title">参数配置</span>
        </div>
      </template>

      <div class="step-body">
        <el-form :model="config" label-width="110px" label-position="right" class="config-form">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="领取模式">
                <el-radio-group v-model="config.sourceType">
                  <el-radio-button value="scan_coupon">扫码领券</el-radio-button>
                  <el-radio-button value="member_code">会员码专属</el-radio-button>
                </el-radio-group>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="防转发保护">
                <el-switch v-model="config.antiForward" active-text="开启" inactive-text="关闭" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="刷新间隔">
                <el-select v-model.number="config.refreshSeconds" style="width: 100%">
                  <el-option label="15 秒" :value="15" />
                  <el-option label="30 秒" :value="30" />
                  <el-option label="60 秒" :value="60" />
                  <el-option label="120 秒" :value="120" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="每人限领">
                <el-input-number v-model.number="config.maxPerPhone" :min="1" :max="10" controls-position="right" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>

        <el-collapse class="advanced-collapse">
          <el-collapse-item title="高级选项">
            <el-form :model="config" label-width="110px" label-position="right">
              <el-row :gutter="20">
                <el-col :span="12">
                  <el-form-item label="适用门店">
                    <el-select v-model="config.storeId" style="width: 100%">
                      <el-option label="全部门店" value="all" />
                      <el-option label="洋湖水街-瑞幸咖啡" value="S001" />
                      <el-option label="洋湖水街-麦当劳" value="S002" />
                      <el-option label="洋湖水街-罗森" value="S003" />
                      <el-option label="天心阁古玩城-茶颜悦色" value="S004" />
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
          </el-collapse-item>
        </el-collapse>
      </div>
    </el-card>

    <!-- ============ 二维码预览 ============ -->
    <el-card class="qr-card" shadow="never">
      <div class="qr-preview-area">
        <div class="qr-canvas-wrap">
          <canvas ref="qrcodeCanvas" width="280" height="280" class="qr-canvas"></canvas>
          <div v-if="!hasToken" class="qr-placeholder">
            <el-icon :size="72" color="#cbd5e1"><Qrcode /></el-icon>
            <div class="placeholder-text">
              <b>完成以上 3 步后</b><br />
              点击下方按钮生成二维码
            </div>
          </div>

          <div v-if="hasToken" class="countdown-wrap">
            <div class="countdown-num">{{ countdown }}s</div>
            <div class="countdown-label">
              {{ config.antiForward ? '自动刷新倒计时' : '静态二维码倒计时' }}
            </div>
          </div>
        </div>

        <!-- 防转发提示 -->
        <div v-if="hasToken" class="qr-tip">
          <el-icon v-if="config.antiForward" color="#f59e0b"><Warning /></el-icon>
          <el-icon v-else color="#94a3b8"><InfoFilled /></el-icon>
          <span v-if="config.antiForward">
            防转发已开启 · 二维码每 {{ config.refreshSeconds }}s 刷新 · 转发后他人扫码将显示"已失效"
          </span>
          <span v-else>
            静态二维码 · 截图可转发 · 仅建议现场使用
          </span>
        </div>

        <!-- 操作按钮 -->
        <div class="qr-actions">
          <el-button
            v-if="!hasToken"
            type="primary"
            size="large"
            :loading="generating"
            @click="handleGenerate"
          >
            <el-icon :size="18"><Promotion /></el-icon>
            生成二维码
          </el-button>

          <template v-else>
            <el-button type="primary" plain @click="handleManualRefresh" :disabled="!hasToken">
              <el-icon><Refresh /></el-icon>
              立即刷新
            </el-button>
            <el-button plain @click="handleDownload" :disabled="!hasToken">
              <el-icon><Download /></el-icon>
              下载
            </el-button>
            <el-button type="danger" plain @click="handleInvalidate" :disabled="!hasToken">
              <el-icon><Delete /></el-icon>
              作废
            </el-button>
          </template>
        </div>
      </div>
    </el-card>

    <!-- ============ 底部三栏 ============ -->
    <div class="bottom-row">
      <el-card class="bottom-card" shadow="never">
        <template #header>
          <div class="card-header">
            <span><el-icon><DataAnalysis /></el-icon> 今日统计</span>
            <el-button link type="primary" size="small" @click="refreshStats">
              <el-icon><Refresh /></el-icon>刷新
            </el-button>
          </div>
        </template>
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-num indigo">{{ stats.activeTokenCount }}</div>
            <div class="stat-label">活跃二维码</div>
          </div>
          <div class="stat-item">
            <div class="stat-num green">{{ stats.usedTokenCount }}</div>
            <div class="stat-label">已扫码</div>
          </div>
          <div class="stat-item">
            <div class="stat-num orange">{{ stats.totalReceiveCount }}</div>
            <div class="stat-label">领券总数</div>
          </div>
        </div>
      </el-card>

      <!-- Token 调试（默认收起） -->
      <el-card class="bottom-card debug-card" shadow="never">
        <template #header>
          <div class="card-header">
            <span><el-icon><Cpu /></el-icon> Token 调试</span>
          </div>
        </template>
        <el-collapse>
          <el-collapse-item title="查看 Token 详情（仅开发用）" v-if="hasToken">
            <div class="debug-row"><span>Token：</span>{{ currentToken }}</div>
            <div class="debug-row"><span>过期：</span>{{ currentExpireText }}</div>
            <div class="debug-row"><span>会员端链接：</span>
              <el-input :value="memberUrl" readonly size="small" style="margin-top: 4px" />
            </div>
          </el-collapse-item>
          <div v-else class="debug-empty">暂无 token 信息，生成二维码后此处显示</div>
        </el-collapse>
      </el-card>
    </div>

    <!-- ============ 新建活动弹窗（精简版） ============ -->
    <el-dialog
      v-model="showCreateDialog"
      title="新建活动"
      width="560px"
      :close-on-click-modal="false"
      destroy-on-close
    >
      <el-form :model="activityForm" label-width="100px" ref="activityFormRef" :rules="activityFormRules">
        <el-form-item label="活动名称" prop="name">
          <el-input v-model="activityForm.name" placeholder="如：中秋团圆季扫码领券" maxlength="30" show-word-limit />
        </el-form-item>
        <el-form-item label="领取模式" prop="type">
          <el-radio-group v-model="activityForm.type">
            <el-radio-button value="scan_coupon">扫码领券</el-radio-button>
            <el-radio-button value="member_code">会员码专属</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="适用门店" prop="store">
          <el-select v-model="activityForm.store" style="width: 100%">
            <el-option label="全部门店" value="全部门店" />
            <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
            <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
            <el-option label="洋湖水街-罗森" value="洋湖水街-罗森" />
            <el-option label="天心阁古玩城-茶颜悦色" value="天心阁古玩城-茶颜悦色" />
          </el-select>
        </el-form-item>
        <el-form-item label="活动时间">
          <el-date-picker
            v-model="activityForm.dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="活动介绍">
          <el-input v-model="activityForm.desc" type="textarea" :rows="2" placeholder="选填" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showCreateDialog = false">取消</el-button>
        <el-button type="primary" @click="handleSaveActivity">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox, ElNotification, type FormRules } from 'element-plus'
import {
  Refresh, Qrcode as QrcodeIcon, Warning, InfoFilled, Plus, User, Clock,
  OfficeBuilding, Promotion, Download, Delete, DataAnalysis, Cpu,
} from '@element-plus/icons-vue'
import QRCode from 'qrcode'
import { useAuditStore } from '@/stores/audit'
import { useMockServerStore } from '@/stores/mockServer'

/* ============ 类型 ============ */
interface ActivityItem {
  id: string; name: string; store: string; startDate: string; endDate: string;
  status: string; remaining: number; total: number; type: string;
}
interface CouponItem {
  id: string; name: string; faceValue: number; threshold: number;
  validDays: number; type: string; discount?: number; status: string;
}

/* ============ 从 auditStore 读取已审核通过的活动和券 ============ */
const auditStore = useAuditStore()
const mockSrv = useMockServerStore()
const router = useRouter()

const ACTIVITY_BIZ_TYPES = ['互动活动', '拉新活动', '支付有礼', '会员福利']
const COUPON_BIZ_TYPES = ['优惠券', '批量发券']

function loadActivities() {
  const passed = auditStore.records.filter(
    r => r.status === '审核通过' && ACTIVITY_BIZ_TYPES.includes(r.bizType)
  )
  activities.value = passed.map(r => {
    const p = r.payload || {}
    return {
      id: r.targetId ? String(r.targetId) : r.id,
      name: r.name,
      store: p.store || p.storeName || '全部门店',
      startDate: p.startDate || p.startTime?.slice?.(0, 10) || '',
      endDate: p.endDate || p.endTime?.slice?.(0, 10) || '',
      status: '进行中',
      remaining: -1,
      total: -1,
      type: p.type || 'scan_coupon',
    } as ActivityItem
  })
}

function loadCoupons() {
  const passed = auditStore.records.filter(
    r => r.status === '审核通过' && COUPON_BIZ_TYPES.includes(r.bizType)
  )
  coupons.value = passed.map(r => {
    const p = r.payload || {}
    return {
      id: r.targetId ? String(r.targetId) : r.id,
      name: r.name,
      faceValue: p.faceValue ?? p.discountAmount ?? 0,
      threshold: p.threshold ?? 0,
      validDays: p.validDays ?? 30,
      type: p.type || r.bizType,
      discount: p.discount,
      status: '进行中',
    } as CouponItem
  })
}

function onAuditChanged() {
  loadActivities()
  loadCoupons()
}

/* ============ 状态（合并旧版两套 config + activityForm） ============ */
const activities = ref<ActivityItem[]>([])
const coupons = ref<CouponItem[]>([])

// 第 1 步：活动
const activityId = ref('')
const currentActivity = computed(() => activities.value.find(a => a.id === activityId.value))
const activityType = computed(() => currentActivity.value?.type || config.sourceType)

// 第 2 步：选券
const selectedCouponIds = ref<string[]>([])
const selectedCoupons = computed(() => coupons.value.filter(c => selectedCouponIds.value.includes(c.id)))

// 第 3 步：参数（唯一真源）
const config = reactive({
  sourceType: 'scan_coupon' as 'scan_coupon' | 'member_code',
  storeId: 'all',
  refreshSeconds: 30,
  maxPerPhone: 1,
  antiForward: true,
})

// 活动切换联动
watch(currentActivity, (a) => {
  if (!a) return
  config.sourceType = (a.type as any) || 'scan_coupon'
}, { immediate: true })

// 领取模式切换 -> 会员码时清空选券
watch(() => config.sourceType, (v) => {
  if (v === 'member_code') selectedCouponIds.value = []
})

/* ============ 通过 mockSrv store 调用后端 ============ */
function refreshStats() {
  const s = mockSrv.getStats()
  Object.assign(stats, s)
}
const stats = reactive({ activeTokenCount: 0, usedTokenCount: 0, totalReceiveCount: 0 })

/* ============ 二维码核心 ============ */
const qrcodeCanvas = ref<HTMLCanvasElement>()
const currentToken = ref('')
const currentExpireAt = ref(0)
const memberUrl = ref('')
const generating = ref(false)
const countdown = ref(0)
const hasToken = computed(() => !!currentToken.value)

const currentExpireText = computed(() => {
  if (!currentExpireAt.value) return '-'
  return new Date(currentExpireAt.value).toLocaleTimeString('zh-CN', { hour12: false })
})

async function handleGenerate() {
  if (!activityId.value) { ElMessage.warning('请先在第 1 步选择活动'); return }
  if (config.sourceType === 'scan_coupon' && selectedCouponIds.value.length === 0) {
    ElMessage.warning('请先在第 2 步选择至少 1 张券'); return
  }
  generating.value = true
  try {
    const a = currentActivity.value!
    const resp = mockSrv.generateQRToken({
      activityId: activityId.value,
      couponIds: selectedCouponIds.value,
      couponNames: selectedCoupons.value.map(c => c.name),
      storeId: config.storeId,
      storeName: a.store,
      refreshSeconds: config.refreshSeconds,
      maxPerPhone: config.maxPerPhone,
      sourceType: config.sourceType,
    })
    currentToken.value = resp.token
    currentExpireAt.value = resp.expireAt
    memberUrl.value = `/#/scan-receive?token=${resp.token}`
    countdown.value = config.refreshSeconds
    await renderQR(resp.token)
    ElMessage.success('二维码已生成')
    ElNotification({
      title: '二维码已生成',
      message: '可前往「二维码管理」复用、查看领取统计或手动失效',
      type: 'success',
      duration: 4000,
      showClose: true,
      onClick: () => router.push({ path: '/marketing/qrcode-manage', query: { keyword: resp.token } }),
    })
    refreshStats()
  } catch (e: any) {
    ElMessage.error(e?.message || '生成失败')
  } finally {
    generating.value = false
  }
}

async function renderQR(text: string) {
  await nextTick()
  if (!qrcodeCanvas.value) return
  const ctx = qrcodeCanvas.value.getContext('2d')
  if (!ctx) return
  const dataUrl = await QRCode.toDataURL(text, {
    width: 280, margin: 2,
    color: { dark: '#1e293b', light: '#ffffff' },
  })
  const img = new Image()
  img.onload = () => {
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, 280, 280)
    ctx.drawImage(img, 0, 0, 280, 280)
  }
  img.src = dataUrl
}

/* ============ 倒计时 ============ */
let countdownTimer: number | null = null
function startCountdown() {
  stopCountdown()
  countdownTimer = window.setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) {
      if (config.antiForward && hasToken.value) {
        handleManualRefresh(true)
      } else {
        countdown.value = config.refreshSeconds
      }
    }
  }, 1000)
}
function stopCountdown() {
  if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null }
}

async function handleManualRefresh(silent = false) {
  if (!hasToken.value) return
  try {
    mockSrv.refreshQRToken(currentToken.value)
    countdown.value = config.refreshSeconds
    currentExpireAt.value = Date.now() + config.refreshSeconds * 1000
    if (!silent) ElMessage.success('二维码已刷新')
  } catch {
    await handleGenerate()
  }
}

async function handleInvalidate() {
  if (!hasToken.value) return
  try {
    await ElMessageBox.confirm('确认手动作废当前二维码吗？作废后立刻失效。', '提示', { type: 'warning' })
    mockSrv.invalidateQRToken(currentToken.value)
    ElMessage.success('二维码已作废')
    currentToken.value = ''
    memberUrl.value = ''
    stopCountdown()
    const ctx = qrcodeCanvas.value?.getContext('2d')
    if (ctx) ctx.clearRect(0, 0, 280, 280)
  } catch { /* cancel */ }
}

function handleDownload() {
  if (!qrcodeCanvas.value) return
  const url = qrcodeCanvas.value.toDataURL('image/png')
  const a = document.createElement('a')
  a.href = url
  a.download = `qrcode_${currentToken.value?.slice(-6) || Date.now()}.png`
  a.click()
}

/* ============ 新建活动弹窗（精简版） ============ */
const showCreateDialog = ref(false)
const activityFormRef = ref()
const activityForm = reactive({
  name: '',
  type: 'scan_coupon' as 'scan_coupon' | 'member_code',
  store: '全部门店',
  dateRange: [] as string[],
  desc: '',
})
const activityFormRules: FormRules = {
  name: [{ required: true, message: '请输入活动名称', trigger: 'blur' }],
  type: [{ required: true, message: '请选择领取模式', trigger: 'change' }],
  store: [{ required: true, message: '请选择适用门店', trigger: 'change' }],
}

function handleSaveActivity() {
  activityFormRef.value?.validate(async (valid: boolean) => {
    if (!valid) return
    const start = activityForm.dateRange?.[0] || new Date().toISOString().slice(0, 10)
    const end = activityForm.dateRange?.[1] || new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10)
    // 先在 mockSrv 创建活动（会自动生成 id + status='待审核'）
    const newAct = mockSrv.createActivity({
      name: activityForm.name,
      type: activityForm.type || 'scan_coupon',
      store: activityForm.store || '全部门店',
      couponIds: selectedCouponIds.value,
      couponNames: selectedCoupons.value.map(c => c.name),
      refreshSeconds: config.refreshSeconds,
      maxPerPhone: config.maxPerPhone,
      antiForward: config.antiForward,
    })
    // 再进审核流
    auditStore.submit({
      bizType: activityForm.type === 'member_code' ? '拉新活动' : '互动活动',
      name: activityForm.name,
      applyer: 'admin',
      targetId: newAct.id,
      targetModule: 'QrCodeGenerate',
      payloadData: {
        type: activityForm.type,
        store: activityForm.store,
        startDate: start,
        endDate: end,
      },
    })
    // 演示：自动审核通过（真实流程需审核中心点按钮）
    const latest = auditStore.records.find(r => r.targetId === newAct.id)
    if (latest) auditStore.approve(latest.id, '演示自动通过')

    loadActivities()
    activityId.value = newAct.id
    config.sourceType = (activityForm.type || 'scan_coupon') as any

    showCreateDialog.value = false
    activityForm.name = ''; activityForm.type = 'scan_coupon'; activityForm.store = '全部门店'
    activityForm.dateRange = []; activityForm.desc = ''
    ElMessage.success('活动已创建并同步到审核中心，已自动审核通过')
  })
}

/* ============ 生命周期 ============ */
onMounted(async () => {
  loadActivities()
  loadCoupons()
  refreshStats()
  if (activities.value.length > 0 && !activityId.value) {
    activityId.value = activities.value[0].id
  }
  window.addEventListener('audit:approved', onAuditChanged)
  window.addEventListener('audit:rejected', onAuditChanged)
})
onBeforeUnmount(() => {
  stopCountdown()
  window.removeEventListener('audit:approved', onAuditChanged)
  window.removeEventListener('audit:rejected', onAuditChanged)
})
watch(hasToken, (v) => {
  if (v) startCountdown(); else stopCountdown()
})
</script>

<style scoped lang="scss">
.qrcode-page {
  padding: 16px;
  background: #f1f5f9;
  min-height: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* 步骤卡片 */
.step-card {
  border-radius: 10px !important;
  border: 1px solid #e2e8f0 !important;
}
.step-header {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  color: #1e293b;
  .step-num {
    width: 24px; height: 24px; border-radius: 50%;
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    color: #fff; font-size: 13px; font-weight: 600;
    display: flex; align-items: center; justify-content: center;
  }
  .step-title { font-size: 15px; }
}
.step-body { padding-top: 8px; }

/* 第 1 步 */
.row {
  display: flex;
  gap: 12px;
  align-items: center;
  .label { color: #64748b; font-size: 13px; min-width: 64px; }
}
.activity-summary {
  margin-top: 12px;
  padding: 10px 14px;
  background: #f8fafc;
  border-radius: 6px;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 13px;
  color: #475569;
  .summary-item {
    display: inline-flex; align-items: center; gap: 4px;
    color: #64748b;
  }
  .summary-divider { color: #cbd5e1; }
}

/* 第 2 步 */
.coupon-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  :deep(.el-checkbox) {
    margin-right: 0;
    padding: 0;
  }
}
.coupon-card {
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 10px 14px;
  min-width: 240px;
  transition: all .2s;
  &:hover { border-color: #6366f1; }
  .coupon-name { font-weight: 500; color: #1e293b; margin-bottom: 6px; font-size: 14px; }
  .coupon-meta { display: flex; align-items: center; gap: 8px; }
  .coupon-value { color: #f59e0b; font-weight: 600; font-size: 14px; }
}
.coupon-summary { margin-top: 10px; color: #64748b; font-size: 13px; }

/* 第 3 步 */
.config-form { max-width: 900px; }
.advanced-collapse {
  margin-top: 8px;
  border-top: 1px dashed #e2e8f0;
}

/* 二维码卡片 */
.qr-card {
  border-radius: 10px !important;
  border: 1px solid #e2e8f0 !important;
  padding: 20px;
}
.qr-preview-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}
.qr-canvas-wrap {
  position: relative;
  width: 300px; height: 300px;
  border: 2px dashed #cbd5e1;
  border-radius: 12px;
  display: flex; align-items: center; justify-content: center;
  background: #fff;
}
.qr-canvas { border-radius: 8px; box-shadow: 0 4px 16px rgba(99,102,241,.12); }
.qr-placeholder {
  position: absolute;
  text-align: center; color: #94a3b8;
  .placeholder-text { margin-top: 14px; font-size: 14px; line-height: 1.8; }
}
.countdown-wrap {
  position: absolute;
  bottom: -24px;
  left: 50%; transform: translateX(-50%);
  text-align: center;
  .countdown-num { font-size: 32px; font-weight: 700; color: #6366f1; line-height: 1; }
  .countdown-label { font-size: 12px; color: #64748b; margin-top: 2px; }
}
.qr-tip {
  margin-top: 28px;
  padding: 10px 16px;
  border-radius: 6px;
  background: #fef3c7;
  border: 1px solid #fde68a;
  color: #92400e;
  font-size: 13px;
  display: inline-flex; align-items: center; gap: 8px;
}
.qr-actions {
  margin-top: 4px;
  display: flex; gap: 10px;
}

/* 底部三卡 */
.bottom-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.bottom-card {
  border-radius: 10px !important;
  border: 1px solid #e2e8f0 !important;
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
  font-size: 14px;
  gap: 6px;
}
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.stat-item {
  text-align: center; padding: 14px 0; background: #f8fafc; border-radius: 6px;
  .stat-num { font-size: 26px; font-weight: 700; }
  .stat-label { font-size: 12px; color: #64748b; margin-top: 4px; }
}
.stat-num.indigo { color: #6366f1; }
.stat-num.green { color: #10b981; }
.stat-num.orange { color: #f59e0b; }

.debug-card { :deep(.el-collapse) { border: none; } }
.debug-row { font-size: 12px; color: #475569; margin-bottom: 8px; line-height: 1.6; }
.debug-empty { color: #94a3b8; font-size: 13px; padding: 8px 0; }
</style>
