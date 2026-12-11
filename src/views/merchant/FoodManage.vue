<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">餐饮管理</h2>
      <p class="page-subtitle">管理餐饮业态门店的菜品、套餐和点餐数据</p>
    </div>

    <el-row :gutter="12" class="stat-row">
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-primary">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Shop'" /></el-icon>
            <div>
              <div class="stat-num">16</div>
              <div class="stat-label">餐饮门店</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-success">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Food'" /></el-icon>
            <div>
              <div class="stat-num">1,280</div>
              <div class="stat-label">在售菜品</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-warning">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Tickets'" /></el-icon>
            <div>
              <div class="stat-num">8,620</div>
              <div class="stat-label">今日订单</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never" class="stat-card stat-danger">
          <div class="stat-card-content">
            <el-icon :size="26"><component :is="'Wallet'" /></el-icon>
            <div>
              <div class="stat-num">¥286K</div>
              <div class="stat-label">今日营收</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never" class="main-card">
      <div class="filter-bar">
        <el-form :inline="true" :model="filter">
          <el-form-item label="门店名称">
            <el-input v-model="filter.store" placeholder="请输入门店名称" style="width:180px" clearable />
          </el-form-item><el-form-item label="业态">
            <el-input v-model="filter.category" placeholder="请输入业态" style="width:120px" clearable />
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
        <el-table-column type="index" label="#" width="55" align="center" /><el-table-column prop="store" label="门店名称" min-width="140" show-overflow-tooltip /><el-table-column prop="mall" label="所属商业体" min-width="110" show-overflow-tooltip /><el-table-column prop="category" label="业态" min-width="110" show-overflow-tooltip /><el-table-column prop="dishes" label="菜品数" min-width="90" show-overflow-tooltip /><el-table-column prop="todayOrder" label="今日订单" min-width="100" show-overflow-tooltip /><el-table-column prop="todayRevenue" label="今日营收" width="110" align="right">
          <template #default="{ row }"><span class="money">¥{{ row.todayRevenue }}</span></template>
        </el-table-column><el-table-column label="状态" width="100" align="center">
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
        <el-descriptions-item label="门店名称">{{ currentRow.store }}</el-descriptions-item>
        <el-descriptions-item label="所属商业体">{{ currentRow.mall }}</el-descriptions-item>
        <el-descriptions-item label="业态">{{ currentRow.category }}</el-descriptions-item>
        <el-descriptions-item label="菜品数">{{ currentRow.dishes }}</el-descriptions-item>
        <el-descriptions-item label="今日订单">{{ currentRow.todayOrder }}</el-descriptions-item>
        <el-descriptions-item label="今日营收">{{ currentRow.todayRevenue }}</el-descriptions-item>
      </el-descriptions>
      <template #footer><el-button @click="detailVisible = false">关闭</el-button></template>
    </el-dialog>

    <!-- 新增 / 编辑弹窗 -->
    <el-dialog
      v-model="editVisible"
      :title="editMode === 'add' ? '新增门店' : '编辑门店'"
      width="680px"
      append-to-body
      destroy-on-close
    >
      <el-form ref="editFormRef" :model="editForm" :rules="editRules" label-width="100px">
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="门店名称" prop="store">
              <el-input v-model="editForm.store" placeholder="请输入门店名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="所属商业体" prop="mall">
              <el-select v-model="editForm.mall" placeholder="请选择商业体" style="width:100%">
                <el-option label="洋湖水街" value="洋湖水街" />
                <el-option label="天心阁古玩城" value="天心阁古玩城" />
                <el-option label="南郊生活广场" value="南郊生活广场" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="业态" prop="category">
              <el-select v-model="editForm.category" placeholder="请选择业态" style="width:100%">
                <el-option label="咖啡茶饮" value="咖啡茶饮" />
                <el-option label="快餐" value="快餐" />
                <el-option label="正餐" value="正餐" />
                <el-option label="烘焙甜品" value="烘焙甜品" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <el-select v-model="editForm.status" placeholder="请选择状态" style="width:100%">
                <el-option label="营业中" value="营业中" />
                <el-option label="休息中" value="休息中" />
                <el-option label="已关闭" value="已关闭" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="菜品数" prop="dishes">
              <el-input-number v-model="editForm.dishes" :min="0" :max="9999" style="width:100%" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="今日订单">
              <el-input-number v-model="editForm.todayOrder" :min="0" :max="99999" style="width:100%" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="今日营收">
              <el-input-number v-model="editForm.todayRevenue" :min="0" :max="9999999" style="width:100%" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button @click="editVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">{{ editMode === 'add' ? '确认新增' : '保存修改' }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import type { FormInstance, FormRules } from 'element-plus';

const loading = ref(false);
const page = ref(1); const pageSize = ref(10);

interface StoreRow {
  store: string;
  mall: string;
  category: string;
  dishes: number;
  todayOrder: number;
  todayRevenue: number;
  status: string;
}

const filter = reactive({
  store: '',
  category: '',
  status: '',
});

const tableData = ref<StoreRow[]>([
    {"store":"洋湖水街-瑞幸咖啡","mall":"洋湖水街","category":"咖啡茶饮","dishes":68,"todayOrder":420,"todayRevenue":18600,"status":"营业中"},
    {"store":"洋湖水街-麦当劳","mall":"洋湖水街","category":"快餐","dishes":86,"todayOrder":860,"todayRevenue":56800,"status":"营业中"},
    {"store":"天心阁古玩城-茶颜悦色","mall":"天心阁古玩城","category":"咖啡茶饮","dishes":52,"todayOrder":380,"todayRevenue":15200,"status":"营业中"},
    {"store":"天心阁古玩城-永和大王","mall":"天心阁古玩城","category":"快餐","dishes":72,"todayOrder":280,"todayRevenue":19600,"status":"营业中"},
    {"store":"洋湖水街-海底捞","mall":"洋湖水街","category":"正餐","dishes":168,"todayOrder":120,"todayRevenue":96000,"status":"营业中"},
    {"store":"天心阁古玩城-罗森","mall":"天心阁古玩城","category":"烘焙甜品","dishes":46,"todayOrder":180,"todayRevenue":8600,"status":"休息中"}
]);

const filteredData = computed(() => {
  return tableData.value.filter((r: StoreRow) => {
    if(filter.store && !String(r.store).includes(filter.store) && r.store !== filter.store) return false;
    if(filter.category && !String(r.category).includes(filter.category) && r.category !== filter.category) return false;
    if(filter.status && !String(r.status).includes(filter.status) && r.status !== filter.status) return false;
    return true;
  });
});

/* ---------- 详情弹窗 ---------- */
const detailVisible = ref(false);
const currentRow = ref<StoreRow | null>(null);

/* ---------- 新增 / 编辑弹窗 ---------- */
type EditMode = 'add' | 'edit';
const editVisible = ref(false);
const editMode = ref<EditMode>('add');
const editFormRef = ref<FormInstance>();
const editForm = reactive<StoreRow>({
  store: '',
  mall: '',
  category: '',
  dishes: 0,
  todayOrder: 0,
  todayRevenue: 0,
  status: '营业中',
});
const editRules: FormRules<StoreRow> = {
  store: [{ required: true, message: '请输入门店名称', trigger: 'blur' }],
  mall: [{ required: true, message: '请选择所属商业体', trigger: 'change' }],
  category: [{ required: true, message: '请选择业态', trigger: 'change' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
  dishes: [{ required: true, message: '请输入菜品数', trigger: 'blur' }],
};

// 编辑时记录原行索引，保存时原地更新
let editIndex = -1;

function resetEditForm() {
  editForm.store = '';
  editForm.mall = '';
  editForm.category = '';
  editForm.dishes = 0;
  editForm.todayOrder = 0;
  editForm.todayRevenue = 0;
  editForm.status = '营业中';
  editIndex = -1;
}

function openAdd() {
  resetEditForm();
  editMode.value = 'add';
  editVisible.value = true;
}

function openEdit(r: StoreRow) {
  Object.assign(editForm, r);
  editIndex = tableData.value.indexOf(r);
  editMode.value = 'edit';
  editVisible.value = true;
}

async function handleSubmit() {
  if (!editFormRef.value) return;
  try {
    await editFormRef.value.validate();
  } catch {
    return;
  }
  if (editMode.value === 'add') {
    tableData.value.push({ ...editForm });
    ElMessage.success('新增成功');
  } else {
    if (editIndex >= 0) {
      tableData.value[editIndex] = { ...editForm };
    }
    ElMessage.success('保存成功');
  }
  editVisible.value = false;
}

/* ---------- 工具函数 ---------- */
function statusTag(s: string): 'success'|'warning'|'danger'|'info'|'primary' {
  return ({'进行中':'success','正常':'success','已生效':'success','已发布':'success','启用':'success','未开始':'warning','待审核':'warning','待生效':'warning','已结束':'info','已失效':'info','已关闭':'info','已驳回':'danger','冻结':'danger','注销':'danger','正常':'success'} as Record<string,'success'|'warning'|'danger'|'info'|'primary'>)[s] || 'info';
}

/* ---------- 操作回调 ---------- */
function handleSearch(){ loading.value=true; setTimeout(()=>loading.value=false,300); page.value=1; }
function handleReset(){ filter.store=''; filter.category=''; filter.status=''; handleSearch(); }
function handleAdd(){ openAdd(); }
function handleExport(){ ElMessage.success('导出成功'); }
function handleView(r: StoreRow){ currentRow.value=r; detailVisible.value=true; }
function handleEdit(r: StoreRow){ openEdit(r); }
function handleDel(r: StoreRow){
  ElMessageBox.confirm(`确认删除门店「${r.store}」？`, '提示', {type:'warning'}).then(()=>{
    const idx = tableData.value.indexOf(r);
    if (idx >= 0) tableData.value.splice(idx, 1);
    ElMessage.success('已删除');
  }).catch(()=>{});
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
