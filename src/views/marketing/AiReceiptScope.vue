<template>
  <div class="page-container">
    <div class="table-container">
      <div class="notice-card">
        <h4 class="notice-title">使用须知</h4>
        <ul class="notice-list">
          <li>1、仅适用范围内的门店和店铺，可使用AI拍小票功能。</li>
          <li>2、适用门店：选择适用的门店，顾客在该门店下的指定店铺消费才能使用AI拍小票。</li>
          <li>3、适用店铺：选择全部店铺则门店下所有店铺都适用，选择指定店铺则需要手动添加适用的店铺。</li>
          <li>4、若【店铺小票名称】和【店铺名称】不一致，请维护店铺小票名称信息，避免AI识别后匹配失败，而无法自动积分。</li>
        </ul>
      </div>

      <div class="filter-bar">
        <el-form :inline="true" class="filter-form">
          <el-form-item label="门店名称">
            <el-input v-model="filterStore" placeholder="请输入门店名称" style="width: 180px" clearable />
          </el-form-item>
          <el-form-item label="业态">
            <el-select v-model="filterBusiness" placeholder="请选择业态" style="width: 160px" clearable>
              <el-option label="超市" value="超市" />
              <el-option label="餐饮" value="餐饮" />
              <el-option label="服装" value="服装" />
              <el-option label="珠宝" value="珠宝" />
              <el-option label="数码" value="数码" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">筛选</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>

      <div class="action-bar">
        <el-button type="primary" @click="handleAdd">新增范围</el-button>
      </div>

      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="store" label="门店名称" min-width="200" />
        <el-table-column prop="business" label="业态" width="120" align="center" />
        <el-table-column prop="receiptName" label="店铺小票名称" min-width="140" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row.receiptName">{{ row.receiptName }}</span>
            <span v-else class="empty-text">未维护</span>
          </template>
        </el-table-column>
        <el-table-column prop="shopType" label="适用店铺" width="140" align="center">
          <template #default="{ row }">
            <el-tag :type="row.shopType === '全部店铺' ? 'success' : 'warning'" size="small">{{ row.shopType }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="shopCount" label="店铺数量" width="100" align="center" />
        <el-table-column prop="updateTime" label="更新时间" width="170" />
        <el-table-column label="操作" width="160" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          background
        />
      </div>
    </div>

    <el-dialog v-model="formVisible" :title="isEditing ? '编辑门店范围' : '新增门店范围'" width="600px">
      <el-form :model="form" label-width="120px">
        <el-form-item label="* 适用门店" required>
          <el-select v-model="form.store" placeholder="请选择门店" style="width: 200px">
            <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
            <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
            <el-option label="洋湖水街-罗森" value="洋湖水街-罗森" />
          </el-select>
        </el-form-item>
        <el-form-item label="* 业态" required>
          <el-select v-model="form.business" placeholder="请选择业态" style="width: 200px">
            <el-option label="超市" value="超市" />
            <el-option label="餐饮" value="餐饮" />
            <el-option label="服装" value="服装" />
            <el-option label="珠宝" value="珠宝" />
            <el-option label="数码" value="数码" />
          </el-select>
        </el-form-item>
        <el-form-item label="店铺小票名称">
          <el-input v-model="form.receiptName" placeholder="若与店铺名称不一致请维护，否则可留空" style="width: 280px" maxlength="50" show-word-limit />
          <div class="form-tip">若【店铺小票名称】和【店铺名称】不一致，请维护店铺小票名称信息，避免AI识别后匹配失败</div>
        </el-form-item>
        <el-form-item label="适用店铺">
          <el-radio-group v-model="form.shopType">
            <el-radio label="全部店铺">全部店铺</el-radio>
            <el-radio label="指定店铺">指定店铺</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const filterStore = ref('')
const filterBusiness = ref('')

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(5)

interface ScopeItem {
  store: string
  business: string
  receiptName: string
  shopType: string
  shopCount: number
  updateTime: string
}

const tableData = ref<ScopeItem[]>([
  { store: '洋湖水街-瑞幸咖啡', business: '超市', receiptName: '', shopType: '全部店铺', shopCount: 12, updateTime: '2026-07-20 10:30:00' },
  { store: '洋湖水街-瑞幸咖啡', business: '餐饮', receiptName: '常兴美食广场', shopType: '指定店铺', shopCount: 8, updateTime: '2026-07-19 14:20:00' },
  { store: '洋湖水街-麦当劳', business: '服装', receiptName: '', shopType: '全部店铺', shopCount: 15, updateTime: '2026-07-18 16:45:00' },
  { store: '洋湖水街-罗森', business: '珠宝', receiptName: '中心珠宝专柜', shopType: '指定店铺', shopCount: 5, updateTime: '2026-07-17 09:15:00' },
  { store: '洋湖水街-罗森', business: '数码', receiptName: '', shopType: '全部店铺', shopCount: 6, updateTime: '2026-07-16 11:00:00' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (filterStore.value) list = list.filter(i => i.store.includes(filterStore.value))
  if (filterBusiness.value) list = list.filter(i => i.business === filterBusiness.value)
  return list
})

const formVisible = ref(false)
const isEditing = ref(false)
const form = reactive({
  store: '',
  business: '',
  receiptName: '',
  shopType: '全部店铺',
})

function handleSearch() {
  ElMessage.success('筛选成功')
}

function handleReset() {
  filterStore.value = ''
  filterBusiness.value = ''
}

function handleAdd() {
  isEditing.value = false
  form.store = ''
  form.business = ''
  form.receiptName = ''
  form.shopType = '全部店铺'
  formVisible.value = true
}

function handleEdit(row: ScopeItem) {
  isEditing.value = true
  form.store = row.store
  form.business = row.business
  form.receiptName = row.receiptName
  form.shopType = row.shopType
  formVisible.value = true
}

function handleDelete(row: ScopeItem) {
  ElMessageBox.confirm(`确认删除门店范围【${row.store}-${row.business}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(item => !(item.store === row.store && item.business === row.business))
      total.value = tableData.value.length
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleSubmit() {
  if (!form.store || !form.business) {
    ElMessage.warning('请填写必填项')
    return
  }
  if (isEditing.value) {
    const index = tableData.value.findIndex(item => item.store === form.store && item.business === form.business)
    if (index !== -1) {
      tableData.value[index].receiptName = form.receiptName
      tableData.value[index].shopType = form.shopType
      tableData.value[index].updateTime = new Date().toLocaleString('zh-CN')
    }
    ElMessage.success('编辑成功')
  } else {
    tableData.value.unshift({
      store: form.store,
      business: form.business,
      receiptName: form.receiptName,
      shopType: form.shopType,
      shopCount: form.shopType === '全部店铺' ? 10 : 0,
      updateTime: new Date().toLocaleString('zh-CN'),
    })
    ElMessage.success('创建成功')
  }
  formVisible.value = false
}
</script>

<style scoped lang="scss">
.notice-card {
  background: #fffbe6;
  border: 1px solid #ffe58f;
  border-radius: 4px;
  padding: 16px;
  margin-bottom: 20px;
}

.notice-title {
  margin: 0 0 12px;
  font-size: 14px;
  font-weight: 600;
  color: #d48806;
}

.notice-list {
  margin: 0;
  padding-left: 20px;
  font-size: 13px;
  color: #666;
  line-height: 1.8;
}

.filter-bar {
  margin-bottom: 16px;
}

.action-bar {
  margin-bottom: 16px;
}

.pagination-container {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}

.empty-text {
  color: #c0c4cc;
  font-size: 13px;
}

.form-tip {
  font-size: 12px;
  color: #909399;
  line-height: 1.5;
  margin-top: 4px;
}
</style>
