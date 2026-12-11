<template>
  <div class="page-container member-code">
    <!-- 左侧：输入手机号 + 展示专属码 -->
    <div class="left-panel">
      <el-card>
        <template #header>
          <div class="card-header">
            <span>会员专属码生成</span>
            <el-tag type="warning" effect="dark" round>会员码专属制</el-tag>
          </div>
        </template>
        <el-form :inline="true">
          <el-form-item label="会员手机号">
            <el-input
              v-model="phoneInput"
              placeholder="输入会员手机号，查询或生成专属码"
              style="width: 240px"
              @keyup.enter="handleQuery"
            />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleQuery" :loading="querying">查询 / 生成</el-button>
          </el-form-item>
        </el-form>

        <!-- 历史查询 -->
        <div v-if="phoneHistory.length" class="history-bar">
          <span class="history-label">历史查询：</span>
          <el-tag
            v-for="p in phoneHistory"
            :key="p"
            class="history-tag"
            round
            effect="plain"
            @click="phoneInput = p; handleQuery()"
          >{{ p }}</el-tag>
          <el-button link type="danger" size="small" @click="clearHistory">清除</el-button>
        </div>

        <div v-if="currentCode" class="code-display">
          <canvas ref="codeCanvas" width="260" height="260" class="code-canvas"></canvas>
          <div class="code-info">
            <div class="code-label">会员专属码</div>
            <div class="code-value">{{ currentCode.memberCode }}</div>
            <div class="code-phone">手机号：{{ currentCode.phone }}</div>
            <el-alert
              type="warning"
              :closable="false"
              show-icon
              title="专属制归属规则"
              description="此码被他人扫描领券时，券归属到该会员名下，推荐人得奖励"
              style="margin-top: 12px"
            />
            <div class="code-actions">
              <el-button plain @click="handleDownload">下载二维码</el-button>
              <el-button plain @click="handleCopyLink">复制链接</el-button>
            </div>
          </div>
        </div>
        <div v-else class="code-placeholder">
          <el-icon :size="60" color="#cbd5e1"><Qrcode /></el-icon>
          <div>输入手机号即可查询或生成专属二维码</div>
        </div>
      </el-card>
    </div>

    <!-- 右侧：该会员码的领取记录 -->
    <div class="right-panel">
      <el-card>
        <template #header>
          <div class="card-header">
            <span>通过此码领取的记录</span>
            <el-button link type="primary" size="small" @click="handleRefresh" :disabled="!currentCode">
              <el-icon><Refresh /></el-icon>
              刷新
            </el-button>
          </div>
        </template>
        <el-table :data="memberReceives" border stripe v-loading="recLoading" max-height="460">
          <el-table-column type="index" label="#" width="60" align="center" />
          <el-table-column prop="actualReceiverPhone" label="实际扫码手机号" width="140">
            <template #default="{ row }">
              <span>{{ row.actualReceiverPhone || row.phone }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="couponName" label="领取的券" min-width="160" />
          <el-table-column prop="sourceType" label="归属方式" width="120" align="center">
            <template #default="{ row }">
              <el-tag :type="row.sourceType === 'member_code' ? 'warning' : 'primary'" size="small" round>
                {{ row.sourceType === 'member_code' ? '推荐奖励' : '直接领取' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="receiveAt" label="领取时间" width="170" />
        </el-table>
        <div v-if="memberReceives.length === 0 && !recLoading" class="empty-tip">
          {{ currentCode ? '暂无通过此码领取的记录' : '请先查询一个会员' }}
        </div>
      </el-card>

      <!-- 使用说明 -->
      <el-card class="guide-card" shadow="never">
        <template #header><span>使用说明</span></template>
        <div class="guide-content">
          <p><b>1. 生成会员专属码：</b>输入会员手机号 → 系统生成永久专属码（如 MC_13900001234）</p>
          <p><b>2. 展示给会员：</b>让会员在小程序"我的 → 我的专属码"页面自行查看和分享</p>
          <p><b>3. 推荐人奖励模式：</b>朋友扫此码领券时，券归属到推荐人名下，实现老带新激励</p>
          <p><b>4. 防转发：</b>专属码是静态永久码，不存在过期问题。运营上配合话术提示</p>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { Qrcode as QrcodeIcon, Refresh } from '@element-plus/icons-vue'
import QRCode from 'qrcode'
import { useMockServerStore } from '@/stores/mockServer'

const mockSrv = useMockServerStore()

interface MemberCode { memberCode: string; phone: string; memberUrl: string }
interface ReceiveItem {
  id: string; phone: string; actualReceiverPhone?: string; token: string;
  activityId: string; couponId: string; couponName: string; sourceType: string;
  referrerPhone?: string; receiveAt: string; status: string;
}

const phoneInput = ref('')
const currentCode = ref<MemberCode | null>(null)
const querying = ref(false)
const memberReceives = ref<ReceiveItem[]>([])
const recLoading = ref(false)
const codeCanvas = ref<HTMLCanvasElement>()

const HISTORY_KEY = 'member_code_history'
const phoneHistory = ref<string[]>([])

function loadHistory() {
  try { phoneHistory.value = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]') } catch { phoneHistory.value = [] }
}
function saveHistory(phone: string) {
  const list = phoneHistory.value.filter(p => p !== phone)
  list.unshift(phone)
  phoneHistory.value = list.slice(0, 5)
  localStorage.setItem(HISTORY_KEY, JSON.stringify(phoneHistory.value))
}
function clearHistory() {
  phoneHistory.value = []
  localStorage.removeItem(HISTORY_KEY)
}

onMounted(loadHistory)

async function handleQuery() {
  if (!phoneInput.value) { ElMessage.warning('请输入手机号'); return }
  querying.value = true
  try {
    currentCode.value = mockSrv.getMemberCode(phoneInput.value)
    saveHistory(phoneInput.value)
    // 渲染 canvas
    await nextTick()
    if (codeCanvas.value) {
      const ctx = codeCanvas.value.getContext('2d')!
      const url = await QRCode.toDataURL(currentCode.value.memberCode, {
        width: 260, margin: 2,
        color: { dark: '#1e293b', light: '#ffffff' },
      })
      const img = new Image()
      img.onload = () => {
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 260, 260)
        ctx.drawImage(img, 0, 0, 260, 260)
      }
      img.src = url
    }
    loadMemberReceives()
    ElMessage.success('查询成功')
  } catch (e: any) {
    ElMessage.error(e?.message || '查询失败')
  } finally { querying.value = false }
}

function loadMemberReceives() {
  if (!currentCode.value) return
  recLoading.value = true
  try {
    memberReceives.value = mockSrv.getMemberReceives(currentCode.value.phone)
  } finally { recLoading.value = false }
}

async function handleDownload() {
  if (!codeCanvas.value) return
  const a = document.createElement('a')
  a.href = codeCanvas.value.toDataURL('image/png')
  a.download = `member_code_${currentCode.value?.memberCode}.png`
  a.click()
}

async function handleCopyLink() {
  if (!currentCode.value) return
  try {
    await navigator.clipboard.writeText(currentCode.value.memberUrl)
    ElMessage.success('链接已复制到剪贴板')
  } catch {
    ElMessage.info('请手动复制：' + currentCode.value.memberUrl)
  }
}

function handleRefresh() { loadMemberReceives() }
</script>

<style scoped lang="scss">
.member-code { padding: 0; background: #f1f5f9; }
.card-header { display: flex; justify-content: space-between; align-items: center; font-weight: 600; }
.left-panel { margin-bottom: 12px; }
.right-panel { display: flex; flex-direction: column; gap: 12px; }
.code-display {
  display: flex;
  gap: 24px;
  padding-top: 16px;
  align-items: flex-start;
}
.code-canvas {
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(245,158,11,.15);
}
.code-info { flex: 1; }
.code-label { color: #64748b; font-size: 13px; margin-bottom: 4px; }
.code-value { font-size: 20px; font-weight: 700; font-family: 'SF Mono', Consolas, monospace; color: #6366f1; letter-spacing: 2px; }
.code-phone { color: #475569; margin-top: 4px; }
.code-actions { display: flex; gap: 8px; margin-top: 14px; }
.code-placeholder { padding: 40px; text-align: center; color: #94a3b8; }
.empty-tip { padding: 30px; text-align: center; color: #94a3b8; }
.guide-card .guide-content { color: #475569; font-size: 13px; line-height: 1.8; }
.guide-card .guide-content p { margin-bottom: 6px; }
.history-bar {
  display: flex; align-items: center; flex-wrap: wrap; gap: 8px;
  padding: 8px 0 4px; border-top: 1px dashed #e2e8f0; margin-top: 4px;
}
.history-label { color: #64748b; font-size: 13px; }
.history-tag { cursor: pointer; user-select: none; }
</style>
