<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">积分有效期规则</h2>
      <p class="page-subtitle">配置积分获得后的有效期和过期提醒规则</p>
    </div>

    <el-row :gutter="12" class="stat-row">
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-primary">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Clock'" /></el-icon>
            <div>
              <div class="stat-num">2年</div>
              <div class="stat-label">默认有效期</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-success">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Setting'" /></el-icon>
            <div>
              <div class="stat-num">4</div>
              <div class="stat-label">生效规则</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-warning">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Bell'" /></el-icon>
            <div>
              <div class="stat-num">30/15/3</div>
              <div class="stat-label">提醒天数(天前)</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-danger">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Trash'" /></el-icon>
            <div>
              <div class="stat-num">12,840</div>
              <div class="stat-label">近30天过期</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never" class="main-card">
      <div class="filter-bar">
        <el-form :inline="true" :model="filter">
          
          <el-form-item>
            <el-button type="primary" @click="handleSearch">筛选</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      
      <el-tabs v-model="activeTab" class="content-tabs">
        <el-tab-pane label="全部" name="全部" />
        <el-tab-pane label="已生效" name="已生效" />
        <el-tab-pane label="待生效" name="待生效" />
      </el-tabs>
      <div class="action-bar">
        <el-button type="primary" @click="handleAdd"><el-icon><Plus /></el-icon>新增</el-button>
        <el-button type="success" @click="handleExport"><el-icon><Download /></el-icon>导出</el-button>
      </div>
      <el-table :data="filteredData" v-loading="loading" stripe border>
        <el-table-column type="index" label="#" width="55" align="center" /><el-table-column prop="ruleName" label="规则名称" min-width="140" show-overflow-tooltip /><el-table-column prop="scope" label="适用范围" min-width="120" show-overflow-tooltip /><el-table-column prop="validity" label="有效期" min-width="110" show-overflow-tooltip /><el-table-column prop="warningDays" label="提前提醒(天)" min-width="130" show-overflow-tooltip /><el-table-column prop="autoExtend" label="自动续期" min-width="100" show-overflow-tooltip /><el-table-column prop="priority" label="优先级" min-width="90" show-overflow-tooltip /><el-table-column prop="effectiveTime" label="生效时间" min-width="170" show-overflow-tooltip /><el-table-column label="状态" width="100" align="center">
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
        <el-descriptions-item label="规则名称">{{ currentRow.ruleName }}</el-descriptions-item>
        <el-descriptions-item label="适用范围">{{ currentRow.scope }}</el-descriptions-item>
        <el-descriptions-item label="有效期">{{ currentRow.validity }}</el-descriptions-item>
        <el-descriptions-item label="提前提醒(天)">{{ currentRow.warningDays }}</el-descriptions-item>
        <el-descriptions-item label="自动续期">{{ currentRow.autoExtend }}</el-descriptions-item>
        <el-descriptions-item label="优先级">{{ currentRow.priority }}</el-descriptions-item>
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
const activeTab = ref('全部')
const filter = reactive({

});
const tableData = ref<any[]>([
    {"ruleName":"普通会员默认规则","scope":"全部门店","validity":"获得后2年","warningDays":"30,15,3","autoExtend":"支持消费续期","priority":"1","effectiveTime":"2026-01-01 00:00","status":"已生效"},
    {"ruleName":"金卡会员延长规则","scope":"金卡及以上","validity":"获得后3年","warningDays":"30,15,7","autoExtend":"支持消费续期","priority":"2","effectiveTime":"2026-01-01 00:00","status":"已生效"},
    {"ruleName":"钻石会员永久规则","scope":"钻石会员","validity":"永久有效","warningDays":"无","autoExtend":"无需续期","priority":"3","effectiveTime":"2026-01-01 00:00","status":"已生效"},
    {"ruleName":"活动发放积分规则","scope":"活动积分","validity":"获得后1年","warningDays":"30,15","autoExtend":"不支持","priority":"4","effectiveTime":"2026-06-01 00:00","status":"已生效"},
    {"ruleName":"新注册赠积分规则","scope":"新会员注册积分","validity":"获得后6个月","warningDays":"15,7","autoExtend":"不支持","priority":"5","effectiveTime":"2026-09-01 00:00","status":"待生效"}
]);
const filteredData = computed(() => {
  return tableData.value.filter((r: any) => {
    if(activeTab.value !== '全部' && r.status !== activeTab.value) return false;
    
    return true;
  });
});
const detailVisible = ref(false);
const currentRow = ref<any>(null);
function statusTag(s: string): 'success'|'warning'|'danger'|'info'|'primary' {
  return ({'进行中':'success','正常':'success','已生效':'success','已发布':'success','启用':'success','未开始':'warning','待审核':'warning','待生效':'warning','已结束':'info','已失效':'info','已关闭':'info','已驳回':'danger','冻结':'danger','注销':'danger','正常':'success'} as any)[s] || 'info';
}
function handleSearch(){ loading.value=true; setTimeout(()=>loading.value=false,300); page.value=1; }
function handleReset(){ ; handleSearch(); }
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
