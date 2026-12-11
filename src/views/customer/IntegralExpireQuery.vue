<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">积分过期查询</h2>
      <p class="page-subtitle">查询即将过期和已过期的积分明细，支持提前处理</p>
    </div>

    <el-row :gutter="12" class="stat-row">
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-primary">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Clock'" /></el-icon>
            <div>
              <div class="stat-num">86,420</div>
              <div class="stat-label">30天内过期</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-success">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Bell'" /></el-icon>
            <div>
              <div class="stat-num">42,680</div>
              <div class="stat-label">已提醒会员</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-warning">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Trash'" /></el-icon>
            <div>
              <div class="stat-num">12,840</div>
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
              <div class="stat-num">12,480</div>
              <div class="stat-label">涉及会员数</div>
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
          </el-form-item><el-form-item label="过期类型">
            <el-input v-model="filter.expireType" placeholder="请输入过期类型" style="width:120px" clearable />
          </el-form-item><el-form-item label="过期时间">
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
        <el-tab-pane label="30天内过期" name="30天内过期" />
        <el-tab-pane label="7天内过期" name="7天内过期" />
        <el-tab-pane label="已过期" name="已过期" />
      </el-tabs>
      <div class="action-bar">
        <el-button type="primary" @click="handleAdd"><el-icon><Plus /></el-icon>新增</el-button>
        <el-button type="success" @click="handleExport"><el-icon><Download /></el-icon>导出</el-button>
      </div>
      <el-table :data="filteredData" v-loading="loading" stripe border>
        <el-table-column type="index" label="#" width="55" align="center" /><el-table-column prop="memberId" label="会员编号" min-width="140" show-overflow-tooltip /><el-table-column prop="memberName" label="会员" min-width="110" show-overflow-tooltip /><el-table-column prop="expirePoints" label="过期积分" min-width="110" show-overflow-tooltip /><el-table-column prop="source" label="积分来源" min-width="140" show-overflow-tooltip /><el-table-column prop="earnTime" label="获得时间" min-width="120" show-overflow-tooltip /><el-table-column prop="expireTime" label="过期时间" min-width="120" show-overflow-tooltip /><el-table-column label="状态" width="100" align="center">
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
        <el-descriptions-item label="会员编号">{{ currentRow.memberId }}</el-descriptions-item>
        <el-descriptions-item label="会员">{{ currentRow.memberName }}</el-descriptions-item>
        <el-descriptions-item label="过期积分">{{ currentRow.expirePoints }}</el-descriptions-item>
        <el-descriptions-item label="积分来源">{{ currentRow.source }}</el-descriptions-item>
        <el-descriptions-item label="获得时间">{{ currentRow.earnTime }}</el-descriptions-item>
        <el-descriptions-item label="过期时间">{{ currentRow.expireTime }}</el-descriptions-item>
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
  memberId: '',
  expireType: '',
  dateRange: '',
});
const tableData = ref<any[]>([
    {"memberId":"M2024060078","memberName":"刘**","expirePoints":3200,"source":"满额积分活动","earnTime":"2024-09-15","expireTime":"2026-09-15","status":"即将过期"},
    {"memberId":"M2024080001","memberName":"张**","expirePoints":1860,"source":"满减活动赠送","earnTime":"2024-08-20","expireTime":"2026-09-01","status":"即将过期"},
    {"memberId":"M2025010156","memberName":"王**","expirePoints":820,"source":"签到奖励","earnTime":"2025-02-10","expireTime":"2026-09-20","status":"即将过期"},
    {"memberId":"M2024060078","memberName":"刘**","expirePoints":1280,"source":"春节3倍积分","earnTime":"2024-02-08","expireTime":"2026-08-08","status":"已过期"},
    {"memberId":"M2023050012","memberName":"赵**","expirePoints":3680,"source":"老会员补偿","earnTime":"2023-08-15","expireTime":"2026-08-15","status":"已过期"},
    {"memberId":"M2025110234","memberName":"赵**","expirePoints":560,"source":"停车缴费赠送","earnTime":"2025-09-01","expireTime":"2026-09-05","status":"即将过期"}
]);
const filteredData = computed(() => {
  return tableData.value.filter((r: any) => {
    if(activeTab.value !== '全部' && r.status !== activeTab.value) return false;
    if(filter.memberId && !String(r.memberId).includes(filter.memberId) && r.memberId !== filter.memberId) return false;
    if(filter.expireType && !String(r.expireType).includes(filter.expireType) && r.expireType !== filter.expireType) return false;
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
function handleReset(){ filter.memberId=''; filter.expireType=''; filter.dateRange=''; handleSearch(); }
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
