<template>
  <div class="page-container">
    <div class="page-title">客群偏好</div>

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
        <el-form-item label="品类">
          <el-select v-model="filterForm.category" placeholder="请选择品类" clearable style="width: 160px">
            <el-option v-for="c in categoryOptions" :key="c" :label="c" :value="c" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <el-row :gutter="12" class="chart-row">
      <el-col :span="16">
        <div class="table-container chart-panel">
          <div class="chart-title">品类偏好 TOP10</div>
          <div ref="categoryRef" class="chart" />
        </div>
      </el-col>
      <el-col :span="8">
        <div class="table-container chart-panel">
          <div class="chart-title">品牌偏好</div>
          <div ref="brandRef" class="chart" />
        </div>
      </el-col>
    </el-row>

    <el-row :gutter="12">
      <el-col :span="8">
        <div class="table-container chart-panel">
          <div class="chart-title">价格带偏好</div>
          <div ref="priceRef" class="chart" />
        </div>
      </el-col>
      <el-col :span="8">
        <div class="table-container chart-panel">
          <div class="chart-title">购买时段偏好</div>
          <div ref="timeRef" class="chart" />
        </div>
      </el-col>
      <el-col :span="8">
        <div class="table-container chart-panel">
          <div class="chart-title">支付方式偏好</div>
          <div ref="payRef" class="chart" />
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'

const filterForm = reactive({
  dateRange: [] as string[],
  store: '',
  category: '',
})

const storeOptions = [
  '洋湖水街-瑞幸咖啡',
  '洋湖水街-麦当劳',
  '洋湖水街-罗森',
  '天心阁古玩城-永和大王',
]
const categoryOptions = ['生鲜', '零食', '饮料', '日用品', '母婴', '美妆', '数码', '服装', '家居', '食品']

function handleSearch() {}
function handleReset() {
  filterForm.dateRange = []
  filterForm.store = ''
  filterForm.category = ''
}

const categoryRef = ref<HTMLDivElement>()
const brandRef = ref<HTMLDivElement>()
const priceRef = ref<HTMLDivElement>()
const timeRef = ref<HTMLDivElement>()
const payRef = ref<HTMLDivElement>()

let categoryChart: echarts.ECharts | null = null
let brandChart: echarts.ECharts | null = null
let priceChart: echarts.ECharts | null = null
let timeChart: echarts.ECharts | null = null
let payChart: echarts.ECharts | null = null

function initCharts() {
  if (categoryRef.value) {
    categoryChart = echarts.init(categoryRef.value)
    categoryChart.setOption({
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: { type: 'value' },
      yAxis: { type: 'category', data: ['生鲜', '零食', '饮料', '日用品', '母婴', '美妆', '数码', '服装', '家居', '食品'].reverse() },
      series: [{ data: [2100, 2580, 3120, 3680, 4250, 4860, 5520, 6280, 7400, 8950].reverse(), type: 'bar', itemStyle: { color: '#409eff' } }],
    } as echarts.EChartsOption)
  }
  if (brandRef.value) {
    brandChart = echarts.init(brandRef.value)
    brandChart.setOption({
      tooltip: { trigger: 'item' },
      legend: { bottom: 0 },
      series: [{ type: 'pie', radius: '60%', data: [{ value: 8200, name: '伊利' }, { value: 7600, name: '宝洁' }, { value: 6400, name: '三只松鼠' }, { value: 5200, name: '美的' }, { value: 4800, name: '耐克' }, { value: 3600, name: '其他' }] }],
    } as echarts.EChartsOption)
  }
  if (priceRef.value) {
    priceChart = echarts.init(priceRef.value)
    priceChart.setOption({
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: ['0-50', '50-100', '100-200', '200-500', '500-1000', '1000以上'] },
      yAxis: { type: 'value' },
      series: [{ data: [18500, 22600, 19800, 12400, 5600, 1800], type: 'bar', itemStyle: { color: '#67c23a' } }],
    } as echarts.EChartsOption)
  }
  if (timeRef.value) {
    timeChart = echarts.init(timeRef.value)
    timeChart.setOption({
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: ['0-6点', '6-9点', '9-12点', '12-14点', '14-18点', '18-22点', '22-24点'] },
      yAxis: { type: 'value' },
      series: [{ data: [1200, 5600, 12800, 15200, 18600, 22400, 8600], type: 'line', smooth: true, itemStyle: { color: '#e6a23c' } }],
    } as echarts.EChartsOption)
  }
  if (payRef.value) {
    payChart = echarts.init(payRef.value)
    payChart.setOption({
      tooltip: { trigger: 'item' },
      legend: { bottom: 0 },
      series: [{ type: 'pie', radius: ['40%', '70%'], data: [{ value: 45600, name: '微信支付' }, { value: 31200, name: '支付宝' }, { value: 12800, name: '银行卡' }, { value: 8600, name: '积分抵扣' }, { value: 4200, name: '现金' }] }],
    } as echarts.EChartsOption)
  }
}

function handleResize() {
  categoryChart?.resize()
  brandChart?.resize()
  priceChart?.resize()
  timeChart?.resize()
  payChart?.resize()
}

onMounted(() => {
  initCharts()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  categoryChart?.dispose()
  brandChart?.dispose()
  priceChart?.dispose()
  timeChart?.dispose()
  payChart?.dispose()
})
</script>

<style scoped lang="scss">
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
