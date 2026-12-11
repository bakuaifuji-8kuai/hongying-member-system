<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">店铺经营报表</h2>
      <p class="page-subtitle">按商业体 · 店铺 两级维度查看交易金额、交易频次、活跃门店、客单价等核心指标</p>
    </div>

    <!-- 顶部 4 个指标卡 + 环比 -->
    <el-row :gutter="12" class="stat-row">
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-primary">
          <div class="stat-card-content">
            <el-icon :size="22"><Money /></el-icon>
            <div class="stat-text">
              <div class="stat-num">¥{{ fmt(summary.totalAmount) }}</div>
              <div class="stat-label">总交易额</div>
              <div class="mom-badge" :class="momClass(summary.amountMom)">{{ momLabel(summary.amountMom) }}</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-success">
          <div class="stat-card-content">
            <el-icon :size="22"><TrendCharts /></el-icon>
            <div class="stat-text">
              <div class="stat-num">{{ summary.totalTrades?.toLocaleString() }}</div>
              <div class="stat-label">总交易频次</div>
              <div class="mom-badge" :class="momClass(summary.tradesMom)">{{ momLabel(summary.tradesMom) }}</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-info">
          <div class="stat-card-content">
            <el-icon :size="22"><Shop /></el-icon>
            <div class="stat-text">
              <div class="stat-num">{{ summary.activeShopCount }}/{{ summary.shopCount }}</div>
              <div class="stat-label">活跃门店 · {{ summary.activeRate }}%</div>
              <div class="mom-badge" :class="momClass(summary.shopMom)">{{ momLabel(summary.shopMom) }}</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-warning">
          <div class="stat-card-content">
            <el-icon :size="22"><Coin /></el-icon>
            <div class="stat-text">
              <div class="stat-num">¥{{ fmt(summary.avgAmount) }}</div>
              <div class="stat-label">平均客单价</div>
              <div class="mom-badge" :class="momClass(summary.avgMom)">{{ momLabel(summary.avgMom) }}</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 两商业体对比 -->
    <el-row :gutter="12" class="stat-row">
      <el-col :span="12">
        <el-card shadow="never" class="complex-card">
          <template #header><span class="complex-title">🏙️ 洋湖水街中心</span></template>
          <div v-if="summary.complexStats?.[0]" class="complex-body">
            <div class="complex-metric">
              <div class="complex-val">¥{{ fmt(summary.complexStats[0].totalAmount) }}</div>
              <div class="complex-lbl">交易额</div>
              <div class="mom-badge" :class="momClass(summary.complexStats[0].amountMom)">{{ momLabel(summary.complexStats[0].amountMom) }}</div>
            </div>
            <div class="complex-metric">
              <div class="complex-val">{{ summary.complexStats[0].tradeCount }}</div>
              <div class="complex-lbl">交易频次</div>
              <div class="mom-badge" :class="momClass(summary.complexStats[0].tradeCountMom)">{{ momLabel(summary.complexStats[0].tradeCountMom) }}</div>
            </div>
            <div class="complex-metric">
              <div class="complex-val">{{ summary.complexStats[0].shopCount }}店 · {{ summary.complexStats[0].activeRate }}%</div>
              <div class="complex-lbl">活跃率</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card shadow="never" class="complex-card">
          <template #header><span class="complex-title">🏘️ 天心阁古玩城</span></template>
          <div v-if="summary.complexStats?.[1]" class="complex-body">
            <div class="complex-metric">
              <div class="complex-val">¥{{ fmt(summary.complexStats[1].totalAmount) }}</div>
              <div class="complex-lbl">交易额</div>
              <div class="mom-badge" :class="momClass(summary.complexStats[1].amountMom)">{{ momLabel(summary.complexStats[1].amountMom) }}</div>
            </div>
            <div class="complex-metric">
              <div class="complex-val">{{ summary.complexStats[1].tradeCount }}</div>
              <div class="complex-lbl">交易频次</div>
              <div class="mom-badge" :class="momClass(summary.complexStats[1].tradeCountMom)">{{ momLabel(summary.complexStats[1].tradeCountMom) }}</div>
            </div>
            <div class="complex-metric">
              <div class="complex-val">{{ summary.complexStats[1].shopCount }}店 · {{ summary.complexStats[1].activeRate }}%</div>
              <div class="complex-lbl">活跃率</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 筛选条 + 图表 + 表格 -->
    <el-card shadow="never" class="main-card">
      <div class="filter-bar">
        <el-form :inline="true" :model="filter">
          <el-form-item label="商业体">
            <el-select v-model="filter.complexId" style="width:160px" clearable>
              <el-option label="全部" value="ALL" />
              <el-option v-for="c in complexes" :key="c.id" :label="c.name" :value="c.id" />
            </el-select>
          </el-form-item>
          <el-form-item label="时间">
            <el-date-picker v-model="filter.dateRange" type="daterange" range-separator="至" start-placeholder="开始" end-placeholder="结束" value-format="YYYY-MM-DD" style="width:240px" />
          </el-form-item>
          <el-form-item label="店铺">
            <el-input v-model="filter.keyword" placeholder="搜索店铺名" style="width:160px" clearable />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="refresh">查询</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>

      <!-- 图表：上排 趋势+商业体对比，下排 TOP10 -->
      <el-row :gutter="12" class="chart-row">
        <el-col :span="14">
          <div ref="trendRef" class="chart-box"></div>
        </el-col>
        <el-col :span="10">
          <div ref="complexCompareRef" class="chart-box"></div>
        </el-col>
      </el-row>
      <el-row :gutter="12" class="chart-row">
        <el-col :span="24">
          <div class="top-header">
            <span class="top-title">🏆 TOP10 店铺排行</span>
            <el-radio-group v-model="topBy" size="small">
              <el-radio-button value="amount">按交易额</el-radio-button>
              <el-radio-button value="frequency">按交易频次</el-radio-button>
            </el-radio-group>
          </div>
          <div ref="topRef" class="chart-box" style="height:300px"></div>
        </el-col>
      </el-row>

      <!-- 明细表格 -->
      <div class="action-bar">
        <span class="action-title">📋 店铺明细表</span>
        <div>
          <el-button :type="sortBy==='totalAmount'?'primary':''" link @click="switchSort('totalAmount')">按交易额 ↓</el-button>
          <el-button :type="sortBy==='tradeCount'?'primary':''" link @click="switchSort('tradeCount')">按频次 ↓</el-button>
          <el-button type="success" @click="handleExport"><el-icon><Download /></el-icon> 导出 CSV</el-button>
        </div>
      </div>

      <el-table :data="tableData" v-loading="loading" stripe border height="420">
        <el-table-column prop="shopName" label="店铺" min-width="140" show-overflow-tooltip />
        <el-table-column prop="complexName" label="商业体" width="140" />
        <el-table-column prop="floor" label="楼层/位置" width="100" />
        <el-table-column prop="tradeCount" label="交易频次" width="110" sortable />
        <el-table-column prop="totalAmount" label="交易金额" width="130" sortable>
          <template #default="{ row }">
            <span class="money">¥{{ fmt(row.totalAmount) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="avgAmount" label="客单价" width="110">
          <template #default="{ row }">¥{{ fmt(row.avgAmount) }}</template>
        </el-table-column>
      </el-table>
      <div class="pagination-container">
        <el-pagination v-model:current-page="page" v-model:page-size="pageSize" :page-sizes="[10, 20, 50]" :total="tableTotal" layout="total, sizes, prev, pager, next, jumper" background @current-change="fetchList" @size-change="fetchList" />
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted, watch, nextTick } from 'vue'
import * as echarts from 'echarts'
import { ElMessage } from 'element-plus'
import { Money, TrendCharts, Shop, Coin, Download } from '@element-plus/icons-vue'

// ============ 环比 helper ============
function momClass(v: number | null | undefined) {
  if (v === null || v === undefined) return 'mom-neutral'
  if (v > 0) return 'mom-up'
  if (v < 0) return 'mom-down'
  return 'mom-neutral'
}
function momLabel(v: number | null | undefined) {
  if (v === null || v === undefined) return ''
  const sign = v > 0 ? '↑' : v < 0 ? '↓' : '—'
  return `${sign} ${Math.abs(v)}%`
}

// ============ 状态 ============
const loading = ref(false)
const filter = reactive({ complexId: 'ALL', keyword: '', dateRange: [] as string[] })
const topBy = ref<'amount' | 'frequency'>('amount')
const sortBy = ref('totalAmount')
const page = ref(1)
const pageSize = ref(20)
const tableTotal = ref(0)
const tableData = ref<any[]>([])
const complexes = ref<any[]>([])

const summary = reactive<any>({
  totalAmount: 0, totalTrades: 0, shopCount: 0, activeShopCount: 0,
  activeRate: 0, avgAmount: 0,
  amountMom: null, tradesMom: null, shopMom: null, avgMom: null,
  complexStats: [], trend: [],
})

// chart refs
const trendRef = ref<HTMLDivElement>()
const topRef = ref<HTMLDivElement>()
const complexCompareRef = ref<HTMLDivElement>()
let trendChart: echarts.ECharts | null = null
let topChart: echarts.ECharts | null = null
let complexCompareChart: echarts.ECharts | null = null

// API 封装（带统一鉴权头，与 src/utils/api.ts 的 token 口径一致；401 时用演示 token 重试一次）
async function api<T>(path: string, params: Record<string, any> = {}): Promise<T> {
  const qs = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')
  const url = qs ? `/v1/${path}?${qs}` : `/v1/${path}`
  async function doFetch(token: string) {
    return fetch(url, { headers: { Authorization: `Bearer ${token}` } })
  }
  // 优先用已登录 token；若失效（服务重启导致旧签名失效等），回退演示 token 重试
  const stored = localStorage.getItem('lw_admin_token') || ''
  let r = await doFetch(stored || 'mock_admin_token')
  let j = await r.json()
  if (j.code === 401) {
    r = await doFetch('mock_admin_token')
    j = await r.json()
  }
  if (j.code !== 200) throw new Error(j.message)
  return j.data as T
}

function fmt(n: number | string) {
  const num = Number(n) || 0
  return num.toLocaleString('zh-CN', { maximumFractionDigits: 0 })
}

// ============ 数据加载 ============
async function fetchComplexes() {
  complexes.value = await api<any[]>('store/report/complexes')
}

async function fetchSummary() {
  loading.value = true
  try {
    const params: any = { complexId: filter.complexId }
    if (filter.dateRange?.length === 2) {
      params.startDate = filter.dateRange[0]
      params.endDate = filter.dateRange[1]
    }
    const d = await api<any>('store/report/summary', params)
    Object.assign(summary, d)
    await nextTick()
    renderCharts()
  } catch (e: any) {
    ElMessage.error('加载失败：' + e.message)
  } finally {
    loading.value = false
  }
}

async function fetchList() {
  loading.value = true
  try {
    const params: any = {
      complexId: filter.complexId,
      keyword: filter.keyword,
      sortBy: sortBy.value,
      page: page.value,
      pageSize: pageSize.value,
    }
    if (filter.dateRange?.length === 2) {
      params.startDate = filter.dateRange[0]
      params.endDate = filter.dateRange[1]
    }
    const d = await api<any>('store/report/list', params)
    tableData.value = d.list
    tableTotal.value = d.total
  } catch (e: any) {
    ElMessage.error('加载失败：' + e.message)
  } finally {
    loading.value = false
  }
}

async function fetchTop() {
  try {
    const params: any = { by: topBy.value, topN: 10, complexId: filter.complexId }
    const d = await api<any[]>('store/report/top', params)
    await nextTick()
    renderTopChart(d)
  } catch { /* noop */ }
}

// ============ 图表渲染 ============
function renderCharts() {
  // 1. 近 14 天交易趋势（双轴：频次+金额）
  if (trendRef.value) {
    trendChart = trendChart || echarts.init(trendRef.value)
    trendChart.setOption({
      tooltip: { trigger: 'axis' },
      legend: { data: ['交易频次', '交易金额'], bottom: 0 },
      grid: { left: 48, right: 20, top: 30, bottom: 40 },
      xAxis: { type: 'category', data: summary.trend.map((t: any) => t.date), axisLabel: { fontSize: 11 } },
      yAxis: [
        { type: 'value', name: '频次', position: 'left' },
        { type: 'value', name: '金额(¥)', position: 'right' },
      ],
      series: [
        { name: '交易频次', type: 'line', smooth: true, data: summary.trend.map((t: any) => t.tradeCount), areaStyle: { opacity: 0.15 }, itemStyle: { color: '#6366f1' } },
        { name: '交易金额', type: 'bar', yAxisIndex: 1, data: summary.trend.map((t: any) => t.totalAmount), itemStyle: { color: '#8b5cf6', borderRadius: [3, 3, 0, 0] } },
      ],
    }, true)
  }

  // 2. 商业体对比柱状图
  if (complexCompareRef.value) {
    complexCompareChart = complexCompareChart || echarts.init(complexCompareRef.value)
    const cs = summary.complexStats
    complexCompareChart.setOption({
      title: { text: '商业体经营对比', left: 'center', top: 4, textStyle: { fontSize: 14, fontWeight: 500 } },
      tooltip: { trigger: 'axis' },
      legend: { bottom: 0 },
      grid: { left: 60, right: 30, top: 40, bottom: 40 },
      xAxis: { type: 'category', data: cs.map((c: any) => c.complexName), axisLabel: { fontSize: 11 } },
      yAxis: [
        { type: 'value', name: '金额(¥)', nameTextStyle: { fontSize: 11 } },
        { type: 'value', name: '频次', nameTextStyle: { fontSize: 11 } },
      ],
      series: [
        { name: '交易金额', type: 'bar', data: cs.map((c: any) => c.totalAmount), itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: '#6366f1' }, { offset: 1, color: '#8b5cf6' }]), borderRadius: [4, 4, 0, 0] }, barWidth: 48 },
        { name: '交易频次', type: 'line', yAxisIndex: 1, smooth: true, data: cs.map((c: any) => c.tradeCount), itemStyle: { color: '#22c55e' } },
      ],
    }, true)
  }
}

function renderTopChart(list: any[]) {
  if (!topRef.value || !list?.length) return
  topChart = topChart || echarts.init(topRef.value)
  const label = topBy.value === 'amount' ? '交易额(¥)' : '频次'
  topChart.setOption({
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: 160, right: 40, top: 8, bottom: 8 },
    xAxis: { type: 'value', name: label, nameTextStyle: { fontSize: 11 } },
    yAxis: { type: 'category', data: list.map((r: any) => `TOP${r.rank}  ${r.shopName}`), axisLabel: { fontSize: 11 } },
    series: [{
      type: 'bar',
      data: list.map((r: any) => topBy.value === 'amount' ? r.totalAmount : r.tradeCount),
      itemStyle: {
        borderRadius: [0, 4, 4, 0],
        color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
          { offset: 0, color: '#8b5cf6' }, { offset: 1, color: '#6366f1' },
        ]),
      },
      label: { show: true, position: 'right', fontSize: 11, formatter: (p: any) => topBy.value === 'amount' ? '¥' + fmt(p.value) : p.value },
    }],
  }, true)
}

// ============ 交互 ============
async function refresh() {
  page.value = 1
  await Promise.all([fetchSummary(), fetchList(), fetchTop()])
}
function handleReset() {
  filter.complexId = 'ALL'; filter.keyword = ''; filter.dateRange = []
  refresh()
}
function switchSort(key: string) {
  sortBy.value = key
  page.value = 1
  fetchList()
}
function handleExport() {
  const rows = tableData.value.map(r => ({
    '店铺': r.shopName, '商业体': r.complexName, '楼层': r.floor,
    '交易频次': r.tradeCount, '交易金额': r.totalAmount, '客单价': r.avgAmount,
  }))
  const csv = [Object.keys(rows[0] || {}).join(','), ...rows.map(r => Object.values(r).join(','))].join('\n')
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = `店铺经营报表_${Date.now()}.csv`; a.click()
  URL.revokeObjectURL(url)
  ElMessage.success('CSV 已导出')
}
function handleResize() {
  trendChart?.resize(); topChart?.resize(); complexCompareChart?.resize()
}

watch(topBy, () => fetchTop())

onMounted(async () => {
  window.addEventListener('resize', handleResize)
  await fetchComplexes()
  refresh()
})
onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  trendChart?.dispose(); topChart?.dispose(); complexCompareChart?.dispose()
})
</script>

<style scoped>
.page-container { padding: 16px; background: #f5f7fa; min-height: 100%; }
.page-title { font-size: 18px; font-weight: 600; color: #303133; margin: 0 0 4px; }
.page-subtitle { font-size: 12px; color: #909399; margin: 0 0 16px; }
.stat-row { margin-bottom: 12px; }
.stat-card { border-radius: 8px; overflow: hidden; }
.stat-card-content { display: flex; align-items: flex-start; gap: 10px; padding: 14px 16px; }
.stat-text { flex: 1; min-width: 0; }
.stat-num { font-size: 20px; font-weight: 700; color: #303133; white-space: nowrap; }
.stat-label { font-size: 12px; color: #606266; margin-top: 2px; }
.stat-primary   { background: linear-gradient(135deg, #eef2ff, #e0e7ff); }
.stat-success   { background: linear-gradient(135deg, #ecfdf5, #d1fae5); }
.stat-info      { background: linear-gradient(135deg, #eff6ff, #dbeafe); }
.stat-warning   { background: linear-gradient(135deg, #fffbeb, #fef3c7); }
.stat-secondary { background: linear-gradient(135deg, #f0f9ff, #e0f2fe); }

.mom-badge {
  display: inline-block;
  font-size: 11px;
  padding: 1px 8px;
  border-radius: 10px;
  margin-top: 4px;
  font-weight: 500;
}
.mom-up      { background: #dcfce7; color: #16a34a; }
.mom-down    { background: #fee2e2; color: #dc2626; }
.mom-neutral { background: #f1f5f9; color: #94a3b8; }

.complex-card { border-radius: 8px; }
.complex-title { font-size: 14px; font-weight: 600; }
.complex-body { display: flex; gap: 16px; padding: 8px 4px; }
.complex-metric { flex: 1; text-align: center; border-right: 1px dashed #e5e7eb; }
.complex-metric:last-child { border-right: none; }
.complex-val { font-size: 18px; font-weight: 700; color: #303133; }
.complex-lbl { font-size: 12px; color: #909399; margin-top: 2px; }

.filter-bar { padding: 8px 12px 0; background: #fafbfc; border-radius: 6px; margin-bottom: 12px; border: 1px solid #eef0f3; }
.chart-row { margin-bottom: 12px; }
.chart-box { width: 100%; height: 300px; background: #fff; border-radius: 6px; }
.top-header { display: flex; justify-content: space-between; align-items: center; padding: 4px 6px 8px; }
.top-title { font-size: 14px; font-weight: 600; color: #303133; }
.action-bar { display: flex; justify-content: space-between; align-items: center; padding: 12px 0; }
.action-title { font-size: 14px; font-weight: 600; color: #303133; }
.main-card { border-radius: 8px; }
.pagination-container { padding: 16px 0 0; display: flex; justify-content: flex-end; }
.money { color: #f59e0b; font-weight: 600; }
</style>
