<template>
  <div class="page-container">
    <div class="page-title">会员概况</div>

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

    <el-row :gutter="12" class="stat-row">
      <el-col :xs="24" :sm="12" :md="8" :lg="(24 / 5)">
        <div class="stat-card">
          <div>
            <div class="stat-label">会员总数</div>
            <div class="stat-value">{{ stat.total.toLocaleString() }}</div>
          </div>
          <el-icon :size="40" color="#409eff"><User /></el-icon>
        </div>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="(24 / 5)">
        <div class="stat-card">
          <div>
            <div class="stat-label">新增会员</div>
            <div class="stat-value">{{ stat.new.toLocaleString() }}</div>
          </div>
          <el-icon :size="40" color="#67c23a"><CirclePlus /></el-icon>
        </div>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="(24 / 5)">
        <div class="stat-card">
          <div>
            <div class="stat-label">活跃会员</div>
            <div class="stat-value">{{ stat.active.toLocaleString() }}</div>
          </div>
          <el-icon :size="40" color="#e6a23c"><TrendCharts /></el-icon>
        </div>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="(24 / 5)">
        <div class="stat-card">
          <div>
            <div class="stat-label">沉睡会员</div>
            <div class="stat-value">{{ stat.sleep.toLocaleString() }}</div>
          </div>
          <el-icon :size="40" color="#909399"><Timer /></el-icon>
        </div>
      </el-col>
      <el-col :xs="24" :sm="12" :md="8" :lg="(24 / 5)">
        <div class="stat-card">
          <div>
            <div class="stat-label">流失会员</div>
            <div class="stat-value">{{ stat.lost.toLocaleString() }}</div>
          </div>
          <el-icon :size="40" color="#f56c6c"><Remove /></el-icon>
        </div>
      </el-col>
    </el-row>

    <el-row :gutter="12" class="chart-row">
      <el-col :span="24">
        <div class="table-container chart-panel">
          <div class="chart-title">会员增长趋势</div>
          <div ref="growthRef" class="chart" />
        </div>
      </el-col>
    </el-row>

    <el-row :gutter="12">
      <el-col :span="12">
        <div class="table-container chart-panel">
          <div class="chart-title">会员等级分布</div>
          <div ref="levelRef" class="chart" />
        </div>
      </el-col>
      <el-col :span="12">
        <div class="table-container chart-panel">
          <div class="chart-title">会员来源分布</div>
          <div ref="sourceRef" class="chart" />
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import { User, CirclePlus, TrendCharts, Timer, Remove } from '@element-plus/icons-vue'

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

const stat = reactive({
  total: 128560,
  new: 2340,
  active: 45280,
  sleep: 38500,
  lost: 42440,
})

const growthRef = ref<HTMLDivElement>()
const levelRef = ref<HTMLDivElement>()
const sourceRef = ref<HTMLDivElement>()

let growthChart: echarts.ECharts | null = null
let levelChart: echarts.ECharts | null = null
let sourceChart: echarts.ECharts | null = null

const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月']

function initCharts() {
  if (growthRef.value) {
    growthChart = echarts.init(growthRef.value)
    growthChart.setOption({
      tooltip: { trigger: 'axis' },
      legend: { data: ['新增会员', '活跃会员'], bottom: 0 },
      xAxis: { type: 'category', data: months },
      yAxis: { type: 'value' },
      series: [
        { name: '新增会员', type: 'bar', data: [3200, 3500, 3900, 4100, 4500, 4800, 5200] },
        { name: '活跃会员', type: 'line', data: [28000, 29500, 31000, 32500, 38000, 42000, 45280] },
      ],
    } as echarts.EChartsOption)
  }
  if (levelRef.value) {
    levelChart = echarts.init(levelRef.value)
    levelChart.setOption({
      tooltip: { trigger: 'item' },
      legend: { bottom: 0 },
      series: [
        {
          type: 'pie',
          radius: ['40%', '70%'],
          data: [
            { value: 12850, name: '普通会员' },
            { value: 8560, name: '银卡会员' },
            { value: 5210, name: '金卡会员' },
            { value: 1980, name: '白金会员' },
            { value: 560, name: '钻石会员' },
          ],
        },
      ],
    } as echarts.EChartsOption)
  }
  if (sourceRef.value) {
    sourceChart = echarts.init(sourceRef.value)
    sourceChart.setOption({
      tooltip: { trigger: 'item' },
      legend: { bottom: 0 },
      series: [
        {
          type: 'pie',
          radius: '60%',
          data: [
            { value: 45200, name: '线下门店' },
            { value: 38200, name: '小程序' },
            { value: 23100, name: 'APP' },
            { value: 12500, name: '公众号' },
            { value: 9560, name: '其他' },
          ],
        },
      ],
    } as echarts.EChartsOption)
  }
}

function handleResize() {
  growthChart?.resize()
  levelChart?.resize()
  sourceChart?.resize()
}

onMounted(() => {
  initCharts()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  growthChart?.dispose()
  levelChart?.dispose()
  sourceChart?.dispose()
})
</script>

<style scoped lang="scss">
.stat-row {
  margin-bottom: 12px;
}
.chart-row {
  margin-bottom: 12px;
}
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
</style>
