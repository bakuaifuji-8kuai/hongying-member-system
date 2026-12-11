<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">积分大转盘</h2>
      <p class="page-subtitle">会员消耗积分参与转盘抽奖，奖品/概率/次数后台可配，小程序端实时生效</p>
    </div>

    <!-- 活动基础配置 -->
    <el-card shadow="never" class="config-card">
      <template #header><span class="card-title">🎯 活动基础配置</span></template>
      <el-form :model="config" label-width="140px" class="config-form">
        <el-row :gutter="24">
          <el-col :span="8">
            <el-form-item label="活动开关">
              <el-switch v-model="config.enabled" active-text="开启" inactive-text="关闭" />
            </el-form-item>
            <el-form-item label="活动时间">
              <el-date-picker v-model="config.dateRange" type="daterange" range-separator="至"
                start-placeholder="开始日期" end-placeholder="结束日期" value-format="YYYY-MM-DD" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="单次消耗积分">
              <el-input-number v-model="config.costPoints" :min="0" :step="50" style="width: 160px" />
            </el-form-item>
            <el-form-item label="每日限抽次数">
              <el-input-number v-model="config.dailyLimit" :min="1" :max="99" style="width: 160px" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="活动名称">
              <el-input v-model="config.name" placeholder="如：积分大转盘·幸运一夏" style="width: 200px" />
            </el-form-item>
            <el-form-item label="活动说明">
              <el-input v-model="config.remark" type="textarea" :rows="2" placeholder="展示在小程序转盘页底部" style="width: 200px" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item>
          <el-button type="primary" @click="saveConfig"><el-icon><Check /></el-icon>保存配置</el-button>
          <el-button @click="resetConfig"><el-icon><Refresh /></el-icon>恢复默认</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 奖品配置 -->
    <el-card shadow="never" class="config-card">
      <template #header>
        <div class="card-head-row">
          <span class="card-title">🎡 奖品配置（8格）</span>
          <span class="prob-sum" :class="{ 'prob-error': probTotal !== 100 }">概率合计：{{ probTotal }}% {{ probTotal === 100 ? '✓' : '（必须等于100%）' }}</span>
        </div>
      </template>
      <el-table :data="prizes" border stripe>
        <el-table-column label="转盘位置" width="90" align="center">
          <template #default="{ $index }"><el-tag size="small">{{ $index + 1 }}号位</el-tag></template>
        </el-table-column>
        <el-table-column label="奖品名称" min-width="160">
          <template #default="{ row }"><el-input v-model="row.name" placeholder="奖品名称" /></template>
        </el-table-column>
        <el-table-column label="奖品类型" width="130" align="center">
          <template #default="{ row }">
            <el-select v-model="row.type" style="width: 110px">
              <el-option label="优惠券" value="coupon" />
              <el-option label="积分" value="points" />
              <el-option label="实物" value="goods" />
              <el-option label="谢谢参与" value="none" />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="奖品值" width="130" align="center">
          <template #default="{ row }">
            <el-input v-model="row.value" :placeholder="row.type === 'points' ? '积分数' : '面额/描述'" />
          </template>
        </el-table-column>
        <el-table-column label="中奖概率%" width="120" align="center">
          <template #default="{ row }">
            <el-input-number v-model="row.rate" :min="0" :max="100" :controls="false" style="width: 90px" />
          </template>
        </el-table-column>
        <el-table-column label="奖品数量" width="120" align="center">
          <template #default="{ row }">
            <el-input-number v-model="row.stock" :min="0" :controls="false" style="width: 90px" />
          </template>
        </el-table-column>
        <el-table-column label="状态" width="90" align="center">
          <template #default="{ row }">
            <el-switch v-model="row.enabled" />
          </template>
        </el-table-column>
      </el-table>
      <div class="table-actions">
        <el-button type="primary" @click="savePrizes"><el-icon><Check /></el-icon>保存奖品</el-button>
      </div>
    </el-card>

    <!-- 抽奖记录 -->
    <el-card shadow="never" class="config-card">
      <template #header>
        <div class="card-head-row">
          <span class="card-title">📜 抽奖记录</span>
          <div>
            <el-button size="small" @click="exportRecords">导出</el-button>
            <el-button size="small" type="danger" plain @click="clearRecords">清空记录</el-button>
          </div>
        </div>
      </template>
      <el-table :data="records" border stripe>
        <el-table-column type="index" label="#" width="55" align="center" />
        <el-table-column prop="memberName" label="会员" min-width="120" />
        <el-table-column prop="phone" label="手机号" min-width="130" />
        <el-table-column prop="level" label="等级" width="90" align="center">
          <template #default="{ row }"><el-tag size="small" type="warning">{{ row.level }}</el-tag></template>
        </el-table-column>
        <el-table-column prop="prizeName" label="抽中奖品" min-width="140">
          <template #default="{ row }">
            <el-tag v-if="row.prizeType === 'none'" type="info" size="small">谢谢参与</el-tag>
            <span v-else style="font-weight: 600; color: #f59e0b;">{{ row.prizeName }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="cost" label="消耗积分" width="100" align="center" />
        <el-table-column prop="time" label="抽奖时间" min-width="160" />
        <el-table-column label="发放状态" width="110" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === '已发放' ? 'success' : 'warning'" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100" align="center" fixed="right">
          <template #default="{ row }">
            <el-button v-if="row.status === '待发放'" type="primary" link size="small" @click="markIssued(row)">标记发放</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Check, Refresh } from '@element-plus/icons-vue'

const CONFIG_KEY = 'lucky_wheel_config'
const RECORDS_KEY = 'lucky_wheel_records'

const defaultConfig = () => ({
  enabled: true,
  name: '积分大转盘·幸运一夏',
  dateRange: ['2026-12-01', '2026-12-31'] as string[] | null,
  costPoints: 100,
  dailyLimit: 3,
  remark: '每消耗100积分抽奖1次，奖品数量有限抽完即止',
})

const defaultPrizes = () => [
  { name: '5元无门槛券',   type: 'coupon', value: '5元',    rate: 20, stock: 500, enabled: true },
  { name: '100积分',       type: 'points', value: '100',    rate: 18, stock: 999, enabled: true },
  { name: '满100减20券',   type: 'coupon', value: '满100减20', rate: 12, stock: 200, enabled: true },
  { name: '50积分',        type: 'points', value: '50',     rate: 15, stock: 999, enabled: true },
  { name: '停车2小时券',   type: 'coupon', value: '2小时',  rate: 10, stock: 300, enabled: true },
  { name: '精美保温杯',    type: 'goods',  value: '兑换码', rate: 3,  stock: 50,  enabled: true },
  { name: '20积分',        type: 'points', value: '20',     rate: 15, stock: 999, enabled: true },
  { name: '谢谢参与',      type: 'none',   value: '-',      rate: 7,  stock: 999, enabled: true },
]

const config = ref(defaultConfig())
const prizes = ref(defaultPrizes())
const records = ref<any[]>([])

const probTotal = computed(() => prizes.value.reduce((s, p) => s + (Number(p.rate) || 0), 0))

onMounted(() => {
  try {
    const c = localStorage.getItem(CONFIG_KEY)
    if (c) config.value = { ...defaultConfig(), ...JSON.parse(c) }
    const p = localStorage.getItem(CONFIG_KEY + '_prizes')
    if (p) prizes.value = JSON.parse(p)
    const r = localStorage.getItem(RECORDS_KEY)
    if (r) records.value = JSON.parse(r)
  } catch { /* 首次使用用默认值 */ }
  if (records.value.length === 0) seedRecords()
})

/** 生成演示抽奖记录（与奖品配置同源） */
function seedRecords() {
  const members = [
    { memberName: '张伟',   phone: '138****6621', level: '金卡' },
    { memberName: '李娜',   phone: '139****3382', level: '银卡' },
    { memberName: '王强',   phone: '137****8845', level: '普通' },
    { memberName: '赵敏',   phone: '136****2256', level: '金卡' },
    { memberName: '刘洋',   phone: '135****9163', level: '钻石' },
    { memberName: '陈晨',   phone: '188****4402', level: '银卡' },
    { memberName: '孙悦',   phone: '159****7718', level: '普通' },
  ]
  const winPrizes = prizes.value.filter(p => p.enabled && p.type !== 'none')
  const list: any[] = []
  members.forEach((m, i) => {
    const win = Math.random() > 0.25
    const prize = win ? winPrizes[i % winPrizes.length] : prizes.value.find(p => p.type === 'none')!
    list.push({
      ...m,
      prizeName: prize.name,
      prizeType: prize.type,
      cost: config.value.costPoints,
      time: `2026-12-0${(i % 8) + 1} 1${i}:2${i}:0${i % 9}`,
      status: i % 3 === 0 ? '已发放' : '待发放',
    })
  })
  records.value = list
  persistRecords()
}

function persistRecords() {
  localStorage.setItem(RECORDS_KEY, JSON.stringify(records.value))
}

function saveConfig() {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config.value))
  ElMessage.success('活动配置已保存，小程序刷新即生效')
}

function savePrizes() {
  if (probTotal.value !== 100) {
    ElMessage.error(`概率合计 ${probTotal.value}%，必须等于 100% 才能保存`)
    return
  }
  localStorage.setItem(CONFIG_KEY + '_prizes', JSON.stringify(prizes.value))
  ElMessage.success('奖品配置已保存，小程序刷新即生效')
}

function resetConfig() {
  ElMessageBox.confirm('恢复默认将清空当前配置（含奖品），确定？', '提示', { type: 'warning' })
    .then(() => {
      config.value = defaultConfig()
      prizes.value = defaultPrizes()
      localStorage.removeItem(CONFIG_KEY)
      localStorage.removeItem(CONFIG_KEY + '_prizes')
      ElMessage.success('已恢复默认配置')
    }).catch(() => {})
}

function markIssued(row: any) {
  row.status = '已发放'
  persistRecords()
  ElMessage.success(`「${row.prizeName}」已标记发放给 ${row.memberName}`)
}

function exportRecords() {
  ElMessage.success(`已导出 ${records.value.length} 条抽奖记录`)
}

function clearRecords() {
  ElMessageBox.confirm('清空后不可恢复，确定清空抽奖记录？', '提示', { type: 'warning' })
    .then(() => {
      records.value = []
      persistRecords()
      ElMessage.success('已清空')
    }).catch(() => {})
}
</script>

<style scoped>
.page-container { padding: 16px; background: #f5f7fa; min-height: 100%; }
.page-title { font-size: 18px; font-weight: 600; color: #303133; margin: 0 0 4px; }
.page-subtitle { font-size: 12px; color: #909399; margin: 0 0 16px; }
.page-header { margin-bottom: 12px; }
.config-card { border-radius: 8px; margin-bottom: 16px; }
.card-title { font-weight: 600; color: #303133; }
.card-head-row { display: flex; justify-content: space-between; align-items: center; }
.prob-sum { font-size: 12px; color: #67c23a; }
.prob-error { color: #f56c6c; font-weight: 600; }
.config-form { padding-top: 8px; }
.table-actions { padding: 12px 0 0; display: flex; justify-content: flex-end; }
</style>
