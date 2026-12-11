<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">积分批量发放明细</h2>
      <p class="page-subtitle">查看每批次积分发放的详细记录</p>
    </div>

    <el-row :gutter="12" class="stat-row">
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-primary">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Files'" /></el-icon>
            <div>
              <div class="stat-num">86</div>
              <div class="stat-label">发放批次</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-success">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Coin'" /></el-icon>
            <div>
              <div class="stat-num">1,280,560</div>
              <div class="stat-label">累计发放</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-warning">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'User'" /></el-icon>
            <div>
              <div class="stat-num">156,820</div>
              <div class="stat-label">受益会员</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-danger">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'CircleClose'" /></el-icon>
            <div>
              <div class="stat-num">2</div>
              <div class="stat-label">发放失败</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never" class="main-card">
      <div class="filter-bar">
        <el-form :inline="true" :model="filter">
          <el-form-item label="批次号">
            <el-input v-model="filter.batchNo" placeholder="请输入批次号" style="width:180px" clearable />
          </el-form-item><el-form-item label="发放类型">
            <el-input v-model="filter.type" placeholder="请输入发放类型" style="width:140px" clearable />
          </el-form-item><el-form-item label="状态">
            <el-input v-model="filter.status" placeholder="请输入状态" style="width:120px" clearable />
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
        <el-table-column type="index" label="#" width="55" align="center" /><el-table-column prop="batchNo" label="批次号" min-width="180" show-overflow-tooltip /><el-table-column prop="type" label="发放类型" min-width="110" show-overflow-tooltip /><el-table-column prop="count" label="发放人数" min-width="100" show-overflow-tooltip /><el-table-column prop="totalPoints" label="发放积分" min-width="110" show-overflow-tooltip /><el-table-column prop="creator" label="创建人" min-width="100" show-overflow-tooltip /><el-table-column prop="createTime" label="创建时间" min-width="170" show-overflow-tooltip /><el-table-column label="状态" width="100" align="center">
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
        <el-descriptions-item label="批次号">{{ currentRow.batchNo }}</el-descriptions-item>
        <el-descriptions-item label="发放类型">{{ currentRow.type }}</el-descriptions-item>
        <el-descriptions-item label="发放人数">{{ currentRow.count }}</el-descriptions-item>
        <el-descriptions-item label="发放积分">{{ currentRow.totalPoints }}</el-descriptions-item>
        <el-descriptions-item label="创建人">{{ currentRow.creator }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ currentRow.createTime }}</el-descriptions-item>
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
  batchNo: '',
  type: '',
  status: '',
  dateRange: '',
});
const tableData = ref<any[]>([
    {"batchNo":"BATCH202608310001","type":"活动发放","count":12480,"totalPoints":624000,"creator":"系统自动","createTime":"2026-08-31 00:05","status":"已完成"},
    {"batchNo":"BATCH202608300003","type":"补偿发放","count":56,"totalPoints":8600,"creator":"admin","createTime":"2026-08-30 16:20","status":"已完成"},
    {"batchNo":"BATCH202608300002","type":"手工导入","count":2800,"totalPoints":140000,"creator":"张三","createTime":"2026-08-30 10:15","status":"已完成"},
    {"batchNo":"BATCH202608290001","type":"自动发放","count":8620,"totalPoints":431000,"creator":"系统自动","createTime":"2026-08-29 00:02","status":"已完成"},
    {"batchNo":"BATCH202608150001","type":"活动发放","count":1200,"totalPoints":28600,"creator":"admin","createTime":"2026-08-15 09:30","status":"失败"}
]);
const filteredData = computed(() => {
  return tableData.value.filter((r: any) => {
    
    if(filter.batchNo && !String(r.batchNo).includes(filter.batchNo) && r.batchNo !== filter.batchNo) return false;
    if(filter.type && !String(r.type).includes(filter.type) && r.type !== filter.type) return false;
    if(filter.status && !String(r.status).includes(filter.status) && r.status !== filter.status) return false;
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
function handleReset(){ filter.batchNo=''; filter.type=''; filter.status=''; filter.dateRange=''; handleSearch(); }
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
