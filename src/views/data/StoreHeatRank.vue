<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">店铺热度排行</h2>
      <p class="page-subtitle">按消费门槛统计上榜店铺数量与明细，识别高频消费店铺</p>
    </div>

    <!-- 功能说明引导面板 -->
    <el-card shadow="never" class="guide-card">
      <div class="guide-header" @click="guideOpen = !guideOpen">
        <span class="guide-title"><el-icon><InfoFilled /></el-icon> 功能说明</span>
        <el-icon class="guide-toggle"><component :is="guideOpen ? 'ArrowUp' : 'ArrowDown'" /></el-icon>
      </div>
      <div v-show="guideOpen" class="guide-body">
        <el-alert type="info" :closable="false">
          <template #title>
            通过设置<b>消费门槛（次数/店）</b>，统计在指定周期内消费次数达到门槛的店铺数量及上榜明细。<br />
            例如：设置消费门槛 ≥ 3 次/店，即可查看累计消费超 3 次的店铺（如星巴克、海底捞等）及其上榜排名。
          </template>
        </el-alert>
      </div>
    </el-card>

    <el-row :gutter="12" class="stat-row">
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-primary">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Trophy'" /></el-icon>
            <div>
              <div class="stat-num">{{ filteredData.length }}</div>
              <div class="stat-label">上榜店铺数</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-success">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'User'" /></el-icon>
            <div>
              <div class="stat-num">{{ sumMemberCount }}</div>
              <div class="stat-label">上榜店消费会员</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-warning">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Wallet'" /></el-icon>
            <div>
              <div class="stat-num">¥{{ sumAmount }}</div>
              <div class="stat-label">上榜店消费总额</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-danger">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'TrendCharts'" /></el-icon>
            <div>
              <div class="stat-num">{{ filter.threshold }}次</div>
              <div class="stat-label">当前消费门槛</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never" class="main-card">
      <div class="filter-bar">
        <el-form :inline="true" :model="filter">
          <el-form-item label="商业体">
            <el-select v-model="filter.biz" placeholder="全部商业体" style="width:140px" clearable>
              <el-option v-for="b in BIZ_LIST" :key="b" :label="b" :value="b" />
            </el-select>
          </el-form-item>
          <el-form-item label="消费门槛(次数/店)">
            <el-input-number v-model="filter.threshold" :min="1" :max="50" style="width:140px" />
          </el-form-item>
          <el-form-item label="统计周期">
            <el-date-picker v-model="filter.dateRange" type="daterange" range-separator="至" start-placeholder="开始" end-placeholder="结束" value-format="YYYY-MM-DD" style="width:240px" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">筛选</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>

      <div class="action-bar">
        <el-button type="success" @click="handleExport"><el-icon><Download /></el-icon>导出</el-button>
      </div>
      <el-table :data="filteredData" v-loading="loading" stripe border>
        <el-table-column type="index" label="排名" width="70" align="center">
          <template #default="{ $index }">
            <span :class="'rank rank-' + Math.min($index + 1, 3)">{{ $index + 1 }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="storeName" label="店铺名称" min-width="200" show-overflow-tooltip />
        <el-table-column prop="biz" label="商业体" min-width="90" show-overflow-tooltip />
        <el-table-column prop="category" label="业态" min-width="90" show-overflow-tooltip />
        <el-table-column prop="visitCount" label="消费次数" min-width="90" align="center" />
        <el-table-column prop="memberCount" label="消费会员数" min-width="100" show-overflow-tooltip />
        <el-table-column prop="amount" label="消费总额" width="120" align="right">
          <template #default="{ row }"><span class="money">¥{{ row.amount }}</span></template>
        </el-table-column>
        <el-table-column prop="avgOrderAmount" label="客单价" width="100" align="right">
          <template #default="{ row }"><span class="money">¥{{ row.avgOrderAmount }}</span></template>
        </el-table-column>
        <el-table-column label="热度等级" width="110" align="center">
          <template #default="{ row }">
            <el-tag :type="heatTag(row.visitCount)" size="small">{{ heatLevel(row.visitCount) }}</el-tag>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination-container">
        <el-pagination v-model:current-page="page" v-model:page-size="pageSize" :page-sizes="[10,20,50]" :total="filteredData.length" layout="total, sizes, prev, pager, next, jumper" background />
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue';
import { ElMessage } from 'element-plus';
import { BIZ_LIST } from '@/utils/storeData';

const loading = ref(false);
const page = ref(1);
const pageSize = ref(10);
const guideOpen = ref(true);

const filter = reactive({
  biz: '',
  threshold: 3,
  dateRange: '',
});

const tableData = ref<any[]>([
  { storeName: '洋湖水街-星巴克咖啡(1F)', biz: '洋湖水街', category: '餐饮', visitCount: 12480, memberCount: 5630, amount: 286000, avgOrderAmount: 42 },
  { storeName: '天心阁古玩城-永辉超市(B1)', biz: '天心阁古玩城', category: '商超', visitCount: 18420, memberCount: 8260, amount: 486000, avgOrderAmount: 96 },
  { storeName: '洋湖水街-海底捞火锅(3F)', biz: '洋湖水街', category: '餐饮', visitCount: 9680, memberCount: 4280, amount: 452000, avgOrderAmount: 186 },
  { storeName: '天心阁古玩城-长沙文和友(2F)', biz: '天心阁古玩城', category: '餐饮', visitCount: 8860, memberCount: 3980, amount: 356000, avgOrderAmount: 82 },
  { storeName: '洋湖水街-优衣库(2F)', biz: '洋湖水街', category: '服饰', visitCount: 8260, memberCount: 3860, amount: 318000, avgOrderAmount: 128 },
  { storeName: '洋湖水街-华为体验店(1F)', biz: '洋湖水街', category: '数码', visitCount: 3260, memberCount: 1680, amount: 386000, avgOrderAmount: 428 },
  { storeName: '洋湖水街-喜茶(1F)', biz: '洋湖水街', category: '餐饮', visitCount: 10240, memberCount: 4860, amount: 146000, avgOrderAmount: 24 },
  { storeName: '天心阁古玩城-茶颜悦色(1F)', biz: '天心阁古玩城', category: '餐饮', visitCount: 12860, memberCount: 6240, amount: 168000, avgOrderAmount: 18 },
  { storeName: '洋湖水街-中影国际影城(4F)', biz: '洋湖水街', category: '娱乐', visitCount: 5620, memberCount: 2680, amount: 198000, avgOrderAmount: 76 },
  { storeName: '洋湖水街-耐克(2F)', biz: '洋湖水街', category: '服饰', visitCount: 6840, memberCount: 3120, amount: 265000, avgOrderAmount: 165 },
  { storeName: '天心阁古玩城-金逸影城(3F)', biz: '天心阁古玩城', category: '娱乐', visitCount: 5240, memberCount: 2460, amount: 186000, avgOrderAmount: 68 },
  { storeName: '洋湖水街-屈臣氏(1F)', biz: '洋湖水街', category: '零售', visitCount: 4280, memberCount: 2260, amount: 98000, avgOrderAmount: 58 },
  { storeName: '洋湖水街-名创优品(2F)', biz: '洋湖水街', category: '零售', visitCount: 5240, memberCount: 2860, amount: 86000, avgOrderAmount: 36 },
  { storeName: '天心阁古玩城-名创优品(1F)', biz: '天心阁古玩城', category: '零售', visitCount: 4360, memberCount: 2380, amount: 72000, avgOrderAmount: 34 },
]);

const filteredData = computed(() => {
  const t = Number(filter.threshold) || 0;
  return tableData.value
    .filter((r: any) => {
      if (filter.biz && r.biz !== filter.biz) return false;
      if (r.visitCount < t) return false;
      return true;
    })
    .sort((a: any, b: any) => b.visitCount - a.visitCount);
});

const sumMemberCount = computed(() => filteredData.value.reduce((s: number, r: any) => s + r.memberCount, 0));
const sumAmount = computed(() => filteredData.value.reduce((s: number, r: any) => s + r.amount, 0).toLocaleString());

function heatLevel(count: number): string {
  if (count >= 10000) return '极高热度';
  if (count >= 5000) return '高热热度';
  return '中高热度';
}
function heatTag(count: number): 'danger' | 'warning' | 'primary' {
  if (count >= 10000) return 'danger';
  if (count >= 5000) return 'warning';
  return 'primary';
}
function handleSearch() { loading.value = true; setTimeout(() => (loading.value = false), 300); page.value = 1; }
function handleReset() { filter.biz = ''; filter.threshold = 3; filter.dateRange = ''; handleSearch(); }
function handleExport() { ElMessage.success('导出成功'); }
</script>

<style scoped>
.page-container { padding: 16px; background: #f5f7fa; min-height: 100% }
.page-title { font-size: 18px; font-weight: 600; color: #303133; margin: 0 0 4px }
.page-subtitle { font-size: 12px; color: #909399; margin: 0 0 16px }
.guide-card { border-radius: 8px; margin-bottom: 12px }
.guide-header { display: flex; align-items: center; justify-content: space-between; cursor: pointer; padding: 12px 16px }
.guide-title { font-size: 14px; font-weight: 600; color: #409eff; display: flex; align-items: center; gap: 6px }
.guide-toggle { color: #909399 }
.guide-body { padding: 12px 16px 16px; border-top: 1px solid #eef0f3 }
.stat-row { margin-bottom: 12px }
.stat-card { border-radius: 8px; overflow: hidden }
.stat-card-content { display: flex; align-items: center; gap: 12px; padding: 14px 18px }
.stat-num { font-size: 22px; font-weight: 700; color: #303133 }
.stat-label { font-size: 12px; color: #606266; margin-top: 2px }
.stat-primary { background: linear-gradient(135deg, #eef2ff, #e0e7ff) }
.stat-success { background: linear-gradient(135deg, #ecfdf5, #d1fae5) }
.stat-warning { background: linear-gradient(135deg, #fffbeb, #fef3c7) }
.stat-danger { background: linear-gradient(135deg, #fef2f2, #fee2e2) }
.filter-bar { padding: 8px 12px 0; background: #fafbfc; border-radius: 6px; margin-bottom: 12px; border: 1px solid #eef0f3 }
.action-bar { display: flex; gap: 10px; padding: 12px 0 }
.main-card { border-radius: 8px }
.pagination-container { padding: 16px 0 0; display: flex; justify-content: flex-end }
.money { color: #f59e0b; font-weight: 600 }
.rank { display: inline-flex; align-items: center; justify-content: center; width: 26px; height: 26px; border-radius: 50%; font-weight: 700; color: #fff; background: #909399 }
.rank-1 { background: linear-gradient(135deg, #f59e0b, #fbbf24) }
.rank-2 { background: linear-gradient(135deg, #94a3b8, #cbd5e1) }
.rank-3 { background: linear-gradient(135deg, #b45309, #d97706) }
</style>
