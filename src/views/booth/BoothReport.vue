<template>
  <div class="page-container">
    <div class="page-header">
      <div>
        <h2 class="page-title">摊位报表</h2>
        <p class="page-subtitle">按档期统计出租率、租金收入、押金余额与欠费名单，辅助档期定价和摊主管理</p>
      </div>
      <el-select v-model="sessionId" style="width:240px">
        <el-option v-for="s in booth.sessions" :key="s.id" :label="s.name" :value="s.id" />
      </el-select>
    </div>

    <div class="stats-row">
      <div class="stat-card">
        <div class="stat-num">{{ occupancyRate }}%</div>
        <div class="stat-label">当期出租率（{{ occupiedCount }}/{{ enabledUnits }}）</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">¥{{ money(rentIncome) }}</div>
        <div class="stat-label">租金收入（已到账）</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">¥{{ money(depositBalance) }}</div>
        <div class="stat-label">押金余额（已收 - 已退）</div>
      </div>
      <div class="stat-card">
        <div class="stat-num danger">¥{{ money(overdueAmount) }}</div>
        <div class="stat-label">欠费金额（{{ overdueOrders.length }} 笔待缴）</div>
      </div>
    </div>

    <div class="two-col">
      <el-card shadow="never" class="main-card">
        <template #header><span class="card-title">区域出租情况</span></template>
        <div v-for="z in zoneStats" :key="z.zone" class="zone-row">
          <div class="zone-head">
            <span>{{ z.zone }}</span>
            <span class="sub-text">{{ z.occupied }}/{{ z.total }} 已出租</span>
          </div>
          <el-progress :percentage="z.rate" :stroke-width="10" :color="z.rate >= 80 ? '#67c23a' : z.rate >= 40 ? '#e6a23c' : '#909399'" />
        </div>
        <el-empty v-if="zoneStats.length === 0" description="暂无摊位数据" :image-size="70" />
      </el-card>

      <el-card shadow="never" class="main-card">
        <template #header><span class="card-title">档期经营对比</span></template>
        <el-table :data="sessionSummary" size="small" border>
          <el-table-column prop="name" label="档期" min-width="140" show-overflow-tooltip />
          <el-table-column prop="occupied" label="租用" width="70" align="center" />
          <el-table-column prop="rentIncome" label="租金收入" width="100" align="right" />
          <el-table-column prop="depositIncome" label="押金收入" width="100" align="right" />
          <el-table-column prop="refund" label="退款" width="90" align="right" />
        </el-table>
      </el-card>
    </div>

    <div class="two-col">
      <el-card shadow="never" class="main-card">
        <template #header><span class="card-title">欠费名单</span></template>
        <el-table :data="overdueOrders" size="small" border>
          <el-table-column prop="orderNo" label="订单号" width="150" />
          <el-table-column prop="tenantName" label="摊主" min-width="160" show-overflow-tooltip />
          <el-table-column prop="boothCode" label="摊位" width="70" align="center" />
          <el-table-column label="欠费金额" width="100" align="right">
            <template #default="{ row }">{{ money(row.receivable - row.paidAmount) }}</template>
          </el-table-column>
          <el-table-column prop="phone" label="联系电话" width="120" />
        </el-table>
        <el-empty v-if="overdueOrders.length === 0" description="本期无欠费" :image-size="60" />
      </el-card>

      <el-card shadow="never" class="main-card">
        <template #header><span class="card-title">摊主缴费排行</span></template>
        <el-table :data="tenantRanking" size="small" border>
          <el-table-column type="index" label="#" width="50" align="center" />
          <el-table-column prop="tenantName" label="摊主" min-width="170" show-overflow-tooltip />
          <el-table-column prop="orderCount" label="订单数" width="80" align="center" />
          <el-table-column prop="paid" label="已缴金额(元)" width="120" align="right" />
        </el-table>
        <el-empty v-if="tenantRanking.length === 0" description="暂无缴费记录" :image-size="60" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useBoothStore } from '@/stores/booth'
import { BOOTH_ZONES, OCCUPIED_STATUSES, money, type BoothOrder } from './data/boothData'

const booth = useBoothStore()
const sessionId = ref(booth.currentSession?.id || booth.sessions[0]?.id || '')

const sessionOrders = computed(() => booth.orders.filter(o => o.sessionId === sessionId.value))
const enabledUnits = computed(() => booth.units.filter(u => u.enabled).length)
const occupiedCount = computed(() => sessionOrders.value.filter(o => OCCUPIED_STATUSES.includes(o.status)).length)
const occupancyRate = computed(() => enabledUnits.value ? Math.round((occupiedCount.value / enabledUnits.value) * 100) : 0)

const sessionReceipts = computed(() => {
  const nos = new Set(sessionOrders.value.map(o => o.orderNo))
  return booth.receipts.filter(r => nos.has(r.orderNo))
})

const rentIncome = computed(() =>
  sessionReceipts.value.filter(r => r.type === '租金' && r.status === '已到账').reduce((s, r) => s + r.amount, 0),
)
const depositIncome = computed(() =>
  sessionReceipts.value.filter(r => r.type === '押金' && r.status === '已到账').reduce((s, r) => s + r.amount, 0),
)
const refundTotal = computed(() =>
  sessionReceipts.value.filter(r => r.type === '退款').reduce((s, r) => s + r.amount, 0),
)
const depositBalance = computed(() => depositIncome.value - refundTotal.value)

const overdueOrders = computed<BoothOrder[]>(() =>
  sessionOrders.value.filter(o => o.status === '待缴费' && o.receivable - o.paidAmount > 0),
)
const overdueAmount = computed(() => overdueOrders.value.reduce((s, o) => s + Math.max(0, o.receivable - o.paidAmount), 0))

const zoneStats = computed(() =>
  BOOTH_ZONES.map(zone => {
    const units = booth.units.filter(u => u.zone === zone && u.enabled)
    const occupied = units.filter(u => sessionOrders.value.some(o => o.boothId === u.id && OCCUPIED_STATUSES.includes(o.status))).length
    return {
      zone,
      total: units.length,
      occupied,
      rate: units.length ? Math.round((occupied / units.length) * 100) : 0,
    }
  }).filter(z => z.total > 0),
)

const sessionSummary = computed(() =>
  booth.sessions.map(s => {
    const orders = booth.orders.filter(o => o.sessionId === s.id)
    const nos = new Set(orders.map(o => o.orderNo))
    const rs = booth.receipts.filter(r => nos.has(r.orderNo))
    return {
      name: s.name,
      occupied: orders.filter(o => OCCUPIED_STATUSES.includes(o.status)).length,
      rentIncome: rs.filter(r => r.type === '租金').reduce((x, r) => x + r.amount, 0),
      depositIncome: rs.filter(r => r.type === '押金').reduce((x, r) => x + r.amount, 0),
      refund: rs.filter(r => r.type === '退款').reduce((x, r) => x + r.amount, 0),
    }
  }),
)

const tenantRanking = computed(() => {
  const map: Record<string, { tenantName: string; orderCount: number; paid: number }> = {}
  sessionOrders.value.forEach(o => {
    if (!map[o.tenantId]) map[o.tenantId] = { tenantName: o.tenantName, orderCount: 0, paid: 0 }
    map[o.tenantId].orderCount += 1
    map[o.tenantId].paid += o.paidAmount
  })
  return Object.values(map).sort((a, b) => b.paid - a.paid)
})
</script>

<style scoped>
.page-container { padding: 16px; background: #f5f7fa; min-height: 100% }
.page-header { display: flex; justify-content: space-between; align-items: flex-start; }
.page-title { font-size: 18px; font-weight: 600; color: #303133; margin: 0 0 4px }
.page-subtitle { font-size: 12px; color: #909399; margin: 0 0 16px }
.stats-row { display: flex; gap: 12px; margin-bottom: 12px }
.stat-card { flex: 1; padding: 16px; border-radius: 8px; background: #fff; border: 1px solid #eef0f3; text-align: center }
.stat-num { font-size: 24px; font-weight: 700; color: #409eff }
.stat-num.danger { color: #f56c6c }
.stat-label { font-size: 13px; color: #909399; margin-top: 4px }
.two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px }
.main-card { border-radius: 8px }
.card-title { font-size: 14px; font-weight: 600; color: #303133 }
.sub-text { font-size: 12px; color: #909399 }
.zone-row { margin-bottom: 16px }
.zone-head { display: flex; justify-content: space-between; font-size: 13px; color: #606266; margin-bottom: 6px }
</style>
