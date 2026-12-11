<template>
  <div class="page-container qrcode-manage">
    <!-- 顶部统计看板 -->
    <el-row :gutter="12" class="stat-row">
      <el-col :span="4">
        <div class="stat-card">
          <div class="stat-num" style="color:#6366f1">{{ stats.total }}</div>
          <div class="stat-label">生成总数</div>
        </div>
      </el-col>
      <el-col :span="4">
        <div class="stat-card">
          <div class="stat-num" style="color:#52c41a">{{ stats.active }}</div>
          <div class="stat-label">🟢 生效中</div>
        </div>
      </el-col>
      <el-col :span="4">
        <div class="stat-card">
          <div class="stat-num" style="color:#e6a23c">{{ stats.expired }}</div>
          <div class="stat-label">🟡 已过期</div>
        </div>
      </el-col>
      <el-col :span="4">
        <div class="stat-card">
          <div class="stat-num" style="color:#f56c6c">{{ stats.invalid }}</div>
          <div class="stat-label">🔴 已失效</div>
        </div>
      </el-col>
      <el-col :span="4">
        <div class="stat-card">
          <div class="stat-num" style="color:#13c2c2">{{ stats.totalReceives }}</div>
          <div class="stat-label">累计领取人次</div>
        </div>
      </el-col>
      <el-col :span="4">
        <div class="stat-card">
          <div class="stat-num" style="color:#722ed1">+{{ stats.todayNew }} / {{ stats.todayReceives }}</div>
          <div class="stat-label">今日 新增 / 领取</div>
        </div>
      </el-col>
    </el-row>

    <!-- 筛选区 + 操作按钮 -->
    <div class="filter-bar">
      <el-form :inline="true" :model="filters" class="filter-form">
        <el-form-item label="关键字">
          <el-input v-model="filters.keyword" placeholder="Token / 活动 / 门店" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="活动">
          <el-select v-model="filters.activityId" placeholder="全部" clearable style="width: 200px">
            <el-option v-for="a in activities" :key="a.id" :label="a.name" :value="a.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="渠道">
          <el-select v-model="filters.sourceType" placeholder="全部" clearable style="width: 140px">
            <el-option label="扫码领券" value="scan_coupon" />
            <el-option label="会员码专属" value="member_code" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filters.status" placeholder="全部" clearable style="width: 140px">
            <el-option label="🟢 生效中" value="active" />
            <el-option label="🟡 已过期" value="expired" />
            <el-option label="🔴 已失效" value="invalid" />
          </el-select>
        </el-form-item>
        <el-form-item label="生成时间">
          <el-date-picker
            v-model="filters.dateRange"
            type="daterange"
            range-separator="~"
            start-placeholder="开始"
            end-placeholder="结束"
            value-format="YYYY-MM-DD"
            style="width: 260px"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作栏 -->
    <div class="action-bar">
      <el-button type="primary" @click="handleCreate">
        <el-icon style="margin-right:4px"><Plus /></el-icon>新建二维码
      </el-button>
      <el-tag type="info" effect="plain">共 {{ list.length }} 条生成记录</el-tag>
    </div>

    <!-- 列表 -->
    <el-table :data="pagedList" border stripe v-loading="loading" style="width: 100%">
      <el-table-column type="index" label="#" width="55" align="center" />
      <el-table-column label="Token" width="170" fixed="left">
        <template #default="{ row }">
          <div style="display:flex;align-items:center;gap:4px">
            <el-tag type="primary" effect="plain" size="small" round>{{ row.token }}</el-tag>
            <el-button link size="small" @click="copyText(row.token)">
              <el-icon><CopyDocument /></el-icon>
            </el-button>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="activityName" label="活动名称" min-width="180" show-overflow-tooltip />
      <el-table-column label="渠道" width="110" align="center">
        <template #default="{ row }">
          <el-tag :type="row.sourceType === 'member_code' ? 'warning' : 'primary'" effect="plain" size="small" round>
            {{ row.sourceType === 'member_code' ? '会员码专属' : '扫码领券' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="storeName" label="所属门店" width="170" show-overflow-tooltip />
      <el-table-column label="券" min-width="200">
        <template #default="{ row }">
          <div style="display:flex;flex-wrap:wrap;gap:3px">
            <el-tag v-for="(n, i) in row.couponNames.slice(0, 3)" :key="i" size="small" effect="plain" type="success">
              {{ n }}
            </el-tag>
            <el-tag v-if="row.couponNames.length > 3" size="small" effect="plain" type="info">
              +{{ row.couponNames.length - 3 }}
            </el-tag>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="参数" width="150" align="center">
        <template #default="{ row }">
          <span style="color:#475569">{{ row.refreshSeconds }}s / {{ row.maxPerPhone }}人</span>
        </template>
      </el-table-column>
      <el-table-column label="状态" width="110" align="center">
        <template #default="{ row }">
          <el-tag :type="tokenStatusType(row)" size="small" effect="dark" round>
            {{ tokenStatusText(row) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="有效期" width="150" align="center">
        <template #default="{ row }">
          <span>{{ formatExpire(row) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="领取人次" width="110" align="center">
        <template #default="{ row }">
          <span style="font-weight:600;color:#13c2c2">{{ getReceiveCount(row.token) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="核销张数" width="110" align="center">
        <template #default="{ row }">
          <span style="font-weight:600;color:#6366f1">{{ Math.floor(getReceiveCount(row.token) * 0.6) }}</span>
          <span style="color:#94a3b8;font-size:11px;margin-left:2px">(mock)</span>
        </template>
      </el-table-column>
      <el-table-column prop="createTime" label="生成时间" width="170" />
      <el-table-column label="操作" width="280" align="center" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" size="small" :disabled="isDead(row)" @click="handleRerender(row)">重新渲染</el-button>
          <el-button link type="primary" size="small" @click="downloadQRCode(row)">
            <el-icon style="margin-right:2px"><Download /></el-icon>下载
          </el-button>
          <el-button link type="success" size="small" @click="handleViewReceives(row)">领取记录</el-button>
          <el-button link type="warning" size="small" :disabled="row.invalidated" @click="handleInvalidate(row)">失效</el-button>
          <el-button link type="danger" size="small" @click="handleDelete(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <div class="pagination-wrap">
      <el-pagination
        background
        layout="total, sizes, prev, pager, next, jumper"
        :total="list.length"
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.pageSize"
        :page-sizes="[10, 20, 50]"
      />
    </div>

    <!-- 重新渲染二维码弹窗 -->
    <el-dialog v-model="qrDialogVisible" :title="'重新渲染二维码 — ' + (currentRow?.token || '')" width="460px" center destroy-on-close>
      <div v-if="currentRow" style="text-align:center">
        <p style="color:#64748b;margin:0 0 12px;font-size:13px">
          活动：<b>{{ currentRow.activityName }}</b> · 门店：{{ currentRow.storeName }}
        </p>
        <div class="qr-canvas-wrap">
          <canvas ref="qrCanvasRef" style="width:220px;height:220px"></canvas>
        </div>
        <p style="color:#94a3b8;font-size:12px;margin-top:10px">
          <span v-if="!currentRow.invalidated && currentRow.expireAt > Date.now()">
            🟢 有效期至 {{ new Date(currentRow.expireAt).toLocaleString() }}
          </span>
          <span v-else-if="currentRow.invalidated" style="color:#f56c6c">🔴 已手动失效</span>
          <span v-else style="color:#e6a23c">🟡 已过期</span>
        </p>
        <div style="margin-top:14px;display:flex;gap:8px;justify-content:center">
          <el-button @click="copyText(memberUrl)">复制链接</el-button>
          <el-button type="primary" @click="downloadQR">下载 PNG</el-button>
          <el-button v-if="!currentRow.invalidated" type="success" @click="renewAndRender">续期 30 秒并刷新</el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, CopyDocument, Download } from '@element-plus/icons-vue'
import QRCode from 'qrcode'
import { useMockServerStore } from '@/stores/mockServer'
import type { QRCodeToken } from '@/stores/mockServer'

const router = useRouter()
const route = useRoute()
const mockSrv = useMockServerStore()

interface ActivityItem { id: string; name: string }

const list = ref<QRCodeToken[]>([])
const activities = ref<ActivityItem[]>([])
const loading = ref(false)
const qrDialogVisible = ref(false)
const qrCanvasRef = ref<HTMLCanvasElement>()
const currentRow = ref<QRCodeToken | null>(null)
const memberUrl = ref('')

const filters = reactive({
  keyword: '',
  activityId: '',
  sourceType: '' as '' | 'scan_coupon' | 'member_code',
  status: '' as '' | 'active' | 'expired' | 'invalid',
  dateRange: [] as string[],
})

const pagination = reactive({ page: 1, pageSize: 20 })

const stats = reactive({
  total: 0, active: 0, expired: 0, invalid: 0,
  totalReceives: 0, todayNew: 0, todayReceives: 0,
  receiveByToken: {} as Record<string, number>,
})

const pagedList = computed(() => {
  const start = (pagination.page - 1) * pagination.pageSize
  return list.value.slice(start, start + pagination.pageSize)
})

function tokenStatusType(row: QRCodeToken): 'success' | 'warning' | 'danger' {
  if (row.invalidated) return 'danger'
  if (row.expireAt <= Date.now()) return 'warning'
  return 'success'
}
function tokenStatusText(row: QRCodeToken): string {
  if (row.invalidated) return '已失效'
  if (row.expireAt <= Date.now()) return '已过期'
  return '生效中'
}
function isDead(row: QRCodeToken): boolean {
  return !!row.invalidated || row.expireAt <= Date.now()
}
function formatExpire(row: QRCodeToken): string {
  if (row.invalidated) return '—'
  const d = new Date(row.expireAt)
  const now = Date.now()
  const diff = d.getTime() - now
  if (diff > 0 && diff < 86400000) {
    const mins = Math.floor(diff / 60000)
    return `${mins} 分钟内过期`
  }
  return d.toLocaleString()
}
function getReceiveCount(token: string): number {
  return stats.receiveByToken[token] || 0
}

async function loadData() {
  loading.value = true
  try {
    const [start, end] = filters.dateRange.length === 2 ? filters.dateRange : ['', '']
    list.value = mockSrv.getTokens({
      keyword: filters.keyword,
      activityId: filters.activityId,
      sourceType: filters.sourceType || undefined,
      status: filters.status || undefined,
      createStart: start,
      createEnd: end,
    })
    const s = mockSrv.getTokenStats()
    Object.assign(stats, s)
  } finally {
    loading.value = false
  }
}

function handleSearch() { pagination.page = 1; loadData() }
function handleReset() {
  filters.keyword = ''; filters.activityId = ''; filters.sourceType = ''
  filters.status = ''; filters.dateRange = []
  handleSearch()
}
function loadActivities() { activities.value = mockSrv.getActivities() }

function handleCreate() { router.push('/marketing/qrcode-generate') }

function copyText(text: string) {
  navigator.clipboard.writeText(text).then(
    () => ElMessage.success('已复制到剪贴板'),
    () => ElMessage.warning('复制失败，请手动选择复制')
  )
}

async function handleRerender(row: QRCodeToken) {
  currentRow.value = row
  memberUrl.value = `/#/scan-receive?token=${row.token}`
  qrDialogVisible.value = true
  await nextTick()
  await renderQR(row.token)
}

async function renewAndRender() {
  if (!currentRow.value) return
  const renewed = mockSrv.refreshQRToken(currentRow.value.token)
  if (!renewed) { ElMessage.error('续期失败'); return }
  currentRow.value = renewed
  ElMessage.success(`已续期 ${renewed.refreshSeconds} 秒`)
  await nextTick()
  await renderQR(renewed.token)
  loadData()
}

/** 纯二维码渲染到指定 canvas（弹窗预览用） */
async function renderQRTextOnly(canvas: HTMLCanvasElement, text: string) {
  await QRCode.toCanvas(canvas, text, {
    width: 220, margin: 2,
    color: { dark: '#1E293B', light: '#FFFFFF' },
  })
}

/** 在一个离屏 canvas 上生成"信息卡 + 二维码"完整图片，返回 dataURL（下载用） */
async function buildQRCardDataURL(row: QRCodeToken, memberUrl: string): Promise<string> {
  const CARD_W = 420
  const CARD_H = 560
  const QR_SIZE = 240
  const FONT_TITLE = 'bold 20px "PingFang SC","Microsoft YaHei",sans-serif'
  const FONT_SUB = '14px "PingFang SC","Microsoft YaHei",sans-serif'
  const FONT_META = '12px "PingFang SC","Microsoft YaHei",sans-serif'

  const canvas = document.createElement('canvas')
  canvas.width = CARD_W
  canvas.height = CARD_H
  const ctx = canvas.getContext('2d')!

  // 背景 + 圆角
  ctx.fillStyle = '#FFFFFF'
  roundRect(ctx, 0, 0, CARD_W, CARD_H, 16)
  ctx.fill()
  ctx.lineWidth = 1
  ctx.strokeStyle = '#E2E8F0'
  ctx.stroke()

  // 顶部装饰条（品牌色渐变）
  const grad = ctx.createLinearGradient(0, 0, CARD_W, 0)
  grad.addColorStop(0, '#6366f1')
  grad.addColorStop(1, '#8b5cf6')
  ctx.fillStyle = grad
  roundRect(ctx, 16, 16, CARD_W - 32, 4, 2)
  ctx.fill()

  // 活动名（粗体大标题）
  ctx.fillStyle = '#1E293B'
  ctx.font = FONT_TITLE
  ctx.textBaseline = 'top'
  ctx.textAlign = 'center'
  const activityName = row.activityName.length > 16 ? row.activityName.slice(0, 15) + '…' : row.activityName
  ctx.fillText(activityName, CARD_W / 2, 36)

  // 门店
  ctx.fillStyle = '#64748B'
  ctx.font = FONT_SUB
  ctx.fillText(`${row.storeName} · ${row.sourceType === 'member_code' ? '会员码专属' : '扫码领券'}`, CARD_W / 2, 68)

  // 券名（多行，最多 2 行，省略号）
  ctx.fillStyle = '#475569'
  ctx.font = FONT_SUB
  const couponText = row.couponNames.slice(0, 2).join(' · ')
  const couponLine = couponText.length > 22 ? couponText.slice(0, 21) + '…' : couponText
  ctx.fillText(couponText ? `券：${couponLine}` : '券信息无', CARD_W / 2, 94)
  if (row.couponNames.length > 2) {
    ctx.fillText(`+${row.couponNames.length - 2} 张`, CARD_W / 2, 114)
  }

  // 分割线
  ctx.strokeStyle = '#F1F5F9'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(40, 142)
  ctx.lineTo(CARD_W - 40, 142)
  ctx.stroke()

  // 二维码 —— 先画到离屏 canvas 再贴过来
  const qrCanvas = document.createElement('canvas')
  qrCanvas.width = QR_SIZE
  qrCanvas.height = QR_SIZE
  await QRCode.toCanvas(qrCanvas, memberUrl, {
    width: QR_SIZE, margin: 0,
    color: { dark: '#1E293B', light: '#FFFFFF' },
  })
  const qrX = (CARD_W - QR_SIZE) / 2
  const qrY = 156
  // 给二维码加一个浅灰背景容器
  ctx.fillStyle = '#F8FAFC'
  roundRect(ctx, qrX - 10, qrY - 10, QR_SIZE + 20, QR_SIZE + 20, 12)
  ctx.fill()
  ctx.drawImage(qrCanvas, qrX, qrY)

  // Token
  ctx.fillStyle = '#6366f1'
  ctx.font = FONT_META
  ctx.textAlign = 'center'
  ctx.fillText(row.token, CARD_W / 2, qrY + QR_SIZE + 16)

  // 底部状态 + 有效期
  let statusText = ''
  let statusColor = '#52c41a'
  if (row.invalidated) { statusText = '🔴 已手动失效'; statusColor = '#f56c6c' }
  else if (row.expireAt <= Date.now()) { statusText = '🟡 已过期'; statusColor = '#e6a23c' }
  else {
    const remain = row.expireAt - Date.now()
    const mins = Math.floor(remain / 60000)
    statusText = mins < 60 ? `🟢 生效中（约 ${mins} 分钟）` : `🟢 生效中`
  }
  ctx.fillStyle = statusColor
  ctx.font = FONT_META
  ctx.fillText(statusText, CARD_W / 2, qrY + QR_SIZE + 40)

  // 底部注释
  ctx.fillStyle = '#94a3b8'
  ctx.font = '11px "PingFang SC","Microsoft YaHei",sans-serif'
  ctx.fillText('长按识别 / 使用微信扫一扫', CARD_W / 2, CARD_H - 24)

  return canvas.toDataURL('image/png')
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}

/** 列表行「下载」按钮 —— 不受 isDead 禁用，所有状态的码都能下载 */
async function downloadQRCode(row: QRCodeToken) {
  try {
    const url = `/#/scan-receive?token=${row.token}`
    const dataURL = await buildQRCardDataURL(row, url)
    const a = document.createElement('a')
    a.download = `二维码_${row.activityName}_${row.storeName}_${row.token}.png`.replace(/[\\/:*?"<>|]/g, '_')
    a.href = dataURL
    a.click()
    ElMessage.success('已下载带信息卡的二维码 PNG')
  } catch (e) {
    console.error('downloadQRCode fail:', e)
    ElMessage.error('下载失败')
  }
}

/** 弹窗预览用：仅渲染纯二维码到 qrCanvasRef */
async function renderQR(text: string) {
  if (!qrCanvasRef.value) return
  try {
    await renderQRTextOnly(qrCanvasRef.value, text)
  } catch (e) { console.error('QR render fail:', e) }
}

/** 弹窗里的「下载 PNG」—— 也用带信息卡版本 */
async function downloadQR() {
  if (!currentRow.value) return
  try {
    const url = `/#/scan-receive?token=${currentRow.value.token}`
    const dataURL = await buildQRCardDataURL(currentRow.value, url)
    const a = document.createElement('a')
    a.download = `二维码_${currentRow.value.activityName}_${currentRow.value.token}.png`
    a.href = dataURL
    a.click()
    ElMessage.success('已下载带信息卡的二维码 PNG')
  } catch (e) {
    console.error('downloadQR fail:', e)
    ElMessage.error('下载失败')
  }
}

function handleViewReceives(row: QRCodeToken) {
  router.push({ path: '/marketing/qrcode-receives', query: { token: row.token } })
}

async function handleInvalidate(row: QRCodeToken) {
  try {
    await ElMessageBox.confirm(
      `确认手动失效二维码 ${row.token} 吗？失效后该码将无法领取，但历史领取记录保留。`,
      '手动失效',
      { type: 'warning', confirmButtonText: '确认失效', cancelButtonText: '取消' }
    )
    const ok = mockSrv.invalidateQRToken(row.token)
    if (ok) { ElMessage.success('已失效'); loadData() }
    else ElMessage.error('失效失败')
  } catch { /* 用户取消 */ }
}

async function handleDelete(row: QRCodeToken) {
  try {
    await ElMessageBox.confirm(
      `确认删除二维码 ${row.token} 吗？删除后不可恢复（历史领取记录不受影响）。`,
      '删除',
      { type: 'error', confirmButtonText: '确认删除', cancelButtonText: '取消' }
    )
    const ok = mockSrv.deleteToken(row.token)
    if (ok) { ElMessage.success('已删除'); loadData() }
    else ElMessage.error('删除失败')
  } catch { /* 用户取消 */ }
}

// 支持从 QrcodeGenerate 生成后带 ?keyword=QRxxx 跳过来自动定位
function applyRouteQuery() {
  const q = route.query as any
  if (q.keyword) filters.keyword = String(q.keyword)
}

onMounted(() => {
  loadActivities()
  applyRouteQuery()
  loadData()
})
</script>

<style scoped lang="scss">
.qrcode-manage { padding: 0; }
.stat-row { margin-bottom: 12px; }
.stat-card {
  background: #fff; border: 1px solid #e2e8f0; border-radius: 8px;
  padding: 14px 18px; text-align: center;
}
.stat-num { font-size: 26px; font-weight: 700; font-family: Inter, monospace; }
.stat-label { color: #94a3b8; font-size: 12px; margin-top: 4px; }

.filter-bar {
  background: #fff; padding: 14px 20px; border-radius: 8px;
  margin-bottom: 12px; border: 1px solid #f1f5f9;
}
.filter-form { margin: 0; }

.action-bar {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 10px; padding: 0 4px;
}

.pagination-wrap {
  display: flex; justify-content: flex-end; margin-top: 14px; padding: 0 4px;
}

.qr-canvas-wrap {
  display: inline-flex; justify-content: center; align-items: center;
  background: #f8fafc; border-radius: 10px; padding: 10px;
}
</style>
