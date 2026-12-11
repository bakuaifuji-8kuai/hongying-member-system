<template>
  <div class="page-container">
    <!-- 顶部筛选 -->
    <div class="filter-bar">
      <el-form :inline="true">
        <el-form-item label="商业体">
          <el-select v-model="commercialFilter" placeholder="全部商业体" clearable style="width: 200px">
            <el-option v-for="c in orgStore.commercialList" :key="c.fullId" :label="c.name" :value="c.fullId" />
          </el-select>
        </el-form-item>
        <el-form-item label="日期">
          <el-date-picker
            v-model="dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
            style="width: 240px"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary">查询</el-button>
          <el-button>重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 统计卡片 -->
    <el-row :gutter="16" class="stat-row">
      <el-col :span="3" v-for="card in allStatCards" :key="card.title">
        <div class="stat-card" :class="{ clickable: !!card.clickable }" @click="card.clickable && handleStatClick(card)">
          <div>
            <div class="stat-label">{{ card.title }}</div>
            <el-tooltip v-if="card.clickable" :content="card.clickable.tooltip" placement="top" :show-after="300">
              <div class="stat-value clickable-value" :style="{ color: card.color }">{{ card.value }}</div>
            </el-tooltip>
            <div v-else class="stat-value" :style="{ color: card.color }">{{ card.value }}</div>
            <div class="stat-trend">
              <span :class="card.trend > 0 ? 'trend-up' : 'trend-down'">
                {{ card.trend > 0 ? '↑' : '↓' }} {{ Math.abs(card.trend) }}%
              </span>
              <span class="trend-label">较昨日</span>
            </div>
          </div>
          <el-icon class="stat-icon" :style="{ color: card.color }">
            <component :is="card.icon" />
          </el-icon>
          <div v-if="card.clickable" class="stat-click-hint" title="点击跳转">
            <el-icon size="12"><Promotion /></el-icon>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 跨商业体运营对比 -->
    <el-row :gutter="16" class="overview-row" style="margin-bottom: 16px">
      <el-col :span="12">
        <div class="overview-card">
          <div class="chart-header">
            <span class="chart-title">跨商业体运营对比</span>
            <span class="chart-subtitle">数据来源：会员注册来源 + 积分流水 mock</span>
          </div>
          <el-table :data="commercialStats" border stripe size="small" style="width: 100%">
            <el-table-column prop="commercialName" label="商业体" width="140">
              <template #default="{ row }">
                <el-tag type="primary" effect="plain">{{ row.commercialName }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="memberCount" label="会员数" width="100" align="center">
              <template #default="{ row }">{{ row.memberCount }} 人</template>
            </el-table-column>
            <el-table-column prop="pointsIssued" label="积分发放" width="120" align="center">
              <template #default="{ row }" style="color:#67C23A;font-weight:600">+{{ row.pointsIssued.toLocaleString() }}</template>
            </el-table-column>
            <el-table-column prop="pointsConsumed" label="积分消耗" width="120" align="center">
              <template #default="{ row }" style="color:#F56C6C;font-weight:600">-{{ row.pointsConsumed.toLocaleString() }}</template>
            </el-table-column>
            <el-table-column prop="netPoints" label="净增减" width="120" align="center">
              <template #default="{ row }">
                <span :style="{ color: row.netPoints >= 0 ? '#67C23A' : '#F56C6C', fontWeight: 600 }">
                  {{ row.netPoints >= 0 ? '+' : '' }}{{ row.netPoints.toLocaleString() }}
                </span>
              </template>
            </el-table-column>
            <el-table-column prop="activityCount" label="关联活动" width="100" align="center">
              <template #default="{ row }">{{ row.activityCount }}</template>
            </el-table-column>
          </el-table>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="overview-card">
          <div class="chart-header">
            <span class="chart-title">各商业体会员数排名</span>
            <span class="chart-subtitle">可配合左侧「商业体」筛选器查看单商业体详情</span>
          </div>
          <div ref="commercialBarChartRef" style="height: 260px"></div>
        </div>
      </el-col>
    </el-row>

    <!-- 活动&优惠券概览 -->
    <el-row :gutter="16" class="overview-row">
      <el-col :span="14">
        <div class="overview-card">
          <div class="chart-header">
            <span class="chart-title">本月活动列表</span>
            <el-button link type="primary" size="small">查看全部</el-button>
          </div>
          <div class="activity-list">
            <div v-for="act in activityList" :key="act.id" class="activity-item">
              <div class="activity-info">
                <div class="activity-name">{{ act.name }}</div>
                <div class="activity-meta">
                  <span>{{ act.date }}</span>
                  <span class="dot" />
                  <span>{{ act.participants }}人参与</span>
                </div>
              </div>
              <el-tag :type="act.statusType" size="small" effect="light">{{ act.status }}</el-tag>
            </div>
          </div>
        </div>
      </el-col>
      <el-col :span="10">
        <div class="overview-card">
          <div class="chart-header">
            <span class="chart-title">优惠券数据</span>
          </div>
          <div class="coupon-stats">
            <div class="coupon-stat-item">
              <div class="coupon-stat-value" style="color: #1890ff">{{ couponStats.totalIssued }}</div>
              <div class="coupon-stat-label">总发放</div>
            </div>
            <div class="coupon-stat-item">
              <div class="coupon-stat-value" style="color: #52c41a">{{ couponStats.totalRedeemed }}</div>
              <div class="coupon-stat-label">总核销</div>
            </div>
            <div class="coupon-stat-item">
              <div class="coupon-stat-value" style="color: #722ed1">{{ couponStats.redeemRate }}</div>
              <div class="coupon-stat-label">核销率</div>
            </div>
            <div class="coupon-stat-item">
              <div class="coupon-stat-value" style="color: #faad14">{{ couponStats.expiringSoon }}</div>
              <div class="coupon-stat-label">即将过期</div>
            </div>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 图表区 -->
    <el-row :gutter="16" class="chart-row">
      <el-col :span="16">
        <div class="chart-card">
          <div class="chart-header">
            <span class="chart-title">会员增长趋势</span>
            <el-radio-group v-model="trendType" size="small">
              <el-radio-button label="week">近7天</el-radio-button>
              <el-radio-button label="month">近30天</el-radio-button>
            </el-radio-group>
          </div>
          <div ref="trendChartRef" class="chart-box"></div>
        </div>
      </el-col>
      <el-col :span="8">
        <div class="chart-card">
          <div class="chart-header">
            <span class="chart-title">会员等级分布</span>
          </div>
          <div ref="levelChartRef" class="chart-box"></div>
        </div>
      </el-col>
    </el-row>

    <!-- 底部统计 -->
    <el-row :gutter="16" class="chart-row">
      <el-col :span="12">
        <div class="chart-card">
          <div class="chart-header">
            <span class="chart-title">积分收支概览</span>
          </div>
          <div ref="pointChartRef" class="chart-box"></div>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="chart-card">
          <div class="chart-header">
            <span class="chart-title">会员活跃度</span>
          </div>
          <div ref="activeChartRef" class="chart-box"></div>
        </div>
      </el-col>
    </el-row>

    <!-- 优惠券图表 -->
    <el-row :gutter="16" class="chart-row">
      <el-col :span="12">
        <div class="chart-card">
          <div class="chart-header">
            <span class="chart-title">优惠券发放统计</span>
          </div>
          <div ref="couponIssueChartRef" class="chart-box"></div>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="chart-card">
          <div class="chart-header">
            <span class="chart-title">优惠券核销统计</span>
          </div>
          <div ref="couponRedeemChartRef" class="chart-box"></div>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick, watch, computed } from 'vue'
import * as echarts from 'echarts'
import { useRouter } from 'vue-router'
import { useQueryFilter } from '@/stores/queryFilter'
import { useOrgStore } from '@/stores/org'
import { ElMessage } from 'element-plus'
import { Promotion } from '@element-plus/icons-vue'

const router = useRouter()
const queryFilter = useQueryFilter()
const orgStore = useOrgStore()

const commercialFilter = ref('')
const dateRange = ref([])
const trendType = ref('week')

// 计算本月起止日期（YYYY-MM-DD）
function getThisMonthRange(): [string, string] {
  const now = new Date()
  const start = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0)
  const endStr = `${end.getFullYear()}-${String(end.getMonth() + 1).padStart(2, '0')}-${String(end.getDate()).padStart(2, '0')}`
  return [start, endStr]
}

interface StatCard {
  title: string
  value: string
  trend: number
  color: string
  icon: string
  /** 可点击跳转配置，缺失则不可点击 */
  clickable?: {
    path: string
    query: Record<string, string>
    filters?: Record<string, any>
    tooltip: string
  }
}

const LS_MEMBERS = 'lw_mock_members'

/** 从 localStorage 读会员 mock 数据，算各商业体会员占比 */
function getCommercialWeights(): Record<string, number> {
  const raw = localStorage.getItem(LS_MEMBERS)
  const members: any[] = raw ? JSON.parse(raw) : []
  if (!members.length) return {}
  const counts: Record<string, number> = {}
  let withCommercial = 0
  members.forEach((m: any) => {
    if (m.commercialId) {
      counts[m.commercialId] = (counts[m.commercialId] || 0) + 1
      withCommercial++
    }
  })
  const result: Record<string, number> = {}
  Object.keys(counts).forEach(k => { result[k] = counts[k] / withCommercial })
  return result
}

/** 按商业体过滤后的 statCards */
const statCards = computed<StatCard[]>(() => {
  const weights = getCommercialWeights()
  const scale = commercialFilter.value ? (weights[commercialFilter.value] || 0) : 1
  const fmt = (n: number) => scale === 1 ? n.toLocaleString() : Math.round(n * scale).toLocaleString()
  const fmtMoney = (n: number) => scale === 1 ? `¥${n.toLocaleString()}` : `¥${Math.round(n * scale).toLocaleString()}`
  const mkClick = (base: StatCard['clickable']): StatCard['clickable'] | undefined => {
    if (!base) return undefined
    const extra = commercialFilter.value ? { commercialId: commercialFilter.value } : {}
    return {
      ...base,
      query: { ...base.query, ...extra },
      filters: { ...(base.filters || {}), ...extra },
    }
  }
  const base: StatCard[] = [
    { title: '会员总数', value: fmt(128456), trend: 2.3, color: '#1890ff', icon: 'User' },
    {
      title: '今日新增',
      value: fmt(326),
      trend: 5.6,
      color: '#52c41a',
      icon: 'UserFilled',
      clickable: mkClick({ path: '/customer/list', query: { registerScope: 'today' }, filters: { registerScope: 'today' }, tooltip: '点击查看今日新增会员' }),
    },
    { title: '积分发放', value: fmt(458920), trend: -1.2, color: '#faad14', icon: 'Gold' },
    { title: '积分消耗', value: fmt(235610), trend: 3.8, color: '#f5222d', icon: 'Coin' },
    { title: '本月活动数', value: fmt(38), trend: 12.5, color: '#722ed1', icon: 'Star' },
    {
      title: '参与人次',
      value: fmt(45280),
      trend: 8.2,
      color: '#13c2c2',
      icon: 'User',
      clickable: mkClick({ path: '/customer/list', query: { activeTag: 'active' }, filters: { activeTag: 'active' }, tooltip: '点击查看活跃会员' }),
    },
    { title: '在营业店铺数量', value: fmt(25), trend: 0, color: '#6366f1', icon: 'Shop' },
    { title: '有交易店铺数量', value: fmt(16), trend: 4.1, color: '#8b5cf6', icon: 'ShoppingCart' },
  ]
  return base
})

/** 待审核卡片 */
const pendingAuditCard = computed<StatCard>(() => {
  const base = {
    path: '/audit/center',
    query: { tab: '待审核' } as Record<string, string>,
    filters: { tab: '待审核' } as Record<string, any>,
  }
  if (commercialFilter.value) {
    base.query.commercialId = commercialFilter.value
    base.filters.commercialId = commercialFilter.value
  }
  return {
    title: '待审核', value: '5', trend: 0, color: '#eb2f96', icon: 'DocumentChecked',
    clickable: { ...base, tooltip: '点击跳转审核中心-待审核 tab' },
  }
})

/** 本月新增会员卡片 */
const thisMonthNewMemberCard = computed<StatCard>(() => {
  const [start, end] = getThisMonthRange()
  const weights = getCommercialWeights()
  const scale = commercialFilter.value ? (weights[commercialFilter.value] || 0) : 1
  const base = {
    path: '/customer/list',
    query: { registerStart: start, registerEnd: end } as Record<string, string>,
    filters: { registerStart: start, registerEnd: end } as Record<string, any>,
  }
  if (commercialFilter.value) {
    base.query.commercialId = commercialFilter.value
    base.filters.commercialId = commercialFilter.value
  }
  return {
    title: '本月新增会员',
    value: scale === 1 ? '128' : String(Math.round(128 * scale)),
    trend: 12.4, color: '#52c41a', icon: 'UserFilled',
    clickable: { ...base, tooltip: '点击查看本月新增会员' },
  }
})

/** 本月消费卡片 */
const thisMonthConsumeCard = computed<StatCard>(() => {
  const [start, end] = getThisMonthRange()
  const weights = getCommercialWeights()
  const scale = commercialFilter.value ? (weights[commercialFilter.value] || 0) : 1
  const base = {
    path: '/order/sales',
    query: { createStart: start, createEnd: end, status: '已付款' } as Record<string, string>,
    filters: { createStart: start, createEnd: end, status: '已付款' } as Record<string, any>,
  }
  if (commercialFilter.value) {
    base.query.commercialId = commercialFilter.value
    base.filters.commercialId = commercialFilter.value
  }
  return {
    title: '本月消费',
    value: scale === 1 ? '¥128,560' : `¥${Math.round(128560 * scale).toLocaleString()}`,
    trend: 8.9, color: '#f5222d', icon: 'Money',
    clickable: { ...base, tooltip: '点击查看本月已支付订单' },
  }
})

/** 活跃会员卡片 */
const activeMemberCard = computed<StatCard>(() => {
  const weights = getCommercialWeights()
  const scale = commercialFilter.value ? (weights[commercialFilter.value] || 0) : 1
  const base = {
    path: '/customer/list',
    query: { activeTag: 'active' } as Record<string, string>,
    filters: { activeTag: 'active' } as Record<string, any>,
  }
  if (commercialFilter.value) {
    base.query.commercialId = commercialFilter.value
    base.filters.commercialId = commercialFilter.value
  }
  return {
    title: '活跃会员',
    value: scale === 1 ? '8,642' : Math.round(8642 * scale).toLocaleString(),
    trend: 5.1, color: '#13c2c2', icon: 'User',
    clickable: { ...base, tooltip: '点击查看活跃会员' },
  }
})

/** 合并后的完整指标列表（含任务要求的补充卡片） */
const allStatCards = computed<StatCard[]>(() => [
  ...statCards.value.slice(0, 4),
  pendingAuditCard.value,
  thisMonthNewMemberCard.value,
  thisMonthConsumeCard.value,
  activeMemberCard.value,
  ...statCards.value.slice(4),
])

/** 跨商业体运营对比 — 从 localStorage 会员 mock 精确统计 + 积分数据按占比缩放 */
const commercialStats = computed(() => {
  const raw = localStorage.getItem(LS_MEMBERS)
  const members: any[] = raw ? JSON.parse(raw) : []
  const counts: Record<string, number> = {}
  members.forEach((m: any) => {
    const cid = m.commercialId
    if (!cid) return
    counts[cid] = (counts[cid] || 0) + 1
  })
  const totalWith = Object.values(counts).reduce((a, b) => a + b, 0) || 1
  // 硬编码积分基数（与 statCards 一致）
  const BASE_ISSUED = 458920
  const BASE_CONSUMED = 235610
  // 硬编码活动数基数（按商业体分配）
  const ACTIVITY_ALLOC: Record<string, number> = { 'org-kaide': 22, 'org-bixiang': 12 }

  const rows = orgStore.commercialList.map(c => {
    const mc = counts[c.fullId] || 0
    const ratio = mc / totalWith
    const issued = Math.round(BASE_ISSUED * ratio)
    const consumed = Math.round(BASE_CONSUMED * ratio)
    return {
      commercialId: c.fullId,
      commercialName: c.name,
      memberCount: mc,
      pointsIssued: issued,
      pointsConsumed: consumed,
      netPoints: issued - consumed,
      activityCount: ACTIVITY_ALLOC[c.fullId] || 2,
    }
  })
  // 没有 commercialId 的会员归为"未关联"
  const orphanCount = members.filter((m: any) => !m.commercialId).length
  if (orphanCount > 0) {
    rows.push({
      commercialId: '',
      commercialName: '未关联/其他',
      memberCount: orphanCount,
      pointsIssued: 0,
      pointsConsumed: 0,
      netPoints: 0,
      activityCount: 0,
    })
  }
  return rows.sort((a, b) => b.memberCount - a.memberCount)
})

/** 跨商业体会员数柱状图 */
const commercialBarChartRef = ref<HTMLElement>()
let commercialBarChart: echarts.ECharts
function initCommercialBarChart() {
  if (!commercialBarChartRef.value) return
  commercialBarChart = echarts.init(commercialBarChartRef.value)
  const data = commercialStats.value.map(r => ({ name: r.commercialName, value: r.memberCount }))
  commercialBarChart.setOption({
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: 40, right: 20, top: 20, bottom: 60 },
    xAxis: { type: 'category', data: data.map(d => d.name), axisLabel: { rotate: 20 } },
    yAxis: { type: 'value', name: '会员数' },
    series: [{
      type: 'bar',
      data: data.map(d => d.value),
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#6366f1' },
          { offset: 1, color: '#8b5cf6' },
        ]),
        borderRadius: [6, 6, 0, 0],
      },
      barMaxWidth: 60,
      label: { show: true, position: 'top', color: '#475569' },
    }],
  })
}

/** 核心指标点击跳转 */
function handleStatClick(card: StatCard) {
  if (!card.clickable) return
  const { path, query, filters } = card.clickable
  // 写入 Pinia store，目标页优先读 store
  queryFilter.set('welcome/dashboard', filters || query, path)
  // router.push 带上 query，刷新后仍有效
  router.push({ path, query })
}

const activityList = [
  { id: 1, name: '春季会员狂欢节', date: '2026/08/01 - 2026/08/15', participants: 12580, status: '进行中', statusType: 'primary' },
  { id: 2, name: '积分兑换双倍活动', date: '2026/08/03 - 2026/08/20', participants: 8920, status: '进行中', statusType: 'primary' },
  { id: 3, name: '新用户注册有礼', date: '2026/08/05 - 2026/08/31', participants: 3560, status: '即将开始', statusType: 'warning' },
]

const couponStats = {
  totalIssued: '128,650',
  totalRedeemed: '58,320',
  redeemRate: '45.3%',
  expiringSoon: '12,480',
}

const trendChartRef = ref<HTMLElement>()
const levelChartRef = ref<HTMLElement>()
const pointChartRef = ref<HTMLElement>()
const activeChartRef = ref<HTMLElement>()
const couponIssueChartRef = ref<HTMLElement>()
const couponRedeemChartRef = ref<HTMLElement>()

let trendChart: echarts.ECharts
let levelChart: echarts.ECharts
let pointChart: echarts.ECharts
let activeChart: echarts.ECharts
let couponIssueChart: echarts.ECharts
let couponRedeemChart: echarts.ECharts

function initTrendChart() {
  if (!trendChartRef.value) return
  trendChart = echarts.init(trendChartRef.value)
  const days = trendType.value === 'week' ? 7 : 30
  const xData = Array.from({ length: days }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (days - 1 - i))
    return `${d.getMonth() + 1}/${d.getDate()}`
  })
  trendChart.setOption({
    tooltip: { trigger: 'axis' },
    legend: { data: ['新增会员', '活跃会员'] },
    grid: { left: 40, right: 20, top: 40, bottom: 30 },
    xAxis: { type: 'category', data: xData, boundaryGap: false },
    yAxis: { type: 'value' },
    series: [
      { name: '新增会员', type: 'line', smooth: true, data: Array.from({ length: days }, () => Math.floor(Math.random() * 300 + 100)), areaStyle: { opacity: 0.3 }, itemStyle: { color: '#1890ff' } },
      { name: '活跃会员', type: 'line', smooth: true, data: Array.from({ length: days }, () => Math.floor(Math.random() * 2000 + 3000)), areaStyle: { opacity: 0.3 }, itemStyle: { color: '#52c41a' } },
    ],
  })
}

function initLevelChart() {
  if (!levelChartRef.value) return
  levelChart = echarts.init(levelChartRef.value)
  levelChart.setOption({
    tooltip: { trigger: 'item' },
    legend: { bottom: 0 },
    series: [{
      type: 'pie',
      radius: ['40%', '65%'],
      label: { formatter: '{b}: {d}%' },
      data: [
        { value: 45200, name: '普通会员', itemStyle: { color: '#1890ff' } },
        { value: 38600, name: '银卡会员', itemStyle: { color: '#52c41a' } },
        { value: 28900, name: '金卡会员', itemStyle: { color: '#faad14' } },
        { value: 12500, name: '钻石会员', itemStyle: { color: '#f5222d' } },
        { value: 3256, name: '黑卡会员', itemStyle: { color: '#722ed1' } },
      ],
    }],
  })
}

function initPointChart() {
  if (!pointChartRef.value) return
  pointChart = echarts.init(pointChartRef.value)
  pointChart.setOption({
    tooltip: { trigger: 'axis' },
    legend: { data: ['发放', '消耗'] },
    grid: { left: 50, right: 20, top: 40, bottom: 30 },
    xAxis: { type: 'category', data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'] },
    yAxis: { type: 'value' },
    series: [
      { name: '发放', type: 'bar', data: [45000, 52000, 48000, 51000, 67000, 89000, 76000], itemStyle: { color: '#1890ff' } },
      { name: '消耗', type: 'bar', data: [23000, 31000, 28000, 35000, 42000, 51000, 48000], itemStyle: { color: '#faad14' } },
    ],
  })
}

function initActiveChart() {
  if (!activeChartRef.value) return
  activeChart = echarts.init(activeChartRef.value)
  activeChart.setOption({
    tooltip: { trigger: 'axis' },
    radar: {
      indicator: [
        { name: '登录', max: 100 },
        { name: '浏览', max: 100 },
        { name: '下单', max: 100 },
        { name: '评价', max: 100 },
        { name: '分享', max: 100 },
        { name: '签到', max: 100 },
      ],
    },
    series: [{
      type: 'radar',
      data: [
        { value: [85, 72, 68, 45, 30, 90], name: '本周', areaStyle: { opacity: 0.3 }, itemStyle: { color: '#1890ff' } },
        { value: [78, 65, 60, 40, 25, 82], name: '上周', areaStyle: { opacity: 0.3 }, itemStyle: { color: '#52c41a' } },
      ],
    }],
  })
}

function initCouponIssueChart() {
  if (!couponIssueChartRef.value) return
  couponIssueChart = echarts.init(couponIssueChartRef.value)
  couponIssueChart.setOption({
    tooltip: { trigger: 'axis' },
    legend: { data: ['本周', '本月'] },
    grid: { left: 50, right: 20, top: 40, bottom: 30 },
    xAxis: { type: 'category', data: ['满减券', '折扣券', '兑换券'] },
    yAxis: { type: 'value' },
    series: [
      { name: '本周', type: 'bar', data: [12500, 8300, 5200], itemStyle: { color: '#1890ff' }, barWidth: 20 },
      { name: '本月', type: 'bar', data: [48600, 32100, 18500], itemStyle: { color: '#722ed1' }, barWidth: 20 },
    ],
  })
}

function initCouponRedeemChart() {
  if (!couponRedeemChartRef.value) return
  couponRedeemChart = echarts.init(couponRedeemChartRef.value)
  couponRedeemChart.setOption({
    tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
    legend: { bottom: 0 },
    series: [{
      type: 'pie',
      radius: ['40%', '65%'],
      label: { formatter: '{b}: {d}%' },
      data: [
        { value: 28500, name: '满减券', itemStyle: { color: '#1890ff' } },
        { value: 18200, name: '折扣券', itemStyle: { color: '#722ed1' } },
        { value: 11620, name: '兑换券', itemStyle: { color: '#13c2c2' } },
      ],
    }],
  })
}

watch(trendType, () => initTrendChart())

onMounted(() => {
  nextTick(() => {
    initTrendChart()
    initLevelChart()
    initPointChart()
    initActiveChart()
    initCouponIssueChart()
    initCouponRedeemChart()
    initCommercialBarChart()
    window.addEventListener('resize', () => {
      trendChart?.resize()
      levelChart?.resize()
      pointChart?.resize()
      activeChart?.resize()
      couponIssueChart?.resize()
      couponRedeemChart?.resize()
      commercialBarChart?.resize()
    })
  })
})
</script>

<style scoped lang="scss">
.stat-row {
  margin-bottom: 16px;
}

.stat-card {
  background: #fff;
  border-radius: 4px;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  transition: box-shadow 0.2s, transform 0.15s;

  &.clickable {
    cursor: pointer;

    &:hover {
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
      transform: translateY(-2px);
    }

    &:active {
      transform: translateY(0);
    }
  }

  .stat-label {
    font-size: 14px;
    color: #909399;
  }

  .stat-value {
    font-size: 28px;
    font-weight: 600;
    margin: 8px 0;

    &.clickable-value {
      text-decoration: underline dotted transparent;
      transition: text-decoration-color 0.2s;
    }
  }

  &.clickable:hover .stat-value.clickable-value {
    text-decoration-color: currentColor;
  }

  .stat-trend {
    font-size: 12px;

    .trend-up { color: #f5222d; }
    .trend-down { color: #52c41a; }
    .trend-label { color: #909399; margin-left: 4px; }
  }

  .stat-icon {
    font-size: 48px;
    opacity: 0.2;
  }

  .stat-click-hint {
    position: absolute;
    top: 8px;
    right: 10px;
    opacity: 0;
    color: #409eff;
    transition: opacity 0.2s;
  }

  &.clickable:hover .stat-click-hint {
    opacity: 0.7;
  }
}

.overview-row {
  margin-bottom: 16px;
}

.overview-card {
  background: #fff;
  border-radius: 4px;
  padding: 16px;

  .chart-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;

    .chart-title {
      font-size: 15px;
      font-weight: 600;
      color: #303133;
    }
  }
}

.activity-list {
  .activity-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 0;
    border-bottom: 1px solid #f0f0f0;

    &:last-child {
      border-bottom: none;
    }

    .activity-info {
      .activity-name {
        font-size: 14px;
        font-weight: 500;
        color: #303133;
        margin-bottom: 4px;
      }

      .activity-meta {
        font-size: 12px;
        color: #909399;
        display: flex;
        align-items: center;
        gap: 8px;

        .dot {
          display: inline-block;
          width: 3px;
          height: 3px;
          background: #dcdfe6;
          border-radius: 50%;
        }
      }
    }
  }
}

.coupon-stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  padding: 8px 0;

  .coupon-stat-item {
    text-align: center;
    padding: 16px 8px;
    background: #fafafa;
    border-radius: 4px;

    .coupon-stat-value {
      font-size: 24px;
      font-weight: 600;
      margin-bottom: 4px;
    }

    .coupon-stat-label {
      font-size: 13px;
      color: #909399;
    }
  }
}

.chart-row {
  margin-bottom: 16px;
}

.chart-card {
  background: #fff;
  border-radius: 4px;
  padding: 16px;

  .chart-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;

    .chart-title {
      font-size: 15px;
      font-weight: 600;
      color: #303133;
    }
  }

  .chart-box {
    height: 300px;
  }
}
</style>