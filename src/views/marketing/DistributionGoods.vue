<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="商品名称">
          <el-input v-model="filterForm.name" placeholder="请输入商品名称" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="商品编码">
          <el-input v-model="filterForm.code" placeholder="请输入商品编码" clearable style="width: 160px" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filterForm.status" placeholder="请选择状态" clearable style="width: 140px">
            <el-option label="上架" value="上架" />
            <el-option label="下架" value="下架" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="table-container">
      <div class="action-bar">
        <el-button type="primary" @click="handleAdd">
          <el-icon><component :is="'Plus'" /></el-icon>添加分销商品
        </el-button>
      </div>
      <el-table :data="tableData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="name" label="商品名称" min-width="180" />
        <el-table-column prop="code" label="商品编码" width="140" />
        <el-table-column prop="category" label="商品分类" width="140" />
        <el-table-column prop="price" label="原价" width="100" align="right" />
        <el-table-column prop="commissionRate" label="佣金比例" width="120" align="center">
          <template #default="{ row }"><el-tag size="small">{{ row.commissionRate }}%</el-tag></template>
        </el-table-column>
        <el-table-column prop="commission" label="佣金金额" width="120" align="right" />
        <el-table-column prop="salesCount" label="分销销量" width="120" align="center" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }"><el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag></template>
        </el-table-column>
        <el-table-column label="操作" width="200" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
            <el-button v-if="row.status === '上架'" type="danger" link size="small" @click="handleDown(row as any)">下架</el-button>
            <el-button v-else type="success" link size="small" @click="handleUp(row as any)">上架</el-button>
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
  </div>

  <el-dialog v-model="formVisible" :title="isEdit ? '编辑分销商品' : '添加分销商品'" width="700px">
    <el-form :model="form" label-width="120px">
      <el-form-item label="* 商品名称" required>
        <el-input v-model="form.name" placeholder="请输入商品名称" />
      </el-form-item>
      <el-form-item label="商品编码">
        <el-input v-model="form.code" placeholder="请输入商品编码" />
      </el-form-item>
      <el-form-item label="* 商品分类" required>
        <el-select v-model="form.category" placeholder="请选择分类">
          <el-option label="女装" value="女装" />
          <el-option label="男装" value="男装" />
          <el-option label="服饰" value="服饰" />
          <el-option label="数码" value="数码" />
        </el-select>
      </el-form-item>
      <el-form-item label="* 原价" required>
        <el-input-number v-model="form.price" :min="1" :max="9999" />
      </el-form-item>
      <el-form-item label="* 佣金比例" required>
        <el-input-number v-model="form.commissionRate" :min="1" :max="100" />%
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="formVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="detailVisible" title="商品详情" width="720px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="商品名称" :span="2">{{ currentItem.name }}</el-descriptions-item>
      <el-descriptions-item label="商品编码">{{ currentItem.code }}</el-descriptions-item>
      <el-descriptions-item label="分类">{{ currentItem.category }}</el-descriptions-item>
      <el-descriptions-item label="价格(元)">{{ currentItem.price }}</el-descriptions-item>
      <el-descriptions-item label="佣金比例">{{ currentItem.commissionRate }}%</el-descriptions-item>
      <el-descriptions-item label="佣金(元)">{{ currentItem.commission }}</el-descriptions-item>
      <el-descriptions-item label="销量">{{ currentItem.salesCount }}</el-descriptions-item>
      <el-descriptions-item label="状态">
        <el-tag :type="statusType(currentItem.status)" size="small">{{ currentItem.status }}</el-tag>
      </el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const formVisible = ref(false)
const isEdit = ref(false)
const form = reactive({ name: '', code: '', category: '', price: 0, commissionRate: 0 })
const filterForm = reactive({ name: '', code: '', status: '' })

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(4)

interface DistributionGoodsItem { name: string; code: string; category: string; price: string; commissionRate: string; commission: string; salesCount: number; status: string }
const tableData = ref<DistributionGoodsItem[]>([
  { name: '夏季新款连衣裙', code: 'XG20260701', category: '女装', price: '399.00', commissionRate: '15', commission: '59.85', salesCount: 1256, status: '上架' },
  { name: '男士休闲T恤', code: 'NZ20260702', category: '男装', price: '199.00', commissionRate: '10', commission: '19.90', salesCount: 856, status: '上架' },
  { name: '夏季防晒衣', code: 'FY20260703', category: '服饰', price: '299.00', commissionRate: '12', commission: '35.88', salesCount: 680, status: '上架' },
  { name: '智能手环', code: 'ZN20260704', category: '数码', price: '599.00', commissionRate: '8', commission: '47.92', salesCount: 320, status: '下架' },
])

function statusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' { return status === '上架' ? 'success' : 'info' }
function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() { filterForm.name = ''; filterForm.code = ''; filterForm.status = '' }
function handleAdd() { isEdit.value = false; Object.assign(form, { name: '', code: '', category: '', price: 0, commissionRate: 0 }); formVisible.value = true }
const detailVisible = ref(false)
const currentItem = ref<DistributionGoodsItem | null>(null)
function handleView(row: DistributionGoodsItem) { currentItem.value = row; detailVisible.value = true }
function handleEdit(row: DistributionGoodsItem) { isEdit.value = true; Object.assign(form, { name: row.name, code: row.code, category: row.category, price: Number(row.price), commissionRate: Number(row.commissionRate) }); formVisible.value = true }
function handleDown(row: DistributionGoodsItem) { ElMessageBox.confirm(`确认下架商品【${row.name}】吗?`, '提示', { type: 'warning' }).then(() => { row.status = '下架'; ElMessage.success('已下架') }).catch(() => {}) }
function handleUp(row: DistributionGoodsItem) { ElMessageBox.confirm(`确认上架商品【${row.name}】吗?`, '提示', { type: 'warning' }).then(() => { row.status = '上架'; ElMessage.success('已上架') }).catch(() => {}) }
function handleSubmit() {
  if (!form.name || !form.category || form.price <= 0 || form.commissionRate <= 0) { ElMessage.warning('请填写必填项'); return }
  const commission = (form.price * form.commissionRate / 100).toFixed(2)
  if (isEdit.value) {
    const index = tableData.value.findIndex(item => item.code === form.code)
    if (index !== -1) {
      tableData.value[index] = { ...tableData.value[index], ...form, price: String(form.price), commissionRate: String(form.commissionRate), commission, salesCount: tableData.value[index].salesCount }
      ElMessage.success('编辑成功')
    }
  } else {
    tableData.value.unshift({ name: form.name, code: form.code || `FX${Date.now()}`, category: form.category, price: String(form.price), commissionRate: String(form.commissionRate), commission, salesCount: 0, status: '上架' })
    total.value = tableData.value.length
    ElMessage.success('添加分销商品成功')
  }
  formVisible.value = false
}
</script>

<style scoped lang="scss">
.filter-bar {
  background: #fff;
  padding: 16px 20px 0;
  border-radius: 4px;
  margin-bottom: 12px;
}
.table-container {
  background: #fff;
  padding: 0 20px 16px;
  border-radius: 4px;
}
.action-bar {
  padding: 12px 0;
  display: flex;
  gap: 10px;
}
.pagination-container {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}
</style>