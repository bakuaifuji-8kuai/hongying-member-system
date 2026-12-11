<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">活动数据中心</h2>
      <p class="page-subtitle">实时监控所有营销活动的效果数据，支持按活动类型和时间范围筛选</p>
    </div>

    <el-row :gutter="12" class="stat-row">
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-primary">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'TrendCharts'" /></el-icon>
            <div>
              <div class="stat-num">128</div>
              <div class="stat-label">活动总数</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-success">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'CircleCheck'" /></el-icon>
            <div>
              <div class="stat-num">46</div>
              <div class="stat-label">进行中</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-warning">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'View'" /></el-icon>
            <div>
              <div class="stat-num">586,420</div>
              <div class="stat-label">累计曝光</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-danger">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'User'" /></el-icon>
            <div>
              <div class="stat-num">89,320</div>
              <div class="stat-label">参与会员</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 图表分析区：趋势 / 类型分布 / 转化漏斗 / TOP5 -->
    <el-row :gutter="12" class="chart-row">
      <el-col :span="14">
        <el-card shadow="never" class="chart-card">
          <template #header><span class="chart-title">📈 活动数量 & 参与人次趋势（近12月）</span></template>
          <div ref="trendRef" class="chart-box"></div>
        </el-card>
      </el-col>
      <el-col :span="10">
        <el-card shadow="never" class="chart-card">
          <template #header><span class="chart-title">🥧 活动类型分布</span></template>
          <div ref="typeRef" class="chart-box"></div>
        </el-card>
      </el-col>
    </el-row>
    <el-row :gutter="12" class="chart-row">
      <el-col :span="10">
        <el-card shadow="never" class="chart-card">
          <template #header><span class="chart-title">🔻 活动转化漏斗</span></template>
          <div ref="funnelRef" class="chart-box"></div>
        </el-card>
      </el-col>
      <el-col :span="14">
        <el-card shadow="never" class="chart-card">
          <template #header><span class="chart-title">🏆 活动 TOP5 效果排行（参与人数）</span></template>
          <div ref="topRef" class="chart-box"></div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never" class="main-card">
      <div class="filter-bar">
        <el-form :inline="true" :model="filter">
          <el-form-item label="活动名称">
            <el-input v-model="filter.name" placeholder="请输入活动名称" style="width:180px" clearable />
          </el-form-item><el-form-item label="活动类型">
            <el-input v-model="filter.type" placeholder="请输入活动类型" style="width:140px" clearable />
          </el-form-item><el-form-item label="状态">
            <el-input v-model="filter.status" placeholder="请输入状态" style="width:120px" clearable />
          </el-form-item><el-form-item label="商业体">
            <el-input v-model="filter.mall" placeholder="请输入商业体" style="width:120px" clearable />
          </el-form-item><el-form-item label="活动时间">
            <el-date-picker v-model="filter.dateRange" type="daterange" range-separator="至" start-placeholder="开始" end-placeholder="结束" value-format="YYYY-MM-DD" style="width:240px" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">筛选</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      
      <el-tabs v-model="activeTab" class="content-tabs">
        <el-tab-pane label="全部" name="全部" />
        <el-tab-pane label="进行中" name="进行中" />
        <el-tab-pane label="未开始" name="未开始" />
        <el-tab-pane label="已结束" name="已结束" />
      </el-tabs>
      <div class="action-bar">
        <el-button type="primary" @click="handleAdd"><el-icon><Plus /></el-icon>新增</el-button>
        <el-button type="success" @click="handleExport"><el-icon><Download /></el-icon>导出</el-button>
      </div>
      <el-table :data="filteredData" v-loading="loading" stripe border>
        <el-table-column type="index" label="#" width="55" align="center" /><el-table-column prop="name" label="活动名称" min-width="140" show-overflow-tooltip /><el-table-column prop="type" label="类型" min-width="100" show-overflow-tooltip /><el-table-column prop="mall" label="商业体" min-width="120" show-overflow-tooltip /><el-table-column prop="startTime" label="开始时间" min-width="160" show-overflow-tooltip /><el-table-column prop="exposure" label="曝光次数" min-width="110" show-overflow-tooltip /><el-table-column prop="participants" label="参与人数" min-width="110" show-overflow-tooltip /><el-table-column prop="conversion" label="转化率" min-width="100" show-overflow-tooltip /><el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="statusTag(row.status)" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button type="danger" link size="small" @click="handleDel(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination-container">
        <el-pagination v-model:current-page="page" v-model:page-size="pageSize" :page-sizes="[10,20,50]" :total="filteredData.length" layout="total, sizes, prev, pager, next, jumper" background />
      </div>
    </el-card>

    <el-dialog v-model="detailVisible" title="详情" width="640px">
      <el-descriptions :column="2" border v-if="currentRow">
        <el-descriptions-item label="活动名称">{{ currentRow.name }}</el-descriptions-item>
        <el-descriptions-item label="类型">{{ currentRow.type }}</el-descriptions-item>
        <el-descriptions-item label="商业体">{{ currentRow.mall }}</el-descriptions-item>
        <el-descriptions-item label="开始时间">{{ currentRow.startTime }}</el-descriptions-item>
        <el-descriptions-item label="曝光次数">{{ currentRow.exposure }}</el-descriptions-item>
        <el-descriptions-item label="参与人数">{{ currentRow.participants }}</el-descriptions-item>
      </el-descriptions>
      <template #footer><el-button @click="detailVisible = false">关闭</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, onUnmounted, nextTick } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import * as echarts from 'echarts';

/* ============ ECharts 图表区 ============ */
const trendRef = ref<HTMLElement>(); const typeRef = ref<HTMLElement>();
const funnelRef = ref<HTMLElement>(); const topRef = ref<HTMLElement>();
const charts: echarts.ECharts[] = [];

/** 活动月度趋势 mock（近12月，与下方表格活动同业务口径） */
const trendMonths = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'];
const trendCount   = [6, 5, 8, 7, 9, 10, 12, 9, 11, 14, 13, 16];
const trendJoinNum = [1.8, 1.6, 2.4, 2.2, 3.1, 3.6, 4.5, 3.2, 4.1, 5.6, 5.2, 7.4]; // 万人次

function renderCharts() {
  // 1. 月度趋势：柱（活动数）+ 线（参与人次）
  if (trendRef.value) {
    const c = echarts.init(trendRef.value); charts.push(c);
    c.setOption({
      tooltip: { trigger: 'axis' },
      legend: { bottom: 0, icon: 'circle' },
      grid: { left: 50, right: 55, top: 24, bottom: 40 },
      xAxis: { type: 'category', data: trendMonths },
      yAxis: [
        { type: 'value', name: '活动数' },
        { type: 'value', name: '万人次' },
      ],
      series: [
        { name: '活动数量', type: 'bar', data: trendCount, itemStyle: { color: '#6366f1', borderRadius: [4,4,0,0] }, barWidth: '40%' },
        { name: '参与人次', type: 'line', yAxisIndex: 1, data: trendJoinNum, smooth: true, itemStyle: { color: '#f59e0b' }, areaStyle: { color: 'rgba(245,158,11,.12)' } },
      ],
    });
  }
  // 2. 活动类型分布
  if (typeRef.value) {
    const c = echarts.init(typeRef.value); charts.push(c);
    c.setOption({
      tooltip: { trigger: 'item', formatter: '{b}: {c}场 ({d}%)' },
      legend: { bottom: 0, icon: 'circle' },
      series: [{
        type: 'pie', radius: ['42%', '68%'], center: ['50%', '42%'],
        data: [
          { name: '积分活动', value: 58, itemStyle: { color: '#6366f1' } },
          { name: '优惠券',   value: 34, itemStyle: { color: '#10b981' } },
          { name: '抽奖互动', value: 22, itemStyle: { color: '#f59e0b' } },
          { name: '签到打卡', value: 14, itemStyle: { color: '#06b6d4' } },
        ],
        itemStyle: { borderRadius: 4, borderColor: '#fff', borderWidth: 2 },
        label: { formatter: '{b}\n{d}%' },
      }],
    });
  }
  // 3. 转化漏斗（累计曝光 → 点击 → 参与 → 核销）
  if (funnelRef.value) {
    const c = echarts.init(funnelRef.value); charts.push(c);
    c.setOption({
      tooltip: { trigger: 'item', formatter: '{b}: {c}' },
      series: [{
        type: 'funnel', left: 60, right: 40, top: 12, bottom: 12,
        min: 0, max: 586420, sort: 'descending', gap: 3,
        label: { show: true, position: 'inside', formatter: '{b}\n{c}' },
        itemStyle: { borderColor: '#fff', borderWidth: 2 },
        data: [
          { name: '累计曝光', value: 586420, itemStyle: { color: '#6366f1' } },
          { name: '活动页点击', value: 286500, itemStyle: { color: '#8b5cf6' } },
          { name: '参与会员', value: 89320, itemStyle: { color: '#f59e0b' } },
          { name: '券核销', value: 41260, itemStyle: { color: '#10b981' } },
        ],
      }],
    });
  }
  // 4. TOP5 活动排行（按参与人数，与表格数据同源扩展）
  if (topRef.value) {
    const c = echarts.init(topRef.value); charts.push(c);
    const tops = [
      { name: '会员日5倍积分', num: 56200 },
      { name: '满100送50积分', num: 32450 },
      { name: '七夕抽奖送好礼', num: 12380 },
      { name: '春节3倍积分', num: 18400 },
      { name: '端午签到领粽子', num: 8120 },
    ].sort((a, b) => b.num - a.num).reverse();
    c.setOption({
      tooltip: { trigger: 'axis', formatter: '{b}: {c}人' },
      grid: { left: 130, right: 50, top: 12, bottom: 24 },
      xAxis: { type: 'value' },
      yAxis: { type: 'category', data: tops.map(t => t.name), axisLabel: { width: 110, overflow: 'truncate' } },
      series: [{
        type: 'bar', data: tops.map((t, i) => ({
          value: t.num,
          itemStyle: { color: ['#94a3b8', '#94a3b8', '#94a3b8', '#f59e0b', '#6366f1'][i], borderRadius: [0, 4, 4, 0] },
        })),
        label: { show: true, position: 'right', formatter: '{c}人' },
        barWidth: '55%',
      }],
    });
  }
}

function resizeCharts() { charts.forEach(c => c.resize()); }
let resizeObs: ResizeObserver | undefined;
onMounted(() => {
  nextTick(() => {
    setTimeout(renderCharts, 100);
    resizeObs = new ResizeObserver(resizeCharts);
    [trendRef.value, typeRef.value, funnelRef.value, topRef.value].forEach(el => el && resizeObs!.observe(el));
  });
});
onUnmounted(() => { resizeObs?.disconnect(); charts.forEach(c => c.dispose()); });

const loading = ref(false);
const page = ref(1); const pageSize = ref(10);
const activeTab = ref('全部')
const filter = reactive({
  name: '',
  type: '',
  status: '',
  mall: '',
  dateRange: '',
});
const tableData = ref<any[]>([
    {"name":"满100送50积分活动","type":"积分","mall":"全部门店","startTime":"2026-07-01 10:00","exposure":"125,680","participants":"32,450","conversion":"25.8%","status":"进行中"},
    {"name":"会员日5倍积分","type":"积分","mall":"洋湖水街","startTime":"2026-07-01 00:00","exposure":"280,000","participants":"56,200","conversion":"20.1%","status":"进行中"},
    {"name":"七夕抽奖送好礼","type":"抽奖","mall":"天心阁古玩城","startTime":"2026-08-01 10:00","exposure":"86,400","participants":"12,380","conversion":"14.3%","status":"进行中"},
    {"name":"新人满200减30","type":"满减","mall":"全部门店","startTime":"2026-08-15 00:00","exposure":"0","participants":"0","conversion":"0%","status":"未开始"},
    {"name":"春节3倍积分","type":"积分","mall":"全部门店","startTime":"2026-02-05 00:00","exposure":"96,280","participants":"18,400","conversion":"19.1%","status":"已结束"},
    {"name":"端午签到领粽子","type":"签到","mall":"洋湖水街","startTime":"2026-06-01 09:00","exposure":"52,300","participants":"8,120","conversion":"15.5%","status":"已结束"}
]);
const filteredData = computed(() => {
  return tableData.value.filter((r: any) => {
    if(activeTab.value !== '全部' && r.status !== activeTab.value) return false;
    if(filter.name && !String(r.name).includes(filter.name) && r.name !== filter.name) return false;
    if(filter.type && !String(r.type).includes(filter.type) && r.type !== filter.type) return false;
    if(filter.status && !String(r.status).includes(filter.status) && r.status !== filter.status) return false;
    if(filter.mall && !String(r.mall).includes(filter.mall) && r.mall !== filter.mall) return false;
    // dateRange filter skipped in demo
    return true;
  });
});
const detailVisible = ref(false);
const currentRow = ref<any>(null);
function statusTag(s: string): 'success'|'warning'|'danger'|'info'|'primary' {
  return ({'进行中':'success','正常':'success','已生效':'success','已发布':'success','启用':'success','未开始':'warning','待审核':'warning','待生效':'warning','已结束':'info','已失效':'info','已关闭':'info','已驳回':'danger','冻结':'danger','注销':'danger','正常':'success'} as any)[s] || 'info';
}
function handleSearch(){ loading.value=true; setTimeout(()=>loading.value=false,300); page.value=1; }
function handleReset(){ filter.name=''; filter.type=''; filter.status=''; filter.mall=''; filter.dateRange=''; handleSearch(); }
function handleAdd(){ ElMessage.info('新增（预留创建页）'); }
function handleExport(){ ElMessage.success('导出成功'); }
function handleView(r:any){ currentRow.value=r; detailVisible.value=true; }
function handleEdit(r:any){ ElMessage.info('编辑：'+r.name); }
function handleDel(r:any){ ElMessageBox.confirm('确认删除？','提示',{type:'warning'}).then(()=>{ ElMessage.success('已删除'); }).catch(()=>{}); }
</script>

<style scoped>.page-container{padding:16px;background:#f5f7fa;min-height:100%}
.page-title{font-size:18px;font-weight:600;color:#303133;margin:0 0 4px}
.page-subtitle{font-size:12px;color:#909399;margin:0 0 16px}
.stat-row{margin-bottom:12px}
.chart-row{margin-bottom:12px}
.chart-card{border-radius:8px}
.chart-title{font-weight:600;color:#303133;font-size:14px}
.chart-box{height:260px;width:100%}
.stat-card{border-radius:8px;overflow:hidden}
.stat-card-content{display:flex;align-items:center;gap:12px;padding:14px 18px}
.stat-num{font-size:22px;font-weight:700;color:#303133}
.stat-label{font-size:12px;color:#606266;margin-top:2px}
.stat-primary{background:linear-gradient(135deg,#eef2ff,#e0e7ff)}
.stat-success{background:linear-gradient(135deg,#ecfdf5,#d1fae5)}
.stat-warning{background:linear-gradient(135deg,#fffbeb,#fef3c7)}
.stat-danger{background:linear-gradient(135deg,#fef2f2,#fee2e2)}
.filter-bar{padding:8px 12px 0;background:#fafbfc;border-radius:6px;margin-bottom:12px;border:1px solid #eef0f3}
.action-bar{display:flex;gap:10px;padding:12px 0}
.main-card{border-radius:8px}
.pagination-container{padding:16px 0 0;display:flex;justify-content:flex-end}
.money{color:#f59e0b;font-weight:600}
.text-muted{color:#909399}</style>
