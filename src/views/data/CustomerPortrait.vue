<template>
  <div class="page-container">
    <div class="page-title">客群画像</div>

    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="时间范围">
          <el-date-picker
            v-model="filterForm.dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
            style="width: 240px"
          />
        </el-form-item>
        <el-form-item label="门店">
          <el-select v-model="filterForm.store" placeholder="请选择门店" clearable style="width: 180px">
            <el-option v-for="s in storeOptions" :key="s" :label="s" :value="s" />
          </el-select>
        </el-form-item>
        <el-form-item label="会员等级">
          <el-select v-model="filterForm.level" placeholder="请选择等级" clearable style="width: 160px">
            <el-option v-for="l in levelOptions" :key="l" :label="l" :value="l" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <el-row :gutter="12">
      <el-col :span="8">
        <div class="table-container chart-panel">
          <div class="chart-title">性别分布</div>
          <div ref="genderRef" class="chart" />
        </div>
      </el-col>
      <el-col :span="8">
        <div class="table-container chart-panel">
          <div class="chart-title">年龄分布</div>
          <div ref="ageRef" class="chart" />
        </div>
      </el-col>
      <el-col :span="8">
        <div class="table-container chart-panel">
          <div class="chart-title">地域分布 TOP8</div>
          <div ref="regionRef" class="chart" />
        </div>
      </el-col>
    </el-row>

    <el-row :gutter="12">
      <el-col :span="8">
        <div class="table-container chart-panel">
          <div class="chart-title">消费能力分布</div>
          <div ref="abilityRef" class="chart" />
        </div>
      </el-col>
      <el-col :span="8">
        <div class="table-container chart-panel">
          <div class="chart-title">会员等级分布</div>
          <div ref="levelRef" class="chart" />
        </div>
      </el-col>
      <el-col :span="8">
        <div class="table-container chart-panel">
          <div class="chart-title">注册渠道分布</div>
          <div ref="channelRef" class="chart" />
        </div>
      </el-col>
    </el-row>

    <!-- RFM 会员价值分析 -->
    <div class="rfm-header">
      <div class="chart-title" style="margin: 0;">💎 RFM 会员价值分析</div>
      <span class="rfm-tip">R=最近消费天数 · F=消费频次 · M=消费金额</span>
    </div>
    <el-row :gutter="12" class="rfm-stat-row">
      <el-col :span="6">
        <div class="rfm-stat rfm-r">
          <div class="rfm-stat-num">{{ rfmAvg.r }}<small> 天</small></div>
          <div class="rfm-stat-label">R 平均最近消费</div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="rfm-stat rfm-f">
          <div class="rfm-stat-num">{{ rfmAvg.f }}<small> 次</small></div>
          <div class="rfm-stat-label">F 平均消费频次</div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="rfm-stat rfm-m">
          <div class="rfm-stat-num">{{ rfmAvg.m }}<small> 元</small></div>
          <div class="rfm-stat-label">M 平均消费金额</div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="rfm-stat rfm-total">
          <div class="rfm-stat-num">{{ rfmTotal }}</div>
          <div class="rfm-stat-label">参与分析会员数</div>
        </div>
      </el-col>
    </el-row>
    <el-row :gutter="12">
      <el-col :span="12">
        <div class="table-container chart-panel">
          <div class="chart-title">会员 RFM 分群散点（R最近消费 × F消费频次，气泡=M金额）</div>
          <div ref="rfmScatterRef" class="chart" />
        </div>
      </el-col>
      <el-col :span="12">
        <div class="table-container chart-panel">
          <div class="chart-title">8 类分群占比 & 建议动作</div>
          <div ref="rfmGroupRef" class="chart" />
        </div>
      </el-col>
    </el-row>
    <div class="table-container rfm-table-panel">
      <el-table :data="rfmGroups" border stripe size="small">
        <el-table-column prop="name" label="分群" width="110">
          <template #default="{ row }"><el-tag :color="row.color" effect="dark" size="small" style="border:none">{{ row.name }}</el-tag></template>
        </el-table-column>
        <el-table-column prop="desc" label="特征" min-width="180" />
        <el-table-column prop="count" label="人数" width="90" align="right" />
        <el-table-column label="占比" width="150">
          <template #default="{ row }">
            <el-progress :percentage="row.pct" :color="row.color" :stroke-width="10" />
          </template>
        </el-table-column>
        <el-table-column prop="action" label="建议运营动作" min-width="180" />
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'

const filterForm = reactive({
  dateRange: [] as string[],
  store: '',
  level: '',
})

const storeOptions = [
  '洋湖水街-瑞幸咖啡',
  '洋湖水街-麦当劳',
  '洋湖水街-罗森',
  '天心阁古玩城-永和大王',
]
const levelOptions = ['普通会员', '银卡会员', '金卡会员', '白金会员', '钻石会员']

function handleSearch() {}
function handleReset() {
  filterForm.dateRange = []
  filterForm.store = ''
  filterForm.level = ''
}

const genderRef = ref<HTMLDivElement>()
const ageRef = ref<HTMLDivElement>()
const regionRef = ref<HTMLDivElement>()
const abilityRef = ref<HTMLDivElement>()
const levelRef = ref<HTMLDivElement>()
const channelRef = ref<HTMLDivElement>()

let genderChart: echarts.ECharts | null = null
let ageChart: echarts.ECharts | null = null
let regionChart: echarts.ECharts | null = null
let abilityChart: echarts.ECharts | null = null
let levelChart: echarts.ECharts | null = null
let channelChart: echarts.ECharts | null = null

function initCharts() {
  if (genderRef.value) {
    genderChart = echarts.init(genderRef.value)
    genderChart.setOption({
      tooltip: { trigger: 'item' },
      legend: { bottom: 0 },
      series: [{ type: 'pie', radius: '60%', data: [{ value: 56200, name: '女' }, { value: 43800, name: '男' }, { value: 3200, name: '未知' }] }],
    } as echarts.EChartsOption)
  }
  if (ageRef.value) {
    ageChart = echarts.init(ageRef.value)
    ageChart.setOption({
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: { type: 'category', data: ['18岁以下', '18-25', '26-35', '36-45', '46-55', '55以上'] },
      yAxis: { type: 'value' },
      series: [{ data: [4200, 18500, 38200, 28600, 19800, 7600], type: 'bar', itemStyle: { color: '#409eff' } }],
    } as echarts.EChartsOption)
  }
  if (regionRef.value) {
    regionChart = echarts.init(regionRef.value)
    regionChart.setOption({
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: { type: 'value' },
      yAxis: { type: 'category', data: ['成都', '武汉', '杭州', '南京', '广州', '深圳', '上海', '北京'].reverse() },
      series: [{ data: [5600, 6800, 8200, 9600, 12800, 15200, 18500, 22400].reverse(), type: 'bar', itemStyle: { color: '#67c23a' } }],
    } as echarts.EChartsOption)
  }
  if (abilityRef.value) {
    abilityChart = echarts.init(abilityRef.value)
    abilityChart.setOption({
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: ['0-500', '500-1000', '1000-2000', '2000-5000', '5000以上'] },
      yAxis: { type: 'value' },
      series: [{ data: [35200, 28600, 31200, 19800, 6400], type: 'bar', itemStyle: { color: '#e6a23c' } }],
    } as echarts.EChartsOption)
  }
  if (levelRef.value) {
    levelChart = echarts.init(levelRef.value)
    levelChart.setOption({
      tooltip: { trigger: 'item' },
      legend: { bottom: 0 },
      series: [{ type: 'pie', radius: ['40%', '70%'], data: [{ value: 56800, name: '普通' }, { value: 35600, name: '银卡' }, { value: 24800, name: '金卡' }, { value: 8600, name: '白金' }, { value: 2800, name: '钻石' }] }],
    } as echarts.EChartsOption)
  }
  if (channelRef.value) {
    channelChart = echarts.init(channelRef.value)
    channelChart.setOption({
      tooltip: { trigger: 'item' },
      legend: { bottom: 0 },
      series: [{ type: 'pie', radius: '60%', data: [{ value: 42500, name: '小程序' }, { value: 31200, name: '门店' }, { value: 26800, name: 'APP' }, { value: 18200, name: 'H5' }, { value: 9800, name: '其他' }] }],
    } as echarts.EChartsOption)
  }
  initRfmCharts()
}

/* ============ RFM 会员价值分析 ============ */
const rfmScatterRef = ref<HTMLDivElement>()
const rfmGroupRef = ref<HTMLDivElement>()
let rfmScatterChart: echarts.ECharts | null = null
let rfmGroupChart: echarts.ECharts | null = null

/** RFM 均值指标 */
const rfmAvg = reactive({ r: 23, f: 6.8, m: 1860 })
const rfmTotal = ref(103200)

/** 8 类分群（人数与 pct 自洽：合计=rfmTotal） */
const rfmGroups = reactive([
  { name: '重要价值', desc: '最近消费且高频高额，核心忠诚客', count: 12600, pct: 12, color: '#10b981', action: 'VIP 专属权益、优先活动邀请' },
  { name: '重要保持', desc: '高额高频但近期未到访，防流失', count: 8900, pct: 9, color: '#6366f1', action: '定向召回券 + 短信唤醒' },
  { name: '重要发展', desc: '高额但频次低，有潜力提频', count: 15200, pct: 15, color: '#f59e0b', action: '会员日提频活动、品类券' },
  { name: '重要挽留', desc: '曾高额高频，长期未到访', count: 6400, pct: 6, color: '#ef4444', action: '高价值召回礼包 + 专属客服回访' },
  { name: '一般价值', desc: '近期活跃但金额偏低', count: 22400, pct: 22, color: '#06b6d4', action: '满减券提客单、组合促销' },
  { name: '一般保持', desc: '低频低额，偶有到访', count: 18600, pct: 18, color: '#94a3b8', action: '签到/积分玩法提升粘性' },
  { name: '一般发展', desc: '新注册或低消费，待培育', count: 12800, pct: 12, color: '#a78bfa', action: '新客礼包 + 首单立减' },
  { name: '一般挽留', desc: '低频低额且沉睡，流失风险高', count: 6300, pct: 6, color: '#fca5a5', action: '低成本短信/公众号触达' },
])

function initRfmCharts() {
  // RFM 散点：x=R(最近消费天数) y=F(频次) size=M(金额)，按分群着色
  if (rfmScatterRef.value) {
    rfmScatterChart = echarts.init(rfmScatterRef.value)
    // mock 散点：8 个分群各撒一批点
    const seeds = rfmGroups.map(g => ({ g, cx: Math.random() * 60 + 5, cy: Math.random() * 18 + 1 }))
    const points: any[] = []
    seeds.forEach(({ g, cx, cy }) => {
      for (let i = 0; i < 26; i++) {
        points.push({
          name: g.name,
          value: [
            Math.max(1, Math.round(cx + (Math.random() - 0.5) * 30)),
            Math.max(1, Math.round(cy + (Math.random() - 0.5) * 8)),
            Math.round(g.count / 26 * (0.6 + Math.random() * 0.8)),
          ],
          itemStyle: { color: g.color, opacity: 0.65 },
        })
      }
    })
    rfmScatterChart.setOption({
      tooltip: { formatter: (p: any) => `${p.data.name}<br/>R最近消费 ${p.data.value[0]} 天<br/>F频次 ${p.data.value[1]} 次<br/>M金额 ≈¥${p.data.value[2]}` },
      legend: { bottom: 0, icon: 'circle', data: rfmGroups.map(g => g.name) },
      grid: { left: 50, right: 24, top: 20, bottom: 60 },
      xAxis: { type: 'value', name: 'R 最近消费(天)', max: 90 },
      yAxis: { type: 'value', name: 'F 频次(次)', max: 22 },
      series: [{ type: 'scatter', data: points, symbolSize: (v: number[]) => Math.max(6, Math.sqrt(v[2]) * 1.6) }],
    } as echarts.EChartsOption)
  }
  // 8 类分群占比环形图
  if (rfmGroupRef.value) {
    rfmGroupChart = echarts.init(rfmGroupRef.value)
    rfmGroupChart.setOption({
      tooltip: { trigger: 'item', formatter: '{b}: {c}人 ({d}%)' },
      legend: { bottom: 0, icon: 'circle', type: 'scroll' },
      series: [{
        type: 'pie', radius: ['38%', '66%'], center: ['50%', '42%'],
        data: rfmGroups.map(g => ({ name: g.name, value: g.count, itemStyle: { color: g.color } })),
        itemStyle: { borderRadius: 4, borderColor: '#fff', borderWidth: 2 },
        label: { show: false },
      }],
    } as echarts.EChartsOption)
  }
}

function handleResize() {
  genderChart?.resize()
  ageChart?.resize()
  regionChart?.resize()
  abilityChart?.resize()
  levelChart?.resize()
  channelChart?.resize()
  rfmScatterChart?.resize()
  rfmGroupChart?.resize()
}

onMounted(() => {
  initCharts()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  genderChart?.dispose()
  ageChart?.dispose()
  regionChart?.dispose()
  abilityChart?.dispose()
  levelChart?.dispose()
  channelChart?.dispose()
  rfmScatterChart?.dispose()
  rfmGroupChart?.dispose()
})
</script>

<style scoped lang="scss">
.chart-panel {
  margin-bottom: 12px;
}
.chart-title {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 12px;
  color: #303133;
}
.chart {
  width: 100%;
  height: 320px;
}
.rfm-header {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin: 8px 0 10px;
}
.rfm-tip {
  font-size: 12px;
  color: #909399;
}
.rfm-stat-row {
  margin-bottom: 12px;
}
.rfm-stat {
  background: #fff;
  border-radius: 8px;
  padding: 14px 18px;
  border: 1px solid #eef0f3;
  border-left: 4px solid #6366f1;
}
.rfm-r { border-left-color: #6366f1; }
.rfm-f { border-left-color: #10b981; }
.rfm-m { border-left-color: #f59e0b; }
.rfm-total { border-left-color: #94a3b8; }
.rfm-stat-num {
  font-size: 24px;
  font-weight: 700;
  color: #303133;
  small { font-size: 12px; color: #909399; font-weight: 400; }
}
.rfm-stat-label {
  font-size: 12px;
  color: #606266;
  margin-top: 2px;
}
.rfm-table-panel {
  margin-bottom: 12px;
  padding: 4px;
}
</style>
