<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">成长值调整</h2>
      <p class="page-subtitle">手动调整会员成长值（补发、扣罚、修复等场景）</p>
    </div>

    <el-row :gutter="12" class="stat-row">
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-primary">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'TrendCharts'" /></el-icon>
            <div>
              <div class="stat-num">38</div>
              <div class="stat-label">本月调整</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-success">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'CirclePlus'" /></el-icon>
            <div>
              <div class="stat-num">+28,640</div>
              <div class="stat-label">总增加</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-warning">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'CircleMinus'" /></el-icon>
            <div>
              <div class="stat-num">-3,280</div>
              <div class="stat-label">总扣减</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-danger">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'User'" /></el-icon>
            <div>
              <div class="stat-num">1,240</div>
              <div class="stat-label">涉及会员</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never" class="main-card">
      <div class="filter-bar">
        <el-form :inline="true" :model="filter">
          <el-form-item label="会员编号">
            <el-input v-model="filter.memberId" placeholder="请输入会员编号" style="width:160px" clearable />
          </el-form-item><el-form-item label="调整类型">
            <el-input v-model="filter.type" placeholder="请输入调整类型" style="width:140px" clearable />
          </el-form-item><el-form-item label="操作人">
            <el-input v-model="filter.operator" placeholder="请输入操作人" style="width:120px" clearable />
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
        <el-table-column type="index" label="#" width="55" align="center" /><el-table-column prop="adjustNo" label="调整单号" min-width="160" show-overflow-tooltip /><el-table-column prop="memberId" label="会员编号" min-width="140" show-overflow-tooltip /><el-table-column prop="memberName" label="会员" min-width="110" show-overflow-tooltip /><el-table-column prop="type" label="调整类型" min-width="100" show-overflow-tooltip /><el-table-column prop="changeValue" label="调整值" min-width="100" show-overflow-tooltip /><el-table-column prop="beforeValue" label="调整前" min-width="100" show-overflow-tooltip /><el-table-column prop="afterValue" label="调整后" min-width="100" show-overflow-tooltip /><el-table-column prop="reason" label="调整原因" min-width="160" show-overflow-tooltip /><el-table-column prop="operator" label="操作人" min-width="100" show-overflow-tooltip /><el-table-column prop="createTime" label="操作时间" min-width="170" show-overflow-tooltip />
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
        <el-descriptions-item label="调整单号">{{ currentRow.adjustNo }}</el-descriptions-item>
        <el-descriptions-item label="会员编号">{{ currentRow.memberId }}</el-descriptions-item>
        <el-descriptions-item label="会员">{{ currentRow.memberName }}</el-descriptions-item>
        <el-descriptions-item label="调整类型">{{ currentRow.type }}</el-descriptions-item>
        <el-descriptions-item label="调整值">{{ currentRow.changeValue }}</el-descriptions-item>
        <el-descriptions-item label="调整前">{{ currentRow.beforeValue }}</el-descriptions-item>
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
  memberId: '',
  type: '',
  operator: '',
  dateRange: '',
});
const tableData = ref<any[]>([
    {"adjustNo":"GA202608310001","memberId":"M2024060078","memberName":"刘**","type":"增加","changeValue":"+500","beforeValue":12800,"afterValue":13300,"reason":"投诉补偿","operator":"admin","createTime":"2026-08-31 10:20"},
    {"adjustNo":"GA202608300003","memberId":"M2024080001","memberName":"张**","type":"扣减","changeValue":"-200","beforeValue":8620,"afterValue":8420,"reason":"违规操作扣分","operator":"张三","createTime":"2026-08-30 14:30"},
    {"adjustNo":"GA202608290001","memberId":"M2025010156","memberName":"王**","type":"修复","changeValue":"+180","beforeValue":3200,"afterValue":3380,"reason":"系统bug修复补发","operator":"系统自动","createTime":"2026-08-29 00:05"},
    {"adjustNo":"GA202608250002","memberId":"M2024060078","memberName":"刘**","type":"清零","changeValue":"-13300","beforeValue":13300,"afterValue":0,"reason":"会员注销","operator":"admin","createTime":"2026-08-25 16:00"},
    {"adjustNo":"GA202608200005","memberId":"M2025110234","memberName":"赵**","type":"增加","changeValue":"+100","beforeValue":1200,"afterValue":1300,"reason":"生日奖励","operator":"系统自动","createTime":"2026-08-20 00:02"}
]);
const filteredData = computed(() => {
  return tableData.value.filter((r: any) => {
    
    if(filter.memberId && !String(r.memberId).includes(filter.memberId) && r.memberId !== filter.memberId) return false;
    if(filter.type && !String(r.type).includes(filter.type) && r.type !== filter.type) return false;
    if(filter.operator && !String(r.operator).includes(filter.operator) && r.operator !== filter.operator) return false;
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
function handleReset(){ filter.memberId=''; filter.type=''; filter.operator=''; filter.dateRange=''; handleSearch(); }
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
