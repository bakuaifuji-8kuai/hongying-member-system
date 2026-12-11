<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">活动效果分析</h2>
      <p class="page-subtitle">多维度对比不同活动的投入产出比，辅助运营决策</p>
    </div>

    <el-row :gutter="12" class="stat-row">
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-primary">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'DataAnalysis'" /></el-icon>
            <div>
              <div class="stat-num">12</div>
              <div class="stat-label">近30天活动</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-success">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Wallet'" /></el-icon>
            <div>
              <div class="stat-num">¥2.8M</div>
              <div class="stat-label">活动带动GMV</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-warning">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'TrendCharts'" /></el-icon>
            <div>
              <div class="stat-num">236%</div>
              <div class="stat-label">平均ROI</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-danger">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'User'" /></el-icon>
            <div>
              <div class="stat-num">58.6%</div>
              <div class="stat-label">拉新占比</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never" class="main-card">
      <div class="filter-bar">
        <el-form :inline="true" :model="filter">
          <el-form-item label="活动名称">
            <el-input v-model="filter.name" placeholder="请输入活动名称" style="width:200px" clearable />
          </el-form-item><el-form-item label="活动类型">
            <el-input v-model="filter.type" placeholder="请输入活动类型" style="width:120px" clearable />
          </el-form-item><el-form-item label="时间范围">
            <el-date-picker v-model="filter.dateRange" type="daterange" range-separator="至" start-placeholder="开始" end-placeholder="结束" value-format="YYYY-MM-DD" style="width:240px" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">筛选</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      
      <div class="action-bar">
        <el-button type="primary" @click="handleAdd"><el-icon><Plus /></el-icon>新增</el-button>
        <el-button type="success" @click="handleExport"><el-icon><Download /></el-icon>导出</el-button>
      </div>
      <el-table :data="filteredData" v-loading="loading" stripe border>
        <el-table-column type="index" label="#" width="55" align="center" /><el-table-column prop="name" label="活动名称" min-width="140" show-overflow-tooltip /><el-table-column prop="type" label="类型" min-width="100" show-overflow-tooltip /><el-table-column prop="budget" label="投入预算" width="110" align="right">
          <template #default="{ row }"><span class="money">¥{{ row.budget }}</span></template>
        </el-table-column><el-table-column prop="gmv" label="带动GMV" width="120" align="right">
          <template #default="{ row }"><span class="money">¥{{ row.gmv }}</span></template>
        </el-table-column><el-table-column prop="roi" label="ROI" min-width="90" show-overflow-tooltip /><el-table-column prop="newUsers" label="拉新人数" min-width="100" show-overflow-tooltip /><el-table-column prop="participants" label="参与人数" min-width="100" show-overflow-tooltip /><el-table-column prop="conversion" label="转化率" min-width="100" show-overflow-tooltip /><el-table-column label="状态" width="90" align="center">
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
        <el-descriptions-item label="投入预算">{{ currentRow.budget }}</el-descriptions-item>
        <el-descriptions-item label="带动GMV">{{ currentRow.gmv }}</el-descriptions-item>
        <el-descriptions-item label="ROI">{{ currentRow.roi }}</el-descriptions-item>
        <el-descriptions-item label="拉新人数">{{ currentRow.newUsers }}</el-descriptions-item>
      </el-descriptions>
      <template #footer><el-button @click="detailVisible = false">关闭</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
const loading = ref(false);
const page = ref(1); const pageSize = ref(10);

const filter = reactive({
  name: '',
  type: '',
  dateRange: '',
});
const tableData = ref<any[]>([
    {"name":"满100送50积分","type":"积分","budget":56000,"gmv":186000,"roi":"332%","newUsers":1240,"participants":32450,"conversion":"25.8%","status":"进行中"},
    {"name":"七夕抽奖","type":"抽奖","budget":28000,"gmv":82000,"roi":"293%","newUsers":560,"participants":12380,"conversion":"14.3%","status":"进行中"},
    {"name":"春节3倍积分","type":"积分","budget":32000,"gmv":96000,"roi":"300%","newUsers":420,"participants":18400,"conversion":"19.1%","status":"已结束"},
    {"name":"端午签到","type":"抽奖","budget":8000,"gmv":18000,"roi":"225%","newUsers":120,"participants":8120,"conversion":"15.5%","status":"已结束"},
    {"name":"新人50元券","type":"优惠券","budget":62000,"gmv":256000,"roi":"413%","newUsers":3200,"participants":12400,"conversion":"72.2%","status":"进行中"}
]);
const filteredData = computed(() => {
  return tableData.value.filter((r: any) => {
    
    if(filter.name && !String(r.name).includes(filter.name) && r.name !== filter.name) return false;
    if(filter.type && !String(r.type).includes(filter.type) && r.type !== filter.type) return false;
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
function handleReset(){ filter.name=''; filter.type=''; filter.dateRange=''; handleSearch(); }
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
