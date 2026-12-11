<template>
  <div class="page-container coupon-verify">
    <!-- 顶部核销看板 -->
    <el-row :gutter="12" class="stat-row">
      <el-col :span="5">
        <div class="stat-card">
          <div class="stat-num" style="color:#52c41a">{{ stats.todayVerified }}</div>
          <div class="stat-label">今日已核销</div>
        </div>
      </el-col>
      <el-col :span="5">
        <div class="stat-card">
          <div class="stat-num" style="color:#f56c6c">{{ stats.pending }}</div>
          <div class="stat-label">待核销券（全部）</div>
        </div>
      </el-col>
      <el-col :span="5">
        <div class="stat-card">
          <div class="stat-num" style="color:#6366f1">{{ stats.totalVerified }}</div>
          <div class="stat-label">累计已核销</div>
        </div>
      </el-col>
      <el-col :span="9">
        <div class="stat-card" style="text-align:left">
          <div class="stat-label" style="color:#94a3b8">今日核销员排行</div>
          <div class="op-ranking">
            <template v-if="Object.keys(stats.byOperator).length">
              <span v-for="(cnt, name) in sortedOperatorRanking" :key="name" class="op-chip">
                {{ name }} <b>{{ cnt }}</b> 张
              </span>
            </template>
            <span v-else style="color:#cbd5e1;font-size:13px">今日暂无核销记录</span>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 查券区（三种方式 Tab 切换） -->
    <div class="search-bar">
      <el-tabs v-model="searchMode" class="search-tabs" @tab-change="handleModeChange">
        <el-tab-pane label="① 会员手机号" name="phone">
          <div class="tab-body">
            <el-input
              v-model="phoneInput"
              placeholder="输入会员手机号查券（支持模糊，如 139）"
              clearable style="width: 340px" maxlength="20"
              @keyup.enter="handleSearch"
            >
              <template #prefix><el-icon><Iphone /></el-icon></template>
              <template #append>
                <el-button type="primary" @click="handleSearch">查券</el-button>
              </template>
            </el-input>
            <span class="hint-text">→ 查该会员的全部券（未核销自动排最前）</span>
          </div>
        </el-tab-pane>

        <el-tab-pane label="② 输入核销码" name="verifyCode">
          <div class="tab-body">
            <el-input
              v-model="verifyCodeInput"
              placeholder="输入核销码 VHxxxxxxxx（券出示时显示的编号）"
              clearable style="width: 340px" maxlength="30"
              @keyup.enter="handleSearch"
            >
              <template #prefix><el-icon><Key /></el-icon></template>
              <template #append>
                <el-button type="primary" @click="handleSearch">查券</el-button>
              </template>
            </el-input>
            <span class="hint-text">→ 精确查单张券，输完整核销码最快</span>
          </div>
        </el-tab-pane>

        <el-tab-pane label="③ 扫码识别" name="scan">
          <div class="tab-body">
            <div class="scan-area">
              <div class="scan-placeholder">
                <el-icon size="42" color="#6366f1"><Camera /></el-icon>
                <div style="margin-top:8px;color:#64748b;font-size:13px">
                  点下面按钮启动摄像头，对准会员出示的券码/二维码
                </div>
                <div style="margin-top:4px;color:#94a3b8;font-size:12px">
                  （浏览器需允许摄像头权限，无摄像头可点"手动填"）
                </div>
              </div>
              <div class="scan-btns">
                <el-button type="primary" @click="mockScan('camera')">
                  <el-icon><VideoCamera /></el-icon>启动摄像头扫码
                </el-button>
                <el-button @click="mockScan('file')">
                  <el-icon><Upload /></el-icon>上传券码截图识别
                </el-button>
                <el-button text type="primary" @click="manualInputForScan">
                  手动填核销码 →
                </el-button>
              </div>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>

      <!-- 快速筛选（所有 Tab 共用） -->
      <div class="quick-filter-bar">
        <span class="filter-label">结果筛选：</span>
        <el-radio-group v-model="quickFilter" size="small" @change="handleSearch">
          <el-radio-button label="all">全部</el-radio-button>
          <el-radio-button label="pending">只看可核销</el-radio-button>
          <el-radio-button label="verified">只看已核销</el-radio-button>
        </el-radio-group>
        <el-button size="small" text @click="handleReset">重置</el-button>
      </div>
    </div>

    <!-- 查询结果卡片式列表 -->
    <div v-if="list.length === 0" class="empty-tip">
      <el-empty description="暂无券记录，请输入会员手机号查询" :image-size="120" />
    </div>

    <div v-else class="coupon-cards">
      <div v-for="row in list" :key="row.id" class="coupon-card" :class="cardStatusClass(row)">
        <div class="card-left">
          <div class="card-status-badge" :class="cardStatusClass(row)">
            <el-tag v-if="row.status === '已领取'" type="success" effect="dark" round size="small">🟢 可核销</el-tag>
            <el-tag v-else-if="row.status === '已核销'" type="info" effect="plain" round size="small">✅ 已核销</el-tag>
            <el-tag v-else type="danger" effect="plain" round size="small">⏰ 已过期</el-tag>
          </div>
          <div class="card-coupon-name">{{ row.couponName }}</div>
          <div class="card-activity">活动：{{ row.activityName }}</div>
          <div class="card-store">门店：{{ row.storeName }}</div>
        </div>
        <div class="card-right">
          <div class="card-phone">会员：{{ row.phone }}</div>
          <div class="card-receive-time">领取：{{ row.receiveTime }}</div>
          <template v-if="row.status === '已核销'">
            <div class="card-verify-time">核销：{{ row.verifyTime }}</div>
            <div class="card-verify-by">核销员：{{ row.verifyBy }}</div>
            <div class="card-verify-code">核销码：<b>{{ row.verifyCode }}</b></div>
          </template>
          <el-button
            v-if="row.status === '已领取'"
            type="primary"
            size="large"
            round
            class="verify-btn"
            @click="handleVerify(row)"
          >
            ✅ 确认核销
          </el-button>
          <el-tooltip v-else content="该券不在可核销状态" placement="bottom">
            <el-button size="large" round disabled class="verify-btn">已不可用</el-button>
          </el-tooltip>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, Iphone, Key, Camera, VideoCamera, Upload } from '@element-plus/icons-vue'
import { useMockServerStore } from '@/stores/mockServer'
import type { ReceiveRecord } from '@/stores/mockServer'

const OPERATOR = '管理员'

const mockSrv = useMockServerStore()

// 三种查券方式
const searchMode = ref<'phone' | 'verifyCode' | 'scan'>('phone')
const phoneInput = ref('')
const verifyCodeInput = ref('')

const quickFilter = ref<'all' | 'pending' | 'verified'>('all')
const list = ref<ReceiveRecord[]>([])

const stats = reactive({
  totalVerified: 0, todayVerified: 0, pending: 0, totalReceives: 0,
  byOperator: {} as Record<string, number>,
  byStore: {} as Record<string, number>,
})

const sortedOperatorRanking = computed(() =>
  Object.entries(stats.byOperator).sort((a, b) => b[1] - a[1]).map(([name, cnt]) => ({ name, cnt }))
)

function cardStatusClass(row: ReceiveRecord) {
  if (row.status === '已核销') return 'card-verified'
  if (row.status === '已过期') return 'card-expired'
  return 'card-pending'
}

/** 统一查券入口（按当前 Tab 决定调哪个 mock 接口） */
function handleSearch() {
  let all: ReceiveRecord[] = []

  if (searchMode.value === 'phone') {
    if (!phoneInput.value.trim()) {
      all = mockSrv.getReceives().slice(0, 30)
      ElMessage.info('未输入手机号，展示前 30 条券做演示')
    } else {
      all = mockSrv.getReceivesByPhone(phoneInput.value.trim())
    }
  } else if (searchMode.value === 'verifyCode') {
    if (!verifyCodeInput.value.trim()) {
      all = []
      ElMessage.warning('请输入核销码')
    } else {
      const one = mockSrv.getReceiveByVerifyCode(verifyCodeInput.value.trim())
      all = one ? [one] : []
      if (!one) ElMessage.warning(`没找到核销码：${verifyCodeInput.value}`)
    }
  } else if (searchMode.value === 'scan') {
    // 扫码 Tab 默认展示待核销券列表，等 mockScan 命中后自动替换
    all = mockSrv.getPendingReceives()
  }

  // 结果筛选（三种方式共用）
  switch (quickFilter.value) {
    case 'pending': all = all.filter(r => r.status === '已领取'); break
    case 'verified': all = all.filter(r => r.status === '已核销'); break
  }
  list.value = all
}

function handleModeChange() {
  list.value = []
}

function handleReset() {
  phoneInput.value = ''
  verifyCodeInput.value = ''
  quickFilter.value = 'all'
  handleSearch()
}

/** 模拟摄像头扫码 / 上传截图识别：随机命中一条「已领取」的券，模拟真实扫码结果 */
function mockScan(_source: 'camera' | 'file') {
  const pendings = mockSrv.getPendingReceives()
  if (pendings.length === 0) {
    ElMessage.warning('当前没有可核销的券（seed 里 70% 已核销，可先领券）')
    return
  }
  const picked = pendings[Math.floor(Math.random() * pendings.length)]
  // 如果它有 token，模拟扫到二维码里的 token
  if (picked.token) {
    const byToken = mockSrv.getReceivesByToken(picked.token)
    list.value = byToken
    ElMessage.success({
      message: `✅ 扫码识别成功！命中「${picked.couponName}」`,
      duration: 3500,
    })
  } else {
    list.value = [picked]
    ElMessage.success(`✅ 扫码识别成功（模拟）`)
  }
}

function manualInputForScan() {
  searchMode.value = 'verifyCode'
  ElMessage.info('已切到「输入核销码」Tab，直接填吧')
}

async function handleVerify(row: ReceiveRecord) {
  try {
    await ElMessageBox.confirm(
      `确认核销这张券吗？\n\n券：${row.couponName}\n会员：${row.phone}\n活动：${row.activityName}\n门店：${row.storeName}\n\n核销后无法撤回。`,
      '券核销确认',
      {
        type: 'warning',
        confirmButtonText: '✅ 确认核销',
        cancelButtonText: '取消',
      }
    )
    const result = mockSrv.verifyReceive(row.id, OPERATOR)
    if ('error' in result) {
      ElMessage.error(result.error)
    } else {
      ElMessage.success({
        message: `核销成功！核销码：${result.verifyCode}`,
        duration: 4500,
        showClose: true,
      })
      handleSearch()
      refreshStats()
    }
  } catch { /* 用户取消 */ }
}

function refreshStats() {
  const s = mockSrv.getVerifyStats()
  Object.assign(stats, s)
}

onMounted(() => {
  refreshStats()
  handleSearch()
})
</script>

<style scoped lang="scss">
.coupon-verify { padding: 0; }
.stat-row { margin-bottom: 12px; }
.stat-card {
  background: #fff; border: 1px solid #e2e8f0; border-radius: 8px;
  padding: 14px 18px; text-align: center;
}
.stat-num { font-size: 28px; font-weight: 700; font-family: Inter, monospace; }
.stat-label { color: #94a3b8; font-size: 12px; margin-top: 4px; }
.op-ranking { margin-top: 8px; display: flex; flex-wrap: wrap; gap: 6px; }
.op-chip {
  background: #f1f5f9; padding: 4px 10px; border-radius: 20px;
  font-size: 12px; color: #475569;
  b { color: #6366f1; margin: 0 2px; }
}

.search-bar {
  background: #fff; padding: 12px 20px 16px; border-radius: 8px;
  margin-bottom: 14px; border: 1px solid #f1f5f9;
}
.search-tabs { :deep(.el-tabs__nav-wrap::after) { height: 1px; } }
.tab-body {
  display: flex; align-items: center; gap: 14px; padding: 10px 0 4px; flex-wrap: wrap;
}
.hint-text { color: #94a3b8; font-size: 12px; }

.scan-area { display: flex; align-items: center; gap: 32px; padding: 10px 0 4px; flex-wrap: wrap; }
.scan-placeholder {
  display: flex; flex-direction: column; align-items: center;
  padding: 18px 36px; background: #f8fafc; border-radius: 10px;
  border: 2px dashed #cbd5e1; text-align: center; min-width: 280px;
}
.scan-btns { display: flex; flex-direction: column; gap: 8px; }

.quick-filter-bar {
  display: flex; align-items: center; gap: 10px; margin-top: 14px;
  padding-top: 12px; border-top: 1px dashed #e2e8f0;
}
.filter-label { color: #64748b; font-size: 13px; }

.empty-tip {
  background: #fff; border-radius: 8px; border: 1px solid #f1f5f9;
  padding: 40px 0; text-align: center;
}

.coupon-cards {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;
}
@media (max-width: 1400px) {
  .coupon-cards { grid-template-columns: 1fr; }
}

.coupon-card {
  background: #fff; border: 2px solid #e2e8f0; border-radius: 12px;
  padding: 16px 20px; display: flex; justify-content: space-between; align-items: stretch;
  transition: all 0.2s;

  &.card-pending {
    border-color: #c6f6d5;
    background: linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%);
    &:hover { border-color: #86efac; box-shadow: 0 4px 12px rgba(34,197,94,0.12); }
  }
  &.card-verified {
    border-color: #e2e8f0;
    background: #f8fafc;
    opacity: 0.78;
  }
  &.card-expired {
    border-color: #fecaca;
    background: linear-gradient(135deg, #ffffff 0%, #fef2f2 100%);
  }
}

.card-left { flex: 1; min-width: 0; }
.card-right { text-align: right; display: flex; flex-direction: column; justify-content: center; gap: 6px; min-width: 220px; }

.card-status-badge { margin-bottom: 8px; }
.card-coupon-name {
  font-size: 17px; font-weight: 700; color: #1E293B;
  margin-bottom: 6px;
}
.card-activity { font-size: 13px; color: #64748b; margin-bottom: 4px; }
.card-store { font-size: 13px; color: #64748b; }

.card-phone { font-size: 13px; color: #475569; }
.card-receive-time { font-size: 12px; color: #94a3b8; }
.card-verify-time { font-size: 12px; color: #52c41a; }
.card-verify-by { font-size: 12px; color: #475569; }
.card-verify-code { font-size: 12px; color: #6366f1; }

.verify-btn {
  margin-top: 6px; width: 160px;
}
</style>
