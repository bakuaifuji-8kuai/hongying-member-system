<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">消息管理</h2>
      <p class="page-subtitle">管理系统公告、营销消息、会员通知的发送与模板</p>
    </div>

    <el-row :gutter="12" class="stat-row">
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-primary">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Bell'" /></el-icon>
            <div>
              <div class="stat-num">86</div>
              <div class="stat-label">消息模板</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-success">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Promotion'" /></el-icon>
            <div>
              <div class="stat-num">12</div>
              <div class="stat-label">今日发送</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-warning">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Reading'" /></el-icon>
            <div>
              <div class="stat-num">56,820</div>
              <div class="stat-label">累计发送</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-danger">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'ChatLineSquare'" /></el-icon>
            <div>
              <div class="stat-num">89.6%</div>
              <div class="stat-label">阅读率</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never" class="main-card">
      <div class="filter-bar">
        <el-form :inline="true" :model="filter">
          <el-form-item label="消息标题">
            <el-input v-model="filter.title" placeholder="请输入消息标题" style="width:200px" clearable />
          </el-form-item><el-form-item label="类型">
            <el-input v-model="filter.type" placeholder="请输入类型" style="width:120px" clearable />
          </el-form-item><el-form-item label="状态">
            <el-input v-model="filter.status" placeholder="请输入状态" style="width:120px" clearable />
          </el-form-item><el-form-item label="发送时间">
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
        <el-tab-pane label="已发送" name="已发送" />
        <el-tab-pane label="待发送" name="待发送" />
        <el-tab-pane label="草稿" name="草稿" />
      </el-tabs>
      <div class="action-bar">
        <el-button type="primary" @click="handleAdd"><el-icon><Plus /></el-icon>新增</el-button>
        <el-button type="success" @click="handleExport"><el-icon><Download /></el-icon>导出</el-button>
      </div>
      <el-table :data="filteredData" v-loading="loading" stripe border>
        <el-table-column type="index" label="#" width="55" align="center" /><el-table-column prop="title" label="消息标题" min-width="140" show-overflow-tooltip /><el-table-column prop="type" label="类型" min-width="110" show-overflow-tooltip /><el-table-column prop="channel" label="发送渠道" min-width="140" show-overflow-tooltip /><el-table-column prop="target" label="发送对象" min-width="120" show-overflow-tooltip /><el-table-column prop="sendTime" label="发送时间" min-width="170" show-overflow-tooltip /><el-table-column prop="readRate" label="阅读率" min-width="100" show-overflow-tooltip /><el-table-column label="状态" width="100" align="center">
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
        <el-descriptions-item label="消息标题">{{ currentRow.title }}</el-descriptions-item>
        <el-descriptions-item label="类型">{{ currentRow.type }}</el-descriptions-item>
        <el-descriptions-item label="发送渠道">{{ currentRow.channel }}</el-descriptions-item>
        <el-descriptions-item label="发送对象">{{ currentRow.target }}</el-descriptions-item>
        <el-descriptions-item label="发送时间">{{ currentRow.sendTime }}</el-descriptions-item>
        <el-descriptions-item label="阅读率">{{ currentRow.readRate }}</el-descriptions-item>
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
  title: '',
  type: '',
  status: '',
  dateRange: '',
});
const tableData = ref<any[]>([
    {"title":"【洋湖水街】七夕满200送50积分","type":"营销推送","channel":"微信公众号+小程序","target":"全部会员","sendTime":"2026-08-01 09:00","readRate":"92.3%","status":"已发送"},
    {"title":"系统升级通知","type":"系统公告","channel":"站内信","target":"全部会员","sendTime":"2026-07-28 18:00","readRate":"88.5%","status":"已发送"},
    {"title":"您的积分即将过期","type":"会员通知","channel":"微信模板消息","target":"积分>0会员","sendTime":"2026-07-25 10:00","readRate":"76.2%","status":"已发送"},
    {"title":"中秋活动预告","type":"活动提醒","channel":"短信+小程序推送","target":"全部会员","sendTime":"-","readRate":"-","status":"待发送"},
    {"title":"会员生日祝福","type":"会员通知","channel":"微信+短信","target":"生日当月会员","sendTime":"每日自动","readRate":"95.1%","status":"已发送"},
    {"title":"停车优惠券到账提醒","type":"营销推送","channel":"微信模板消息","target":"参与停车活动会员","sendTime":"2026-07-20 14:30","readRate":"81.4%","status":"已发送"}
]);
const filteredData = computed(() => {
  return tableData.value.filter((r: any) => {
    if(activeTab.value !== '全部' && r.status !== activeTab.value) return false;
    if(filter.title && !String(r.title).includes(filter.title) && r.title !== filter.title) return false;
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
function handleReset(){ filter.title=''; filter.type=''; filter.status=''; filter.dateRange=''; handleSearch(); }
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
