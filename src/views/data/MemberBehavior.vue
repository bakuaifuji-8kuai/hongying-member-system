<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">会员行为分析</h2>
      <p class="page-subtitle">分析会员浏览、点击、消费等行为数据，助力精细化运营</p>
    </div>

    <el-row :gutter="12" class="stat-row">
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-primary">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'User'" /></el-icon>
            <div>
              <div class="stat-num">128,560</div>
              <div class="stat-label">会员总数</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-success">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'View'" /></el-icon>
            <div>
              <div class="stat-num">46,820</div>
              <div class="stat-label">月活跃会员</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-warning">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'TrendCharts'" /></el-icon>
            <div>
              <div class="stat-num">3.2次/日</div>
              <div class="stat-label">人均访问</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-danger">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Wallet'" /></el-icon>
            <div>
              <div class="stat-num">¥2,480</div>
              <div class="stat-label">客单价</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never" class="main-card">
      <div class="filter-bar">
        <el-form :inline="true" :model="filter">
          <el-form-item label="商业体">
            <el-input v-model="filter.mall" placeholder="请输入商业体" style="width:120px" clearable />
          </el-form-item><el-form-item label="会员等级">
            <el-input v-model="filter.level" placeholder="请输入会员等级" style="width:120px" clearable />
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
        <el-table-column type="index" label="#" width="55" align="center" /><el-table-column prop="memberId" label="会员编号" min-width="140" show-overflow-tooltip /><el-table-column prop="name" label="会员姓名" min-width="110" show-overflow-tooltip /><el-table-column prop="level" label="等级" min-width="90" show-overflow-tooltip /><el-table-column prop="visitCount" label="访问次数" min-width="100" show-overflow-tooltip /><el-table-column prop="orderCount" label="订单数" min-width="90" show-overflow-tooltip /><el-table-column prop="totalAmount" label="消费总额" width="110" align="right">
          <template #default="{ row }"><span class="money">¥{{ row.totalAmount }}</span></template>
        </el-table-column><el-table-column prop="lastVisit" label="最近访问" min-width="120" show-overflow-tooltip /><el-table-column prop="behavior" label="主要行为" min-width="180" show-overflow-tooltip />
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
        <el-descriptions-item label="会员姓名">{{ currentRow.name }}</el-descriptions-item>
        <el-descriptions-item label="等级">{{ currentRow.level }}</el-descriptions-item>
        <el-descriptions-item label="访问次数">{{ currentRow.visitCount }}</el-descriptions-item>
        <el-descriptions-item label="订单数">{{ currentRow.orderCount }}</el-descriptions-item>
        <el-descriptions-item label="消费总额">{{ currentRow.totalAmount }}</el-descriptions-item>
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
  mall: '',
  level: '',
  dateRange: '',
});
const tableData = ref<any[]>([
    {"memberId":"M2024080001","name":"张**","level":"钻石","visitCount":156,"orderCount":28,"totalAmount":48620,"lastVisit":"2026-08-28","behavior":"优惠券领取、积分兑换"},
    {"memberId":"M2024080023","name":"李**","level":"金卡","visitCount":98,"orderCount":15,"totalAmount":18200,"lastVisit":"2026-08-30","behavior":"停车缴费、活动参与"},
    {"memberId":"M2025010156","name":"王**","level":"银卡","visitCount":56,"orderCount":8,"totalAmount":6800,"lastVisit":"2026-08-25","behavior":"商品浏览、签到"},
    {"memberId":"M2026030089","name":"陈**","level":"普通","visitCount":23,"orderCount":2,"totalAmount":480,"lastVisit":"2026-07-10","behavior":"新注册，首次消费"},
    {"memberId":"M2024060078","name":"刘**","level":"钻石","visitCount":210,"orderCount":42,"totalAmount":86500,"lastVisit":"2026-08-31","behavior":"高频消费会员"},
    {"memberId":"M2025110234","name":"赵**","level":"金卡","visitCount":112,"orderCount":19,"totalAmount":25600,"lastVisit":"2026-08-29","behavior":"满减活动参与"}
]);
const filteredData = computed(() => {
  return tableData.value.filter((r: any) => {
    
    if(filter.mall && !String(r.mall).includes(filter.mall) && r.mall !== filter.mall) return false;
    if(filter.level && !String(r.level).includes(filter.level) && r.level !== filter.level) return false;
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
function handleReset(){ filter.mall=''; filter.level=''; filter.dateRange=''; handleSearch(); }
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
