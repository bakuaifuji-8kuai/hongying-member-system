<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">成长值有效期规则</h2>
      <p class="page-subtitle">配置成长值的有效期和过期清零规则</p>
    </div>

    <el-row :gutter="12" class="stat-row">
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-primary">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Clock'" /></el-icon>
            <div>
              <div class="stat-num">1年</div>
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
              <div class="stat-num">3</div>
              <div class="stat-label">生效规则</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-warning">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Trash'" /></el-icon>
            <div>
              <div class="stat-num">2,840</div>
              <div class="stat-label">本月已过期</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-danger">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'User'" /></el-icon>
            <div>
              <div class="stat-num">860</div>
              <div class="stat-label">受影响会员</div>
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
      
      <div class="action-bar">
        <el-button type="primary" @click="handleAdd"><el-icon><Plus /></el-icon>新增</el-button>
        <el-button type="success" @click="handleExport"><el-icon><Download /></el-icon>导出</el-button>
      </div>
      <el-table :data="filteredData" v-loading="loading" stripe border>
        <el-table-column type="index" label="#" width="55" align="center" /><el-table-column prop="ruleName" label="规则名称" min-width="140" show-overflow-tooltip /><el-table-column prop="scope" label="适用范围" min-width="120" show-overflow-tooltip /><el-table-column prop="validity" label="有效期" min-width="110" show-overflow-tooltip /><el-table-column prop="extent" label="过期清零方式" min-width="130" show-overflow-tooltip /><el-table-column prop="levelDowngrade" label="影响等级" min-width="110" show-overflow-tooltip /><el-table-column prop="effectiveTime" label="生效时间" min-width="170" show-overflow-tooltip /><el-table-column label="状态" width="100" align="center">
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

    <el-dialog v-model="editVisible" :title="isEdit ? '编辑规则' : '新增规则'" width="560px">
      <el-form :model="editForm" label-width="110px">
        <el-form-item label="规则名称"><el-input v-model="editForm.ruleName" placeholder="请输入规则名称" /></el-form-item>
        <el-form-item label="适用范围"><el-input v-model="editForm.scope" placeholder="如：全部会员 / 金卡及以上" /></el-form-item>
        <el-form-item label="有效期"><el-input v-model="editForm.validity" placeholder="如：获得后1年 / 永久有效" /></el-form-item>
        <el-form-item label="过期清零方式"><el-input v-model="editForm.extent" placeholder="如：清零全部过期成长值" /></el-form-item>
        <el-form-item label="影响等级"><el-input v-model="editForm.levelDowngrade" placeholder="如：自动降级 / 不降级" /></el-form-item>
        <el-form-item label="生效时间"><el-input v-model="editForm.effectiveTime" placeholder="如：2026-01-01 00:00" /></el-form-item>
        <el-form-item label="状态">
          <el-select v-model="editForm.status" style="width:100%">
            <el-option label="已生效" value="已生效" />
            <el-option label="待生效" value="待生效" />
            <el-option label="已失效" value="已失效" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveEdit">保存</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailVisible" title="详情" width="640px">
      <el-descriptions :column="2" border v-if="currentRow">
        <el-descriptions-item label="规则名称">{{ currentRow.ruleName }}</el-descriptions-item>
        <el-descriptions-item label="适用范围">{{ currentRow.scope }}</el-descriptions-item>
        <el-descriptions-item label="有效期">{{ currentRow.validity }}</el-descriptions-item>
        <el-descriptions-item label="过期清零方式">{{ currentRow.extent }}</el-descriptions-item>
        <el-descriptions-item label="影响等级">{{ currentRow.levelDowngrade }}</el-descriptions-item>
        <el-descriptions-item label="生效时间">{{ currentRow.effectiveTime }}</el-descriptions-item>
      </el-descriptions>
      <template #footer><el-button @click="detailVisible = false">关闭</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';

// ---------- localStorage 持久化 ----------
const LS_GROWTH_VALIDITY = 'lw_growth_validity';
function loadLS<T>(key: string, fallback: T): T {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
}
function saveLS<T>(key: string, value: T) { localStorage.setItem(key, JSON.stringify(value)); }
function persist() { saveLS(LS_GROWTH_VALIDITY, tableData.value); }

const loading = ref(false);
const page = ref(1); const pageSize = ref(10);

const filter = reactive({

});

const DEFAULT_VALIDITY_RULES: any[] = [
    {"ruleName":"普通会员成长值规则","scope":"全部会员","validity":"获得后1年","extent":"清零全部过期成长值","levelDowngrade":"自动降级","effectiveTime":"2026-01-01 00:00","status":"已生效"},
    {"ruleName":"金卡及以上延长规则","scope":"金卡及以上","validity":"获得后2年","extent":"按月比例清零","levelDowngrade":"不降级","effectiveTime":"2026-01-01 00:00","status":"已生效"},
    {"ruleName":"钻石会员永久规则","scope":"钻石会员","validity":"永久有效","extent":"永不过期","levelDowngrade":"不降级","effectiveTime":"2026-01-01 00:00","status":"已生效"},
    {"ruleName":"新会员保护规则","scope":"注册6个月内","validity":"注册满6个月起算","extent":"顺延至6个月后","levelDowngrade":"保护期不降级","effectiveTime":"2026-06-01 00:00","status":"已生效"}
];
const tableData = ref<any[]>(loadLS(LS_GROWTH_VALIDITY, DEFAULT_VALIDITY_RULES));

const filteredData = computed(() => {
  return tableData.value.filter((r: any) => {
    
    
    return true;
  });
});
const detailVisible = ref(false);
const currentRow = ref<any>(null);

// 简易编辑弹窗
const editVisible = ref(false);
const isEdit = ref(false);
const editForm = reactive<Record<string, any>>({
  ruleName: '', scope: '', validity: '', extent: '', levelDowngrade: '', effectiveTime: '', status: '已生效'
});
function openAdd() {
  isEdit.value = false;
  Object.assign(editForm, { ruleName: '', scope: '', validity: '', extent: '', levelDowngrade: '', effectiveTime: '', status: '已生效' });
  editVisible.value = true;
}
function openEdit(row: any) {
  isEdit.value = true;
  Object.assign(editForm, { ...row });
  editVisible.value = true;
}
function handleSaveEdit() {
  if (!editForm.ruleName) { ElMessage.warning('规则名称不能为空'); return; }
  if (isEdit.value) {
    const idx = tableData.value.findIndex(r => r.ruleName === editForm.ruleName);
    if (idx >= 0) tableData.value.splice(idx, 1, { ...editForm });
  } else {
    tableData.value.push({ ...editForm });
  }
  persist();
  editVisible.value = false;
  ElMessage.success(isEdit.value ? '已保存' : '已新增');
}

function statusTag(s: string): 'success'|'warning'|'danger'|'info'|'primary' {
  return ({'进行中':'success','正常':'success','已生效':'success','已发布':'success','启用':'success','未开始':'warning','待审核':'warning','待生效':'warning','已结束':'info','已失效':'info','已关闭':'info','已驳回':'danger','冻结':'danger','注销':'danger','正常':'success'} as any)[s] || 'info';
}
function handleSearch(){ loading.value=true; setTimeout(()=>loading.value=false,300); page.value=1; }
function handleReset(){ ; handleSearch(); }
function handleAdd(){ openAdd(); }
function handleExport(){ ElMessage.success('导出成功'); }
function handleView(r:any){ currentRow.value=r; detailVisible.value=true; }
function handleEdit(r:any){ openEdit(r); }
function handleDel(r:any){
  ElMessageBox.confirm(`确认删除「${r.ruleName}」？`, '提示', { type: 'warning' }).then(() => {
    tableData.value = tableData.value.filter(x => x !== r);
    persist();
    ElMessage.success('已删除');
  }).catch(() => {});
}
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
