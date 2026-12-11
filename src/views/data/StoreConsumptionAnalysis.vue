<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">店铺消费分析</h2>
      <p class="page-subtitle">分析各店铺的消费情况，识别高频消费会员与常去店铺会员，辅助运营决策</p>
    </div>

    <!-- 功能说明引导面板 -->
    <el-card shadow="never" class="guide-card">
      <div class="guide-header" @click="guideOpen = !guideOpen">
        <span class="guide-title"><el-icon><InfoFilled /></el-icon> 功能说明</span>
        <el-icon class="guide-toggle"><component :is="guideOpen ? 'ArrowUp' : 'ArrowDown'" /></el-icon>
      </div>
      <div v-show="guideOpen" class="guide-body">
        <el-steps :active="3" align-center finish-status="success" class="guide-steps">
          <el-step title="选择筛选维度" description="按商业体、高频消费店铺、常去店铺TOP3筛选" />
          <el-step title="查看店铺数据" description="查看每店的消费金额、会员数与消费频次" />
          <el-step title="识别高频会员" description="区分高频消费会员与常去店铺TOP3会员" />
        </el-steps>
        <el-alert type="info" :closable="false" class="guide-alert">
          <template #title>
            <b>「高频消费店铺」</b>与<b>「常去店铺TOP3」</b>的区别：<br />
            高频消费店铺 = 会员在该店消费次数超过阈值（如3次）的店铺；<br />
            常去店铺TOP3 = 会员消费次数排名前3的店铺（可能尚未达到高频阈值）。
          </template>
        </el-alert>
      </div>
    </el-card>

    <el-row :gutter="12" class="stat-row">
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-primary">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Shop'" /></el-icon>
            <div>
              <div class="stat-num">16</div>
              <div class="stat-label">在营店铺</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-success">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Wallet'" /></el-icon>
            <div>
              <div class="stat-num">¥4.2M</div>
              <div class="stat-label">月度消费总额</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-warning">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'User'" /></el-icon>
            <div>
              <div class="stat-num">128,560</div>
              <div class="stat-label">消费会员数</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-danger">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'TrendCharts'" /></el-icon>
            <div>
              <div class="stat-num">3.2次</div>
              <div class="stat-label">人均到店频次</div>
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
          <el-form-item label="高频消费店铺">
            <el-select v-model="filter.highFreqStore" placeholder="请选择店铺" style="width:220px" clearable filterable>
              <el-option v-for="s in storeOptions" :key="s.id" :label="s.name" :value="s.id" />
            </el-select>
          </el-form-item>
          <el-form-item label="常去店铺TOP3">
            <el-select v-model="filter.topStores" placeholder="请选择店铺(可多选)" style="width:260px" multiple clearable filterable>
              <el-option v-for="s in storeOptions" :key="s.id" :label="s.name" :value="s.id" />
            </el-select>
          </el-form-item>
          <el-form-item label="时间范围">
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
        <el-table-column type="index" label="#" width="55" align="center" />
        <el-table-column prop="storeName" label="店铺名称" min-width="200" show-overflow-tooltip />
        <el-table-column prop="biz" label="商业体" min-width="90" show-overflow-tooltip />
        <el-table-column prop="category" label="业态" min-width="90" show-overflow-tooltip />
        <el-table-column prop="consumptionAmount" label="消费金额" width="120" align="right">
          <template #default="{ row }"><span class="money">¥{{ row.consumptionAmount }}</span></template>
        </el-table-column>
        <el-table-column prop="consumptionCount" label="消费笔数" min-width="90" show-overflow-tooltip />
        <el-table-column prop="memberCount" label="消费会员数" min-width="100" show-overflow-tooltip />
        <el-table-column prop="frequentMemberCount" label="高频消费会员数" min-width="120" show-overflow-tooltip />
        <el-table-column prop="topStoreMemberCount" label="常去店铺TOP3会员数" min-width="140" show-overflow-tooltip />
        <el-table-column prop="avgOrderAmount" label="客单价" width="100" align="right">
          <template #default="{ row }"><span class="money">¥{{ row.avgOrderAmount }}</span></template>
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
import { storeList, BIZ_LIST } from '@/utils/storeData';

const loading = ref(false);
const page = ref(1);
const pageSize = ref(10);
const guideOpen = ref(true);

const storeOptions = computed(() => storeList.map((s) => ({ id: s.id, name: s.name })));

const filter = reactive({
  biz: '',
  highFreqStore: '',
  topStores: [] as string[],
  dateRange: '',
});

const tableData = ref<any[]>([
  { storeName: '洋湖水街-星巴克咖啡(1F)', biz: '洋湖水街', category: '餐饮', consumptionAmount: 286000, consumptionCount: 12480, memberCount: 5630, frequentMemberCount: 1860, topStoreMemberCount: 2340, avgOrderAmount: 42 },
  { storeName: '洋湖水街-海底捞火锅(3F)', biz: '洋湖水街', category: '餐饮', consumptionAmount: 452000, consumptionCount: 9680, memberCount: 4280, frequentMemberCount: 1520, topStoreMemberCount: 1980, avgOrderAmount: 186 },
  { storeName: '洋湖水街-优衣库(2F)', biz: '洋湖水街', category: '服饰', consumptionAmount: 318000, consumptionCount: 8260, memberCount: 3860, frequentMemberCount: 980, topStoreMemberCount: 1420, avgOrderAmount: 128 },
  { storeName: '洋湖水街-耐克(2F)', biz: '洋湖水街', category: '服饰', consumptionAmount: 265000, consumptionCount: 6840, memberCount: 3120, frequentMemberCount: 860, topStoreMemberCount: 1180, avgOrderAmount: 165 },
  { storeName: '洋湖水街-中影国际影城(4F)', biz: '洋湖水街', category: '娱乐', consumptionAmount: 198000, consumptionCount: 5620, memberCount: 2680, frequentMemberCount: 720, topStoreMemberCount: 960, avgOrderAmount: 76 },
  { storeName: '洋湖水街-喜茶(1F)', biz: '洋湖水街', category: '餐饮', consumptionAmount: 146000, consumptionCount: 10240, memberCount: 4860, frequentMemberCount: 1380, topStoreMemberCount: 1860, avgOrderAmount: 24 },
  { storeName: '洋湖水街-屈臣氏(1F)', biz: '洋湖水街', category: '零售', consumptionAmount: 98000, consumptionCount: 4280, memberCount: 2260, frequentMemberCount: 560, topStoreMemberCount: 780, avgOrderAmount: 58 },
  { storeName: '洋湖水街-华为体验店(1F)', biz: '洋湖水街', category: '数码', consumptionAmount: 386000, consumptionCount: 3260, memberCount: 1680, frequentMemberCount: 620, topStoreMemberCount: 840, avgOrderAmount: 428 },
  { storeName: '洋湖水街-名创优品(2F)', biz: '洋湖水街', category: '零售', consumptionAmount: 86000, consumptionCount: 5240, memberCount: 2860, frequentMemberCount: 680, topStoreMemberCount: 920, avgOrderAmount: 36 },
  { storeName: '天心阁古玩城-永辉超市(B1)', biz: '天心阁古玩城', category: '商超', consumptionAmount: 486000, consumptionCount: 18420, memberCount: 8260, frequentMemberCount: 2680, topStoreMemberCount: 3260, avgOrderAmount: 96 },
  { storeName: '天心阁古玩城-茶颜悦色(1F)', biz: '天心阁古玩城', category: '餐饮', consumptionAmount: 168000, consumptionCount: 12860, memberCount: 6240, frequentMemberCount: 1960, topStoreMemberCount: 2480, avgOrderAmount: 18 },
  { storeName: '天心阁古玩城-长沙文和友(2F)', biz: '天心阁古玩城', category: '餐饮', consumptionAmount: 356000, consumptionCount: 8860, memberCount: 3980, frequentMemberCount: 1260, topStoreMemberCount: 1720, avgOrderAmount: 82 },
  { storeName: '天心阁古玩城-金逸影城(3F)', biz: '天心阁古玩城', category: '娱乐', consumptionAmount: 186000, consumptionCount: 5240, memberCount: 2460, frequentMemberCount: 640, topStoreMemberCount: 880, avgOrderAmount: 68 },
  { storeName: '天心阁古玩城-名创优品(1F)', biz: '天心阁古玩城', category: '零售', consumptionAmount: 72000, consumptionCount: 4360, memberCount: 2380, frequentMemberCount: 560, topStoreMemberCount: 740, avgOrderAmount: 34 },
]);

const filteredData = computed(() => {
  return tableData.value.filter((r: any) => {
    if (filter.biz && r.biz !== filter.biz) return false;
    if (filter.highFreqStore && r.storeName.indexOf(storeOptions.value.find((s) => s.id === filter.highFreqStore)?.name || '') === -1) return false;
    if (filter.topStores.length > 0 && !filter.topStores.some((id) => r.storeName.indexOf(storeOptions.value.find((s) => s.id === id)?.name || '') !== -1)) return false;
    return true;
  });
});

function handleSearch() { loading.value = true; setTimeout(() => (loading.value = false), 300); page.value = 1; }
function handleReset() { filter.biz = ''; filter.highFreqStore = ''; filter.topStores = []; filter.dateRange = ''; handleSearch(); }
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
.guide-body { padding: 4px 16px 16px; border-top: 1px solid #eef0f3 }
.guide-steps { margin-bottom: 12px }
.guide-alert { margin-top: 12px }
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
</style>
