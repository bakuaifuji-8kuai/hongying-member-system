<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">优惠券行为分析</h2>
      <p class="page-subtitle">分析优惠券的领取、使用、转化效果</p>
    </div>

    <el-row :gutter="12" class="stat-row">
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-primary">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Ticket'" /></el-icon>
            <div>
              <div class="stat-num">38</div>
              <div class="stat-label">活动券种</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-success">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Download'" /></el-icon>
            <div>
              <div class="stat-num">56,280</div>
              <div class="stat-label">累计领取</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-warning">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'ShoppingCart'" /></el-icon>
            <div>
              <div class="stat-num">28,140</div>
              <div class="stat-label">已使用</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-danger">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'DataAnalysis'" /></el-icon>
            <div>
              <div class="stat-num">50.0%</div>
              <div class="stat-label">使用率</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never" class="main-card">
      <div class="filter-bar">
        <el-form :inline="true" :model="filter">
          <el-form-item label="优惠券名称">
            <el-input v-model="filter.name" placeholder="请输入优惠券名称" style="width:200px" clearable />
          </el-form-item><el-form-item label="类型">
            <el-input v-model="filter.type" placeholder="请输入类型" style="width:120px" clearable />
          </el-form-item><el-form-item label="状态">
            <el-input v-model="filter.status" placeholder="请输入状态" style="width:120px" clearable />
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
        <el-table-column type="index" label="#" width="55" align="center" /><el-table-column prop="name" label="优惠券名称" min-width="140" show-overflow-tooltip /><el-table-column prop="type" label="类型" min-width="100" show-overflow-tooltip /><el-table-column prop="faceValue" label="面值" min-width="90" show-overflow-tooltip /><el-table-column prop="condition" label="使用条件" min-width="120" show-overflow-tooltip /><el-table-column prop="claimed" label="已领取" min-width="90" show-overflow-tooltip /><el-table-column prop="used" label="已使用" min-width="90" show-overflow-tooltip /><el-table-column prop="usageRate" label="使用率" min-width="100" show-overflow-tooltip /><el-table-column prop="avgOrder" label="平均客单提升" min-width="110" show-overflow-tooltip /><el-table-column label="状态" width="90" align="center">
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
        <el-descriptions-item label="优惠券名称">{{ currentRow.name }}</el-descriptions-item>
        <el-descriptions-item label="类型">{{ currentRow.type }}</el-descriptions-item>
        <el-descriptions-item label="面值">{{ currentRow.faceValue }}</el-descriptions-item>
        <el-descriptions-item label="使用条件">{{ currentRow.condition }}</el-descriptions-item>
        <el-descriptions-item label="已领取">{{ currentRow.claimed }}</el-descriptions-item>
        <el-descriptions-item label="已使用">{{ currentRow.used }}</el-descriptions-item>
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
  status: '',
});
const tableData = ref<any[]>([
    {"name":"新人专享50元券","type":"满减券","faceValue":"50元","condition":"满200可用","claimed":12400,"used":8960,"usageRate":"72.2%","avgOrder":"+¥186","status":"进行中"},
    {"name":"满200减30","type":"满减券","faceValue":"30元","condition":"满200可用","claimed":28600,"used":12800,"usageRate":"44.8%","avgOrder":"+¥142","status":"进行中"},
    {"name":"停车5元抵扣券","type":"停车券","faceValue":"5元","condition":"无门槛","claimed":15280,"used":14620,"usageRate":"95.7%","avgOrder":"+¥8","status":"进行中"},
    {"name":"女装8折券","type":"折扣券","faceValue":"8折","condition":"限女装","claimed":6400,"used":3280,"usageRate":"51.3%","avgOrder":"+¥96","status":"已结束"},
    {"name":"会员日专属券","type":"品类券","faceValue":"20元","condition":"满100可用","claimed":9820,"used":5680,"usageRate":"57.8%","avgOrder":"+¥158","status":"进行中"}
]);
const filteredData = computed(() => {
  return tableData.value.filter((r: any) => {
    
    if(filter.name && !String(r.name).includes(filter.name) && r.name !== filter.name) return false;
    if(filter.type && !String(r.type).includes(filter.type) && r.type !== filter.type) return false;
    if(filter.status && !String(r.status).includes(filter.status) && r.status !== filter.status) return false;
    return true;
  });
});
const detailVisible = ref(false);
const currentRow = ref<any>(null);
function statusTag(s: string): 'success'|'warning'|'danger'|'info'|'primary' {
  return ({'进行中':'success','正常':'success','已生效':'success','已发布':'success','启用':'success','未开始':'warning','待审核':'warning','待生效':'warning','已结束':'info','已失效':'info','已关闭':'info','已驳回':'danger','冻结':'danger','注销':'danger','正常':'success'} as any)[s] || 'info';
}
function handleSearch(){ loading.value=true; setTimeout(()=>loading.value=false,300); page.value=1; }
function handleReset(){ filter.name=''; filter.type=''; filter.status=''; handleSearch(); }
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
